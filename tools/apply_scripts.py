"""Put the invitation dialogues and the host's meeting texts of a knowledge-base export into the interface.

    python3 -I tools/apply_scripts.py <folder with ru.jsonl, az.jsonl, ...>

placement=home -> the three dialogues of the home page (top_dialog.js);
placement=online_meetings -> the six host-only texts of a meeting (meet_scripts.js).
The first line of a script is its title. Texts are copied word for word.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LANGS = 'ru az en tr uk ka uz kk mn ky'.split()
KEYS = {'online-01': ('INTRO', 'intro'), 'online-02': ('P2', 'p2'), 'online-03': ('P3', 'p3'),
        'online-04': ('B4', 'b4'), 'online-05': ('P4', 'p4'), 'online-06': ('P5', 'p5')}


def load(folder: Path) -> dict:
    out = {}
    for lang in LANGS:
        for line in (folder / f'{lang}.jsonl').read_text('utf-8').splitlines():
            r = json.loads(line)
            if r['script_id']:
                title, *body = [x.strip() for x in r['text'].split('\n') if x.strip()]
                out[lang, r['script_id']] = (re.sub(r'^\d+\s*·\s*', '', title), body)
    assert len(out) == 90, len(out)
    return out


def js(v) -> str:
    return json.dumps(v, ensure_ascii=False)


def meeting(data: dict) -> str:
    out = []
    for sid, (const, _) in KEYS.items():
        rows = []
        for lang in LANGS:
            title, body = data[lang, sid]
            items = []
            for i, p in enumerate(body):
                m = re.match(r'^([^:.!?,]{2,20}): (.+)$', p)
                if sid == 'online-01' and m:
                    items.append([m.group(1), m.group(2)])
                elif sid == 'online-03' and i == 1:          # "Listen to the candidate's answer."
                    items.append({'note': p})
                else:
                    items.append(p)
            rows.append(f'{lang}:{{label:{js(title)},body:[\n' + ',\n'.join(js(x) for x in items) + ']}')
        out.append(f'const MT_SCRIPT_{const}={{\n' + ',\n'.join(rows) + '\n};\n')
    return ''.join(out)


def main() -> None:
    data = load(Path(sys.argv[1]))
    p = ROOT / 'tools/patches/meet_scripts.js'
    t = p.read_text('utf-8')
    start, end = t.index('const MT_SCRIPT_'), t.index('const MT_SCRIPTS=')
    p.write_text(t[:start] + meeting(data) + t[end:], 'utf-8')

    p = ROOT / 'tools/patches/top_dialog.js'
    t = p.read_text('utf-8')
    for n, lang in enumerate(LANGS):
        a = re.search(rf'^  {lang}:\{{hint:', t, re.M).start()
        nxt = [m.start() for m in re.finditer(r'^  \w\w:\{hint:', t, re.M) if m.start() > a]
        b = nxt[0] if nxt else t.index('\n};', a)
        block = t[a:b]
        word = re.search(r"""d1:['"](.+?) 1 · """, block).group(1)
        i = block.index('d1:')
        new, who = [], None
        for k in (1, 2, 3):
            title, body = data[lang, f'invitation-0{k}']
            turns = [re.match(r'^([^:]{2,20}): (.+)$', x).groups() for x in body]
            names = [turns[0][0], turns[1][0]]
            assert who in (None, names) and all(w == names[j % 2] for j, (w, _) in enumerate(turns)), (lang, k)
            who = names
            new.append((f'{word} {k} · {title}', [x for _, x in turns]))
        s = ','.join(f'd{k}:{js(x[0])}' for k, x in enumerate(new, 1)) + f',a:{js(who[0])},b:{js(who[1])}'
        for key, x in zip(('lines', 'lines2', 'lines3'), new):
            s += f',\n    {key}:[' + ',\n    '.join(js(y) for y in x[1]) + ']'
        tail = '},\n' if nxt else '}'
        t = t[:a] + block[:i] + s + tail + t[b:]
    p.write_text(t, 'utf-8')


if __name__ == '__main__':
    main()
