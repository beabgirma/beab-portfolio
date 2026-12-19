(() => {
    const editor = document.querySelector('.name-editor');
    const output = document.querySelector('#name-output');
    if (!editor || !output) return;

    const MAX_LINES = 3;
    const MAX_LENGTH = 80;
    const originalName = editor.dataset.name;
    const originalCode = `color = "white"\nprint("${originalName}")`;
    const editButton = editor.querySelector('[data-action="edit"]');
    const panel = editor.querySelector('.editor-panel');
    const input = editor.querySelector('textarea');
    const errorMessage = editor.querySelector('.editor-error');
    const geezBlock = document.querySelector('.name-geez');
    const geezName = geezBlock.querySelector('.geez-text');
    const introText = document.querySelector('.intro-code span');

    function evaluate(expression, variables, line) {
        const text = expression.trim();
        const literal = text.match(/^(["'])(.*)\1$/);
        if (literal && !literal[2].includes(literal[1])) return literal[2];
        if (/^\d+(\.\d+)?$/.test(text)) return text;
        if (/^[\p{L}_][\p{L}\p{N}_]*$/u.test(text)) {
            if (variables.has(text)) return variables.get(text);
            throw new Error(`NameError: name '${text}' is not defined (line ${line})`);
        }
        throw new Error(`SyntaxError: invalid syntax (line ${line})`);
    }

    function execute(code) {
        const variables = new Map();
        const printed = [];
        code.split('\n').forEach((source, index) => {
            const line = index + 1;
            const statement = source.trim();
            if (!statement || statement.startsWith('#')) return;
            const call = statement.match(/^print\s*\((.*)\)$/);
            const assignment = statement.match(/^([\p{L}_][\p{L}\p{N}_]*)\s*=(?!=)(.*)$/u);
            if (call) printed.push(evaluate(call[1], variables, line));
            else if (assignment) variables.set(assignment[1], evaluate(assignment[2], variables, line));
            else throw new Error(`SyntaxError: invalid syntax (line ${line})`);
        });
        const text = printed.slice(0, MAX_LINES).join('\n').slice(0, MAX_LENGTH);
        if (!text.trim()) throw new Error('Nothing was printed. Try print("your name")');
        const color = variables.get('color');
        if (color !== undefined && !CSS.supports('color', color)) {
            throw new Error(`ValueError: '${color}' is not a color. Try "gold" or "tomato"`);
        }
        return { text, color };
    }

    function write(target, pairs, script, hint) {
        target.replaceChildren(...pairs.map((item, index) => {
            if (item.gap) return document.createTextNode(item[script]);
            const letter = document.createElement('span');
            letter.className = 'letter';
            letter.dataset.pair = index;
            letter.dataset.geez = item.geez;
            letter.textContent = item[script];
            if (hint && item[hint]) letter.dataset.hint = item[hint];
            return letter;
        }));
        target.setAttribute('aria-label', target.textContent);
    }

    function light(event) {
        const letter = event.target.closest?.('.letter');
        document.querySelectorAll('.letter.lit').forEach((lit) => lit.classList.remove('lit'));
        if (letter) document.querySelectorAll(`.letter[data-pair="${letter.dataset.pair}"]`).forEach((match) => match.classList.add('lit'));
    }

    function showOriginal() {
        const isGeez = document.documentElement.lang === 'am';
        write(output, geez.pair(editor.dataset.latinName), isGeez ? 'geez' : 'latin', isGeez ? 'latin' : 'geez');
        output.style.color = '';
        output.classList.remove('custom-color');
        geezBlock.hidden = true;
    }

    function showVisitor(text, color) {
        const pairs = geez.pair(text);
        write(output, pairs, 'latin');
        output.style.color = color ?? '';
        output.classList.toggle('custom-color', color !== undefined);
        geezBlock.hidden = !geez.canWrite(text);
        write(geezName, geezBlock.hidden ? [] : pairs, 'geez');
        geezName.style.color = color ?? '';
    }

    function animate() {
        document.documentElement.classList.remove('intro');
        output.classList.remove('just-ran');
        void output.offsetWidth;
        output.classList.add('just-ran');
    }

    function remember(key, value) {
        try {
            if (value) sessionStorage.setItem(key, value);
            else sessionStorage.removeItem(key);
        } catch (error) {}
    }

    function recall(key) {
        try {
            return sessionStorage.getItem(key);
        } catch (error) {
            return null;
        }
    }

    function display() {
        errorMessage.textContent = '';
        const result = execute(input.value);
        const isOriginal = input.value === originalCode;
        if (isOriginal) showOriginal();
        else showVisitor(result.text, result.color);
        remember('visitorCode', isOriginal ? '' : input.value);
        return result;
    }

    function run() {
        try {
            display();
            animate();
        } catch (error) {
            errorMessage.textContent = error.message;
        }
    }

    function reset() {
        input.value = originalCode;
        run();
    }

    function setOpen(open) {
        panel.hidden = !open;
        editButton.setAttribute('aria-expanded', open);
        remember('editorOpen', open ? '1' : '');
    }

    function toggle(open) {
        setOpen(open);
        (open ? input : editButton).focus();
    }

    input.value = recall('visitorCode') ?? originalCode;
    try {
        introText.textContent = `"${display().text.replace(/\n/g, ' ')}"`;
    } catch (error) {
        input.value = originalCode;
        showOriginal();
    }
    setOpen(recall('editorOpen') === '1');

    const fontReady = document.fonts.load('400 1em "Playwrite FR Trad"').catch(() => {});
    const timeLimit = new Promise((resolve) => setTimeout(resolve, 1000));
    Promise.race([fontReady, timeLimit]).then(() => document.documentElement.classList.add('intro-ready'));

    editButton.hidden = false;
    editButton.addEventListener('click', () => toggle(panel.hidden));
    document.addEventListener('pointerover', light);
    document.addEventListener('pointerdown', light);
    editor.querySelector('[data-action="run"]').addEventListener('click', run);
    editor.querySelector('[data-action="reset"]').addEventListener('click', reset);
    editor.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            run();
        }
        if (event.key === 'Escape' && !panel.hidden) toggle(false);
    });
})();