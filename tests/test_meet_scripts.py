"""The host's meeting texts: six steps and four situations in all ten languages, the panel's branches, copy and language."""
import json
import re
import tempfile
import unittest
from pathlib import Path

from test_ui import chrome

ROOT = Path(__file__).resolve().parent.parent
LANGS = 'ru tr az en uk ka uz kk mn ky'.split()
PAGE = """<!doctype html><meta charset="utf-8"><body><pre id="out">wait</pre><script>
const state={lang:'ru'}, esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let mt={guest:false,scriptOpen:null};
const mtIsHost=()=>true, mtStage=()=>document.body;
%s
const R={}, q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)];
const rows=()=>qa('.mt-script-row').map(r=>r.getAttribute('aria-expanded')).join(','), shown=()=>qa('.mt-script-branch-body').filter(p=>!p.hidden).length;
const click=el=>el.dispatchEvent(new MouseEvent('click',{bubbles:true}));
R.data=MT_SC;
document.body.insertAdjacentHTML('beforeend',mtScriptsHtml());
R.buttons=qa('.mt-script-btn').map(b=>b.textContent);
click(q('[data-mt-script="p5"]'));
R.first=rows()+'|'+shown()+'|'+q('.mt-script-pick').textContent;
R.copyCommon=mtScCopyText('p5','ru');
click(qa('.mt-script-row')[1]); R.open1=rows()+'|'+shown();
R.copyBranch=mtScCopyText('p5','ru');
click(qa('.mt-script-row')[2]); R.open2=rows()+'|'+shown();
click(qa('.mt-script-row')[2]); R.closed=rows()+'|'+shown();
click(qa('.mt-script-row')[2]); click(qa('.mt-script-row')[0]); R.partner=rows(); R.keys=qa('.mt-script-branch-body:not([hidden]) .mt-script-key').map(p=>p.textContent); R.copyPartner=mtScCopyText('p5','ru');
const sel=q('[data-mt-sc-lang-pick]'); sel.value='mn'; sel.dispatchEvent(new Event('change',{bubbles:true}));
R.mn=q('#mt-script').lang+'|'+rows()+'|'+q('#mt-script-title').textContent+'|'+state.lang+'|'+R.buttons[0]+'='+q('.mt-script-btn').textContent;
click(q('[data-mt-sc-lang="tr"]')); R.tr=q('#mt-script').lang+'|'+rows()+'|'+q('.mt-script-pick').textContent;
R.quick=[...document.querySelectorAll('[data-mt-sc-lang]')].map(b=>b.dataset.mtScLang).join(',');
click(q('[data-mt-sc-lang="az"]')); R.az=q('#mt-script').lang; click(q('[data-mt-sc-lang="tr"]'));
click(q('[data-mt-script="b4"]')); R.b4=q('#mt-script-title').textContent+'|'+qa('.mt-script-row').length;
click(q('[data-mt-script="p5"]')); R.again=rows();
const nm=q('[data-mt-sc-name="c"]'); nm.value='<img src=x onerror="window.bad=1">Ayşe'; nm.dispatchEvent(new Event('input',{bubbles:true}));
R.name=q('.mt-script-body p').textContent; R.img=document.querySelectorAll('.mt-script img').length;
R.noteCopy=/Adayı dikkatle/.test(mtScCopyText('p5','tr'));
click(q('[data-mt-script="p5"]')); R.closedPanel=!q('#mt-script');
mt.guest=true; R.guest=mtScriptsHtml();
document.getElementById('out').textContent=JSON.stringify(R);
</script>"""


class MeetScripts(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        js = (ROOT / 'tools/patches/meet_scripts.js').read_text('utf-8')
        with tempfile.TemporaryDirectory() as d:
            page = Path(d) / 'page.html'
            page.write_text(PAGE % js, 'utf-8')
            dom = chrome(page.as_uri(), Path(d) / 'profile')
        m = re.search(r'<pre id="out">(.*?)</pre>', dom, re.S)
        text = m.group(1).replace('&lt;', '<').replace('&gt;', '>').replace('&quot;', '"').replace('&amp;', '&')
        cls.r = json.loads(text)

    def test_every_language_is_complete(self):
        data = self.r['data']
        self.assertEqual(sorted(data), sorted(LANGS))
        ru = data['ru']
        panels = branches = 0
        for lang in LANGS:
            for key in ('intro', 'p2', 'p3', 'b4', 'p4', 'p5'):
                s, base = data[lang][key], ru[key]
                self.assertTrue(s['label'].strip(), (lang, key))
                # the same paragraphs, the host's notes at the same places
                self.assertEqual([x.startswith('*') for x in s['body']], [x.startswith('*') for x in base['body']], (lang, key))
                self.assertTrue(all(x.strip() for x in s['body']), (lang, key))
                panels += 1
                if key == 'p5':
                    self.assertEqual(len(s['branches']), 4, lang)
                    for b, rb in zip(s['branches'], base['branches']):
                        self.assertTrue(b['t'].strip(), lang)
                        self.assertEqual([x.startswith('*') for x in b['body']], [x.startswith('*') for x in rb['body']], (lang, b['t']))
                        branches += 1
                else:
                    self.assertNotIn('branches', s)
        self.assertEqual((panels, branches), (60, 40))
        for lang in LANGS:                                # decided to become a partner: first, with the Monday training cycle in bold
            dec = data[lang]['p5']['branches'][0]['body']
            self.assertEqual(sum(x.startswith('!') for x in dec), 4, lang)
            self.assertEqual([x.startswith('!') for x in dec], [x.startswith('!') for x in ru['p5']['branches'][0]['body']], lang)

    def test_no_russian_left_in_translations(self):
        data = self.r['data']
        ru_lines = {x for s in data['ru'].values() for x in s['body'] + [y for b in s.get('branches', []) for y in b['body']]}
        for lang in LANGS[1:]:
            for key, s in data[lang].items():
                lines = s['body'] + [y for b in s.get('branches', []) for y in b['body']] + [s['label']] + [b['t'] for b in s.get('branches', [])]
                for x in lines:
                    self.assertNotIn(x, ru_lines, (lang, key))
                    if lang in ('tr', 'az', 'en', 'ka', 'uz'):
                        self.assertIsNone(re.search('[А-Яа-яЁё]', x), (lang, key, x))

    def test_meaning_kept(self):
        for lang, steps in self.r['data'].items():
            whole = lambda k: ' '.join(steps[k]['body'] + [y for b in steps[k].get('branches', []) for y in b['body']])
            self.assertIn('{C}', whole('intro'), lang)
            self.assertIn('{I}', whole('intro'), lang)
            self.assertIn('{C}', whole('b4'), lang)
            self.assertIn('{C}', whole('p5'), lang)
            self.assertNotIn('TTS International', whole('intro'), lang)
            self.assertIn('19', whole('p3'), lang)
            # only the products: the host sends the module-4 product video link (a note, never copied)
            note = steps['p5']['branches'][1]['body'][-1]
            self.assertTrue(note.startswith('*') and '4' in note, lang)
        tr = self.r['data']['tr']
        self.assertIn('Başarı Akademisi', tr['intro']['body'][0])
        self.assertIn('son değerlendirme testi', ' '.join(tr['p3']['body']))
        self.assertIn('karar görüşmesini', ' '.join(tr['b4']['body']))

    def test_panel_branches(self):
        r = self.r
        self.assertEqual(r['buttons'], ['Знакомство', 'После истории успеха', 'После презентации', 'До итоговой встречи',
                                        'После итоговой встречи', 'После условий старта бизнеса'])
        self.assertEqual(r['first'], 'false,false,false,false|0|Выберите ситуацию')
        self.assertEqual(r['open1'], 'false,true,false,false|1')
        self.assertEqual(r['open2'], 'false,false,true,false|1')
        self.assertEqual(r['closed'], 'false,false,false,false|0')
        self.assertEqual(r['partner'], 'true,false,false,false')
        self.assertEqual(len(r['keys']), 4)
        self.assertIn('визитная карточка', r['keys'][0])       # a successful start = which pack + how fast
        self.assertIn('понедельник', r['keys'][1])
        self.assertIn('пакет', r['keys'][3])
        self.assertIn('последний шанс', r['copyPartner'])
        self.assertNotIn('\n!', '\n' + r['copyPartner'])
        # the prompts change language, the open situation stays, the room (and the candidate) keep theirs
        self.assertEqual(r['mn'], 'mn|true,false,false,false|Эхлэх нөхцөлийг үзүүлсний дараа|ru|Знакомство=Знакомство')
        self.assertEqual(r['tr'], 'tr|true,false,false,false|Durumu seçin')
        self.assertEqual(r['quick'], 'ru,tr,az')
        self.assertEqual(r['az'], 'az')
        # another step opens from its start
        self.assertEqual(r['b4'], 'Karar Görüşmesi Öncesi|0')
        self.assertEqual(r['again'], 'false,false,false,false')
        self.assertTrue(r['closedPanel'])

    def test_copy_takes_only_the_hosts_words(self):
        r = self.r
        self.assertTrue(r['copyCommon'].startswith('«имя кандидата», теперь вы знаете продукцию'))
        self.assertNotIn('Выслушайте и ответьте', r['copyCommon'])
        self.assertNotIn('*', r['copyCommon'])
        self.assertTrue(r['copyBranch'].startswith('Отлично!'))
        self.assertNotIn('Отправьте кандидату', r['copyBranch'])
        self.assertIn('видео о продукции', r['copyBranch'])
        self.assertNotIn('модуль 4', r['copyBranch'])
        self.assertNotIn('теперь вы знаете', r['copyBranch'])
        self.assertFalse(r['noteCopy'])

    def test_names_are_text_and_guests_see_nothing(self):
        self.assertEqual(self.r['name'], '<img src=x onerror="window.bad=1">Ayşe, artık ürünleri, işi, '
                                         'Başarı Akademisinin sistemini ve işe başlama koşullarını biliyorsunuz.')
        self.assertEqual(self.r['img'], 0)
        self.assertEqual(self.r['guest'], '')


if __name__ == '__main__':
    unittest.main()
