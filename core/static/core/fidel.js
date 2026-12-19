(() => {
    const canvas = document.querySelector('.fidel');
    if (!canvas) return;

    const ROWS = [
        0x1200, 0x1208, 0x1210, 0x1218, 0x1220, 0x1228, 0x1230, 0x1238, 0x1240, 0x1260, 0x1268, 0x1270,
        0x1278, 0x1280, 0x1290, 0x1298, 0x12a0, 0x12a8, 0x12b8, 0x12c8, 0x12d0, 0x12d8, 0x12e0, 0x12e8,
        0x12f0, 0x1300, 0x1308, 0x1320, 0x1328, 0x1330, 0x1338, 0x1340, 0x1348, 0x1350,
    ];
    const FAINT = 0.13;
    const LIT = '74, 118, 238';
    const REACH = 170;
    const context = canvas.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const cursor = { x: -1000, y: -1000 };
    const letters = ROWS.flatMap((row) => Array.from({ length: 7 }, (_, order) => ({
        character: String.fromCodePoint(row + order),
        phase: Math.random() * Math.PI * 2,
        speed: 0.15 + Math.random() * 0.25,
        scale: 0.75 + Math.random() * 0.6,
        glow: 0,
        pushX: 0,
        pushY: 0,
    })));
    let width = 0;
    let height = 0;
    let size = 0;
    let hovered = '';
    let frame = 0;
    let visible = true;

    letters.sort(() => Math.random() - 0.5);

        function quietAreas() {
        const page = canvas.getBoundingClientRect();
        const space = 34;
        const menus = [...document.querySelectorAll('.top-bar nav')].map((menu) => {
            const box = menu.getBoundingClientRect();
            return {
                left: box.left - page.left - space,
                right: box.right - page.left + space,
                top: box.top - page.top - space,
                bottom: box.bottom - page.top + space,
            };
        });
        const half = Math.min(400, width * 0.46);
        const name = { left: width / 2 - half, right: width / 2 + half, top: height * 0.34, bottom: height * 0.64 };
        return [name, ...menus];
    }

    function findPlaces(cell) {
        const quiet = quietAreas();
        const columns = Math.round(width / cell);
        const rows = Math.round(height / cell);
        const places = [];
        for (let row = 0; row < rows; row += 1) {
            for (let column = 0; column < columns; column += 1) {
                const x = ((column + 0.5) * width) / columns;
                const y = ((row + 0.5) * height) / rows;
                const isQuiet = quiet.some((area) => x > area.left && x < area.right && y > area.top && y < area.bottom);
                if (!isQuiet) places.push({ x, y });
            }
        }
        return places;
    }

    function arrange() {
        const ratio = Math.min(devicePixelRatio || 1, 2);
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        if (!width || !height) return;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        let cell = Math.sqrt((width * height) / letters.length);
        let places = findPlaces(cell);
        while (places.length < letters.length) {
            cell *= 0.97;
            places = findPlaces(cell);
        }
        size = Math.max(15, Math.min(34, cell * 0.5));
        letters.forEach((letter, index) => {
            const place = places[Math.floor((index * places.length) / letters.length)];
            letter.jitterX ??= Math.random() - 0.5;
            letter.jitterY ??= Math.random() - 0.5;
            letter.x = place.x + letter.jitterX * 0.6 * cell;
            letter.y = place.y + letter.jitterY * 0.6 * cell;
        });
        request();
    }

    function draw(time) {
        frame = 0;
        context.clearRect(0, 0, width, height);
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        const seconds = time / 1000;
        letters.forEach((letter) => {
            const ease = still.matches ? 1 : 0.1;
            letter.glow += ((hovered.includes(letter.character) ? 1 : 0) - letter.glow) * ease;
            const driftX = still.matches ? 0 : Math.cos(seconds * letter.speed + letter.phase) * 14;
            const driftY = still.matches ? 0 : Math.sin(seconds * letter.speed * 1.3 + letter.phase) * 18;
            const awayX = letter.x + driftX - cursor.x;
            const awayY = letter.y + driftY - cursor.y;
            const distance = Math.hypot(awayX, awayY) || 1;
            const near = Math.max(0, 1 - distance / REACH);
            const push = still.matches ? 0 : near * 26;
            letter.pushX += ((awayX / distance) * push - letter.pushX) * ease;
            letter.pushY += ((awayY / distance) * push - letter.pushY) * ease;
            const alpha = Math.min(1, FAINT + near * 0.35 + letter.glow * 0.85);
            context.font = `${letter.glow > 0.3 ? 700 : 400} ${size * letter.scale * (1 + letter.glow * 0.5)}px "Noto Sans Ethiopic", Ebrima, Nyala, Kefa, sans-serif`;
            context.fillStyle = letter.glow > 0.03 ? `rgba(${LIT}, ${alpha})` : `rgba(186, 214, 235, ${alpha})`;
            context.shadowColor = `rgba(${LIT}, 0.9)`;
            context.shadowBlur = letter.glow > 0.3 ? 18 * letter.glow : 0;
            context.fillText(letter.character, letter.x + driftX + letter.pushX, letter.y + driftY + letter.pushY);
        });
        if (!still.matches) request();
    }

    function request() {
        if (visible && !frame) frame = requestAnimationFrame(draw);
    }

    function follow(event) {
        const box = canvas.getBoundingClientRect();
        cursor.x = event.clientX - box.left;
        cursor.y = event.clientY - box.top;
        hovered = event.target.closest?.('.letter')?.dataset.geez ?? '';
        request();
    }

    function leave() {
        cursor.x = -1000;
        cursor.y = -1000;
        hovered = '';
        request();
    }

    document.addEventListener('pointermove', follow);
    document.addEventListener('pointerdown', follow);
    document.documentElement.addEventListener('pointerleave', leave);
    new ResizeObserver(arrange).observe(canvas);
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        request();
    }).observe(canvas);
    arrange();
})();