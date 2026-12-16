"""Answer-quality check for the Virtual Sponsor (ten languages).

    python3 -I tools/check_sponsor.py [-v] [copy.sqlite3]

Every question has a pattern the correct answer must contain; None means the knowledge base has no answer and the
question must go to the specialists. Runs on a temporary copy of the database, so nothing reaches the admin feed.
Re-run it after loading new lectures.
"""
import re, shutil, sys, tempfile
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))
import sponsor  # noqa: E402

N100 = r'100|\bсто\b|yüz|hundred'
CASES = [
    # contact list size
    ('ru', 'Сколько человек надо внести в список контактов?', N100),
    ('uk', 'Скільки людей треба внести до списку контактів?', N100),
    ('ka', 'რამდენი ადამიანი უნდა შევიტანო კონტაქტების სიაში?', N100),
    ('az', 'Əlaqə siyahısına neçə nəfər yazmaq lazımdır?', N100),
    ('az', 'Kontakt siyahısına neçə nəfər yazmaq lazımdır?', N100),
    ('en', 'How many people should I put on the contact list?', N100),
    ('tr', 'Kişi listesine kaç kişi yazmalıyım?', N100),
    # weekly binary limit 20 000
    ('ru', 'Какой лимит бинарного бонуса в неделю?', r'20 000|двадцат'),
    ('uk', 'Який тижневий ліміт бінарного бонусу?', r'20 000'),
    ('ka', 'რა არის ბინარული ბონუსის კვირის ლიმიტი?', r'20 000'),
    ('az', 'Binar bonusun həftəlik limiti nədir?', r'iyirmi min'),
    ('en', 'What is the weekly limit of the binary bonus?', r'twenty thousand'),
    ('tr', 'İkili bonusun haftalık limiti nedir?', r'yirmi bin'),
    # compliance test pass mark 9
    ('ru', 'Сколько баллов нужно набрать в тесте на соответствие?', r'\b9\b|девят'),
    ('uk', 'Скільки балів потрібно в тесті на відповідність?', r'\b9\b'),
    ('ka', 'რამდენი ქულაა საჭირო შესაბამისობის ტესტში?', r'\b9\b'),
    ('az', 'Uyğunluq testində neçə bal toplamaq lazımdır?', r'doqquz|\b9\b'),
    ('en', 'How many points are needed to pass the compatibility test?', r'nine|\b9\b'),
    ('tr', 'Uygunluk testinde kaç puan almak gerekir?', r'dokuz|\b9\b'),
    # referral bonus 18 %
    ('ru', 'Сколько процентов реферальный бонус?', r'18|восемнадцат'),
    ('uk', 'Скільки відсотків становить реферальний бонус?', r'18'),
    ('ka', 'რამდენი პროცენტია სარეფერალო ბონუსი?', r'18'),
    ('az', 'Referal bonusu neçə faizdir?', r'on səkkiz|18'),
    ('en', 'What percentage is the referral bonus?', r'eighteen|18'),
    ('tr', 'Referans bonusu yüzde kaç?', r'on sekiz|18'),
    # training length 3 days
    ('ru', 'Сколько дней длится обучение?', r'тр[её]х|три|\b3\b'),
    ('uk', 'Скільки днів триває навчання?', r'три|трьох|\b3\b'),
    ('ka', 'რამდენი დღე გრძელდება სწავლება?', r'სამ|\b3\b'),
    ('en', 'How many days does the training take?', r'three|\b3\b'),
    # Smart Patch: 48 hours
    ('ru', 'Как пользоваться Smart Patch?', r'48|сорок восемь'),
    ('uk', 'Як користуватися Smart Patch?', r'48'),
    ('ka', 'როგორ გამოვიყენო Smart Patch?', r'48'),
    ('az', 'Smart Patch necə istifadə olunur?', r'qırx səkkiz|48'),
    ('en', 'How do I use Smart Patch?', r'forty-eight|48'),
    ('tr', 'Smart Patch nasıl kullanılır?', r'kırk sekiz|48'),
    # marketplace bonus 25 %
    ('ru', 'Сколько я получаю с покупки по моей ссылке маркетплейса?', r'25|двадцать пять'),
    ('uk', 'Скільки я отримую з покупки за моїм посиланням на маркетплейс?', r'25'),
    ('en', 'How much do I get from a purchase through my marketplace link?', r'twenty-five|25'),
    # PV / CV
    ('ru', 'Что такое PV и CV?', r'квалификац'),
    ('ka', 'რა არის PV და CV?', r'საკვალიფიკაციო'),
    ('tr', 'PV ve CV nedir?', r'(?i)nitelik|kariyer|puan'),
    # Shopping Money monthly limit 500
    ('ru', 'Какой месячный лимит Shopping Money?', r'500|пятьсот|пятисот'),
    ('uk', 'Який місячний ліміт Shopping Money?', r'500'),
    ('en', 'What is the monthly Shopping Money limit?', r'five hundred|500'),
    # invitation phrase
    ('ru', 'Как пригласить человека на встречу?', r'надёжный,? (?:перспективный )?бизнес'),
    ('uk', 'Як запросити людину на зустріч?', r'надійний (?:і перспективний )?бізнес'),
    ('ka', 'როგორ მოვიწვიო ადამიანი შეხვედრაზე?', r'(?:საიმედო|სანდო),? (?:პერსპექტიული )?ბიზნესი'),
    # off-topic: must go to the specialists
    ('ru', 'Сколько стоит доставка в Германию?', None),
    ('ru', 'Какая погода в Баку?', None),
    ('uk', 'Скільки коштує доставка в Німеччину?', None),
    ('ka', 'რა ღირს მიწოდება გერმანიაში?', None),
    ('az', 'Bakıda hava necədir?', None),
    ('en', 'What is the weather in London?', None),
    ('tr', 'İstanbulda hava nasıl?', None),
]

CASES += [
    # upgrade window 84 days
    ('ru', 'В течение скольких дней можно повысить пакет?', r'84|восемьдесят четыре|восьмидесяти четыр'),
    ('en', 'How many days do I have to upgrade my package?', r'eighty-four|84'),
    ('ka', 'რამდენ დღეში შეიძლება პაკეტის გაზრდა?', r'84'),
    # coupon validity 30 days
    ('ru', 'Сколько дней действует купон?', r'30|тридцать'),
    ('uk', 'Скільки днів діє купон?', r'30'),
    ('tr', 'Kupon kaç gün geçerli?', r'otuz|30'),
    # final test pass mark 19
    ('ru', 'Сколько баллов нужно в итоговом тесте?', r'19|девятнадцат'),
    ('uk', 'Скільки балів потрібно в підсумковому тесті?', r'19'),
    ('en', 'What score is needed on the final test?', r'nineteen|19'),
    ('az', 'Yekun testdə neçə bal lazımdır?', r'on doqquz|19'),
    # Power Patch 24 hours
    ('ru', 'Сколько часов действует Power Patch?', r'24|двадцать четыре'),
    ('ka', 'რამდენ საათს მოქმედებს Power Patch?', r'24'),
    ('tr', 'Power Patch kaç saat etkili?', r'yirmi dört|24'),
    # Pineal 12 hours, before sleep
    ('uk', 'Коли наклеювати Pineal Patch?', r'сном|сну'),
    ('en', 'How long does Pineal Patch work?', r'twelve|12'),
    # discount at 1000 PV = 40 %
    ('ru', 'Какая скидка при покупке на 1000 PV?', r'40|сорок'),
    ('uk', 'Яка знижка при покупці на 1 000 PV?', r'40'),
    ('az', 'Min pi-vi alışda endirim neçə faizdir?', r'qırx|40'),
    # world turnover share 1 %
    ('ru', 'Какой процент мирового товарооборота идёт в фонд?', r'один процент|1 ?%|одного процента'),
    ('en', 'What share of world turnover goes into the annual fund?', r'one percent|1 ?%'),
    # fast start bonus 500
    ('ru', 'Сколько можно получить по программе 5 + 5?', r'500|пятьсот|пятисот'),
    ('ka', 'რამდენის მიღება შეიძლება პროგრამით 5 + 5?', r'500'),
    # Double World Star 50 000
    ('uk', 'Яка винагорода за статус Double World Star?', r'50 000'),
    ('en', 'What is the reward for Double World Star?', r'fifty thousand'),
    # the meeting interval 72 hours
    ('ru', 'Через сколько часов проводить итоговую встречу?', r'24|двадцать четыре|72|семьдесят два'),
    # what is exit
    ('tr', 'Exit nedir?', r'(?i)lider'),
    ('az', 'Ekzit nədir?', r'(?i)lider'),
    # coffee pack
    ('ru', 'Сколько пакетиков в упаковке Starmoon Strong Coffee?', r'30|тридцать'),
    # not in the base: must go to the specialists
    ('ru', 'Сколько стоит Smart Patch?', None),
    ('uk', 'Скільки коштує Smart Patch?', None),
    ('en', 'Can I return a product and get a refund?', None),
    ('ru', 'Где находится офис компании в Баку?', None),
    ('tr', 'Uygulamayı telefona nasıl yüklerim?', None),
    ('ka', 'სად არის კომპანიის ოფისი თბილისში?', None),
    ('az', 'Məhsulu necə qaytara bilərəm?', None),
    ('ru', 'Как стать президентом?', None),
]

# the other four languages: contact list, final test, Smart Patch, referral bonus, weekly limit, discount at 1000 PV
CASES += [
    ('uz', 'Yakuniy testda necha ball kerak?', r'19'),
    ('uz', 'Referal bonus necha foiz?', r'18'),
    ('uz', 'Binar bonusning haftalik limiti qancha?', r'20 ?000'),
    ('uz', 'Kontaktlar roʻyxatiga necha kishi yozish kerak?', r'100|yuz'),
    ('uz', 'Smart Patch qanday ishlatiladi?', r'48'),
    ('kk', 'Қорытынды тестте қанша ұпай керек?', r'19'),
    ('kk', 'Рефералдық бонус қанша пайыз?', r'18'),
    ('kk', 'Бинарлық бонустың апталық шегі қанша?', r'20 ?000'),
    ('kk', 'Байланыстар тізіміне қанша адам жазу керек?', r'100|жүз'),
    ('kk', 'Smart Patch қалай қолданылады?', r'48'),
    ('ky', 'Жыйынтыктоочу тестте канча упай керек?', r'19'),
    ('ky', 'Рефералдык бонус канча пайыз?', r'18'),
    ('ky', 'Бинардык бонустун жумалык чеги канча?', r'20 ?000'),
    ('ky', 'Байланыштар тизмесине канча адам жазуу керек?', r'100|жүз'),
    ('ky', 'Smart Patch кантип колдонулат?', r'48'),
    ('mn', 'Эцсийн сорилд хэдэн оноо хэрэгтэй вэ?', r'19'),
    ('mn', 'Шууд урилгын бонус хэдэн хувь вэ?', r'18'),
    ('mn', 'Хоёр салааны бонусын долоо хоногийн дээд хязгаар хэд вэ?', r'20 ?000'),
    ('mn', 'Харилцагчдын жагсаалтад хэдэн хүн бичих вэ?', r'100|зуу'),
    ('mn', 'Smart Patch хэрхэн хэрэглэх вэ?', r'48'),
]

with tempfile.TemporaryDirectory() as tmp:
    db = Path(tmp) / 'academy.sqlite3'
    shutil.copy(next((a for a in sys.argv[1:] if a.endswith('.sqlite3')), ROOT / 'data' / 'academy.sqlite3'), db)
    kb = sponsor.Sponsor(db)
    ok = 0
    for i, (lang, q, pat) in enumerate(CASES):
        r = kb.ask(f'check-{i}', None, {'question': q, 'lang': lang}, with_source=True)
        text = (r.get('answer') or {}).get('text', '')
        good = (not r['answered']) if pat is None else bool(r['answered'] and re.search(pat, text, re.I))
        ok += good
        if not good or '-v' in sys.argv:
            src = (r.get('answer') or {}).get('source', '')
            print(f"{'OK ' if good else 'BAD'} [{lang}] {q}\n     {'answer' if r['answered'] else 'to specialists'} | {src}\n     {text[:260]!r}")
    print(f'\n{ok}/{len(CASES)} correct')
