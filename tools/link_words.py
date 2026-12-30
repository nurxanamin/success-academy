"""Azerbaijani and Turkish: a web link is called «link» (owner's wish, 2026-12-30), not «keçid» / «bağlantı».

Azerbaijani suffixes fit «link» as they are (keçidi -> linki, keçiddən -> linkdən). Turkish ones change with the vowel
(bağlantıyı -> linki, bağlantıdan -> linkten), so every Turkish form has its own entry; a form missing here fails the
build so that nothing is left half-translated. Not links: «Bağlantı koptu» (the meeting's connection dropped) and
«keçid balı» (a test's pass mark). The exam texts (server/exam) are not touched: there «keçid» means passing/moving on.
"""
import re

TR_FORMS = {
    'bağlantı': 'link', 'bağlantısı': 'linki', 'bağlantıyı': 'linki', 'bağlantıları': 'linkleri', 'bağlantınız': 'linkiniz',
    'bağlantılar': 'linkler', 'bağlantım': 'linkim', 'bağlantıyla': 'linkle', 'bağlantının': 'linkin',
    'bağlantınızı': 'linkinizi', 'bağlantılarını': 'linklerini', 'bağlantınızla': 'linkinizle', 'bağlantınızdır': 'linkinizdir',
    'bağlantılarının': 'linklerinin', 'bağlantıdan': 'linkten', 'bağlantıya': 'linke', 'bağlantısıyla': 'linkiyle',
    'bağlantısını': 'linkini', 'bağlantısından': 'linkinden', 'bağlantısıdır': 'linkidir', 'bağlantınızdan': 'linkinizden',
    'bağlantılarım': 'linklerim', 'bağlantını': 'linkini', 'bağlantılarınız': 'linkleriniz', 'bağlantılara': 'linklere',
    'bağlantıdır': 'linktir', 'bağlantılarla': 'linklerle', 'bağlantılardan': 'linklerden', 'bağlantımı': 'linkimi',
    'bağlantımız': 'linkimiz', 'bağlantımızı': 'linkimizi', 'bağlantısına': 'linkine', 'bağlantıda': 'linkte',
    'bağlantılarınızı': 'linklerinizi', 'bağlantınıza': 'linkinize',
}
KEEP = ('Bağlantı koptu',)
# «keçid balı» is the pass mark of a test, not a link
WORD = re.compile(r'(?<![\wçğıöşüəÇĞİÖŞÜƏ])([Bb]ağlantı[a-zçğıöşü]*|[Kk]eçid[a-zçğıöşüə]*)(?![\wçğıöşüə])(?!\s+bal)')


def _one(m):
    w = m.group(1)
    cap = w[0].isupper()
    low = w[0].lower() + w[1:]
    if low.startswith('keçid'):
        out = 'link' + low[5:]
    else:
        if low not in TR_FORMS:
            raise SystemExit(f'link_words: no Turkish form for «{w}» — add it to TR_FORMS')
        out = TR_FORMS[low]
    return out[0].upper() + out[1:] if cap else out


def link_words(text: str) -> str:
    keep = {}
    for i, k in enumerate(KEEP):
        token = f'\x00K{i}\x00'
        keep[token] = k
        text = text.replace(k, token)
    text = WORD.sub(_one, text)
    for token, k in keep.items():
        text = text.replace(token, k)
    return text
