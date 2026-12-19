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

    function show(text, color) {
        output.textContent = text;
        output.style.color = color ?? '';
        output.classList.toggle('custom-color', color !== undefined);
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

    function run() {
        try {
            errorMessage.textContent = '';
            const result = execute(input.value);
            const isOriginal = input.value === originalCode;
            show(result.text, isOriginal ? undefined : result.color);
            geez.show(result.text, result.color);
            remember('visitorCode', isOriginal ? '' : input.value);
        } catch (error) {
            errorMessage.textContent = error.message;
        }
    }

    function reset() {
        input.value = originalCode;
        errorMessage.textContent = '';
        show(originalName);
        geez.hide();
        remember('visitorCode', '');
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

    const savedCode = recall('visitorCode');
    input.value = savedCode ?? originalCode;
    if (savedCode) run();
    setOpen(recall('editorOpen') === '1');

    editButton.hidden = false;
    editButton.addEventListener('click', () => toggle(panel.hidden));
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