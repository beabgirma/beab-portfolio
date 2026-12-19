const geez = (() => {
    const ROWS = {
        h: 0x1200, l: 0x1208, m: 0x1218, r: 0x1228, s: 0x1230, sh: 0x1238, b: 0x1260, v: 0x1268,
        t: 0x1270, ch: 0x1278, n: 0x1290, ny: 0x1298, '': 0x12a0, k: 0x12a8, w: 0x12c8, z: 0x12d8,
        zh: 0x12e0, y: 0x12e8, d: 0x12f0, j: 0x1300, g: 0x1308, ts: 0x1338, f: 0x1348, p: 0x1350,
    };
    const ORDERS = { u: 1, i: 2, a: 3, e: 4, none: 5, o: 6 };
    const CONSONANTS = [
        ['sch', 'sh'], ['sh', 'sh'], ['ch', 'ch'], ['ph', 'f'], ['th', 't'], ['ck', 'k'], ['kh', 'k'],
        ['gh', 'g'], ['zh', 'zh'], ['ts', 'ts'], ['tz', 'ts'], ['ñ', 'ny'], ['b', 'b'], ['d', 'd'],
        ['f', 'f'], ['g', 'g'], ['h', 'h'], ['j', 'j'], ['k', 'k'], ['l', 'l'], ['m', 'm'], ['n', 'n'],
        ['p', 'p'], ['q', 'k'], ['r', 'r'], ['s', 's'], ['t', 't'], ['v', 'v'], ['w', 'w'], ['z', 'z'],
    ];
    const VOWELS = [
        ['eau', 'o'], ['ee', 'i'], ['ea', 'i'], ['oo', 'u'], ['ou', 'u'], ['au', 'o'],
        ['ai', 'e', 'y'], ['ay', 'e', 'y'], ['ei', 'e', 'y'], ['ey', 'e', 'y'],
        ['a', 'a'], ['é', 'e'], ['e', 'e'], ['i', 'i'], ['o', 'o'], ['u', 'u'],
    ];
    const KNOWN = {
        abebe: 'አበበ', abel: 'አቤል', ahmed: 'አህመድ', alex: 'አሌክስ', alexander: 'አሌክሳንደር', ali: 'አሊ', almaz: 'አልማዝ',
        andrew: 'አንድሩ', anna: 'አና', beab: 'በአብ', bekele: 'በቀለ', ben: 'ቤን', benjamin: 'ቤንጃሚን', brian: 'ብራያን',
        chris: 'ክሪስ', christopher: 'ክሪስቶፈር', claude: 'ክሎድ', daniel: 'ዳንኤል', david: 'ዴቪድ', dawit: 'ዳዊት',
        elizabeth: 'ኤልዛቤት', emma: 'ኤማ', fatima: 'ፋጢማ', gabriel: 'ገብርኤል', george: 'ጆርጅ', girma: 'ግርማ',
        grace: 'ግሬስ', haile: 'ኃይሌ', hannah: 'ሃና', ibrahim: 'ኢብራሂም', jack: 'ጃክ', jacob: 'ጄኮብ', james: 'ጄምስ',
        jean: 'ዣን', joe: 'ጆ', john: 'ጆን', jose: 'ሆሴ', joseph: 'ጆሴፍ', julia: 'ጁሊያ', kate: 'ኬት', kebede: 'ከበደ', kevin: 'ኬቨን',
        liam: 'ሊያም', lucas: 'ሉካስ', luke: 'ሉክ', maria: 'ማሪያ', mark: 'ማርክ', mary: 'ሜሪ', matthew: 'ማቲው',
        meron: 'ሜሮን', michael: 'ማይክል', mike: 'ማይክ', mohamed: 'መሐመድ', mohammed: 'መሐመድ', muhammad: 'መሐመድ',
        noah: 'ኖህ', olivia: 'ኦሊቪያ', omar: 'ኦማር', paul: 'ፖል', peter: 'ፒተር', pierre: 'ፒየር', priya: 'ፕሪያ',
        robert: 'ሮበርት', ruth: 'ሩት', ryan: 'ራያን', sam: 'ሳም', samuel: 'ሳሙኤል', sara: 'ሳራ', sarah: 'ሳራ',
        sean: 'ሾን', selam: 'ሰላም', sofia: 'ሶፊያ', solomon: 'ሰለሞን', sophia: 'ሶፊያ', stephen: 'ስቲቨን', steve: 'ስቲቭ',
        steven: 'ስቲቨን', tesfaye: 'ተስፋዬ', thomas: 'ቶማስ', tigist: 'ትዕግስት', william: 'ዊሊያም',
        yifrashewa: 'ይፍራሸዋ', yohannes: 'ዮሐንስ', yonas: 'ዮናስ',
    };
    const IS_VOWEL = /[aeioué]/;

    const letter = (sound, vowel) => String.fromCodePoint(ROWS[sound] + (ORDERS[vowel] ?? ORDERS.none));

    function normalize(word) {
        return word.toLowerCase().replace(/ç/g, 's').normalize('NFD').replace(/n\u0303/g, 'ñ').replace(/e\u0301/g, 'é')
            .replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 's').replace(/ø/g, 'o').replace(/æ/g, 'e').replace(/ł/g, 'l');
    }

    function simplify(word) {
        return word
            .replace(/([bcdfghjklmnpqrstvwxz])\1+/g, '$1')
            .replace(/ch(?=[lr])/g, 'k')
            .replace(/ie$/, 'i').replace(/eo/g, 'iyo').replace(/oe$/, 'oi')
            .replace(/^x/, 'z').replace(/x/g, 'ks')
            .replace(/qu(?=[aeiou])/g, 'kw')
            .replace(/c(?=[eiy])/g, 's').replace(/c(?!h|k)/g, 'k')
            .replace(/([aeiou])h(?![aeiouy])/g, '$1')
            .replace(/([aeiou][bdfgjklmnprstvz])e$/, '$1')
            .replace(/([^aeioué]|^)y(?![aeioué])/g, '$1i')
            .replace(/i(?=[ao])/g, 'iy');
    }

    function soundOut(word) {
        const text = simplify(word);
        let result = '';
        let index = 0;
        const take = (table) => {
            const match = table.find(([spelling]) => text.startsWith(spelling, index));
            if (match) index += match[0].length;
            return match;
        };
        const addVowel = (sound) => {
            const vowel = take(VOWELS);
            result += letter(sound, vowel?.[1]);
            if (vowel?.[2]) result += letter(vowel[2]);
        };
        while (index < text.length) {
            if (IS_VOWEL.test(text[index])) {
                if (text[index] === 'a' && !/^a[iuy]/.test(text.slice(index))) {
                    result += String.fromCodePoint(ROWS['']);
                    index += 1;
                } else addVowel('');
            } else if (text[index] === 'y') {
                index += 1;
                addVowel('y');
            } else {
                const consonant = take(CONSONANTS);
                if (!consonant) return null;
                addVowel(consonant[1]);
            }
        }
        return result;
    }

    function write(text) {
        const words = text.match(/[\p{L}\p{M}]+/gu) ?? [];
        const written = words.map((word) => {
            const spelling = normalize(word);
            const key = spelling.replace(/é/g, 'e');
            if (Object.hasOwn(KNOWN, key)) return KNOWN[key];
            return /^[a-zéñ]+$/.test(spelling) ? soundOut(spelling) : null;
        });
        return written.includes(null) ? '' : written.join(' ');
    }

    const SOUND_ROWS = [...Object.entries(ROWS), ['h', 0x1210], ['h', 0x1280], ['k', 0x1240], ['', 0x12d0], ['t', 0x1320], ['ch', 0x1328]];
    const CONSONANT_SPELLINGS = {
        '': ['', 'h'], k: ['k', 'c', 'q', 'ck', 'ch', 'kh', 'x'], s: ['s', 'c', 'x'], j: ['j', 'g'], f: ['f', 'ph'],
        t: ['t', 'th'], z: ['z', 's', 'x'], zh: ['zh', 'j'], sh: ['sh', 'sch', 's'], g: ['g', 'gh'], h: ['h', 'j'],
        v: ['v', 'ph'], w: ['w', 'u', ''], y: ['y', 'i', ''], ny: ['n'],
    };
    const VOWEL_SPELLINGS = [
        ['e', 'a'], ['u', 'oo', 'ou', 'ew', 'w'], ['i', 'y', 'ee', 'ea', 'ie', 'e'], ['a', 'ah', 'y'],
        ['e', 'a', 'ai', 'ay', 'ei', 'ey', 'eh', 'ee'], ['', 'e', 'i'], ['o', 'au', 'oe', 'oh', 'ou', 'eau', 'oa'],
    ];

    function mismatch(chunk, character) {
        const code = character.codePointAt(0);
        const [sound, base] = SOUND_ROWS.find(([, start]) => code >= start && code < start + 7) ?? ['', code];
        const spellings = CONSONANT_SPELLINGS[sound] ?? [sound];
        let best = Infinity;
        for (let split = 0; split <= chunk.length; split += 1) {
            const consonant = chunk.slice(0, split).replace(/(.)\1/g, '$1');
            const vowel = chunk.slice(split);
            const consonantCost = spellings.includes(consonant) ? 0 : 3;
            const vowelCost = VOWEL_SPELLINGS[code - base]?.includes(vowel) ? 0 : /^[aeiouyhw]*$/.test(vowel) ? 1 : 4;
            best = Math.min(best, consonantCost + vowelCost);
        }
        return best;
    }

    function pairWord(latin, written) {
        const letters = [...latin.normalize('NFC')];
        const plain = letters.map((item) => normalize(item).replace(/é/g, 'e').replace(/ñ/g, 'n'));
        const characters = [...written];
        const best = new Map();
        const solve = (from, index) => {
            if (index === characters.length) return from === letters.length ? { cost: 0, pairs: [] } : { cost: Infinity, pairs: [] };
            const key = `${from},${index}`;
            if (best.has(key)) return best.get(key);
            let result = { cost: Infinity, pairs: [] };
            for (let to = from; to <= Math.min(from + 5, letters.length); to += 1) {
                const rest = solve(to, index + 1);
                const cost = rest.cost + (to === from ? 5 : mismatch(plain.slice(from, to).join(''), characters[index]));
                if (cost < result.cost) {
                    result = { cost, pairs: [{ latin: letters.slice(from, to).join(''), geez: characters[index] }, ...rest.pairs] };
                }
            }
            best.set(key, result);
            return result;
        };
        const merged = [];
        solve(0, 0).pairs.forEach((pair) => {
            if (!pair.latin && merged.length) merged[merged.length - 1].geez += pair.geez;
            else merged.push(pair);
        });
        return merged;
    }

    function pair(text) {
        const translated = write(text) !== '';
        return text.split(/([\p{L}\p{M}]+)/u).filter(Boolean).flatMap((part) => {
            if (!/^[\p{L}\p{M}]+$/u.test(part)) return [{ latin: part, geez: part.trim() ? '' : ' ', gap: true }];
            if (translated) return pairWord(part, write(part));
            return [...part].map((character) => ({ latin: character, geez: '' }));
        });
    }

    return { pair, canWrite: (text) => write(text) !== '' };
})();