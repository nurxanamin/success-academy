
// ---- Rewards plan (replaces the marketing plan page) ----
const PLAN_TX = {
 "ru": {
  "nav": "План вознаграждения",
  "title": "План вознаграждения",
  "sub": "Как начисляются скидки, бонусы и премии TTS International — по шагам, с примерами расчёта.",
  "kicker": "Академия успеха · Модуль 05",
  "heroTitle": "Два показателя и девять видов вознаграждения",
  "heroText": "Каждый бонус считается по своей базе: PV определяет скидку, ставку бинара и карьеру, CV — сумму вознаграждений. Изучайте разделы по порядку, в конце есть краткое повторение.",
  "facts": [
   [
    "до 40%",
    "скидка на продукцию"
   ],
   [
    "до 13%",
    "ставка бинарного бонуса"
   ],
   [
    "11",
    "карьерных статусов"
   ],
   [
    "9",
    "уровней матчинга"
   ]
  ],
  "basicsTitle": "PV и CV: два разных показателя",
  "basicsSub": "Каждый отвечает за свою часть расчёта",
  "pvTitle": "PV — квалификационные баллы",
  "pvText": "Личная покупка определяет скидку и ставку бинара. Командный объём определяет карьерный статус.",
  "cvTitle": "CV — комиссионный объём",
  "cvText": "База для расчёта вознаграждений за заказы и совпавшие объёмы веток.",
  "basicsNote": "Показатели заказа проверяются в личном кабинете до оплаты.",
  "s1Title": "Личная покупка: скидка и ставка бинара",
  "s1Sub": "Ступени для самостоятельно собранного заказа",
  "s1Cols": [
   "Личная покупка",
   "Скидка на продукцию",
   "Ставка бинарного бонуса"
  ],
  "from": "от {n} PV",
  "s1Note": "Применяется самая высокая достигнутая ступень; у готовых наборов свои условия. Достигнутая ставка бинара сохраняется без ежемесячного подтверждения.",
  "s2Title": "Два баланса вознаграждений",
  "s2Sub": "Распределение начисления и месячный предел кошелька",
  "bal": [
   [
    "Основной баланс",
    "Перевод в банк по правилам вашего региона"
   ],
   [
    "Shopping Money",
    "Для покупки продукции; остаток сохраняется"
   ],
   [
    "Предел за месяц",
    "После достижения лимита всё начисление идёт на основной баланс"
   ]
  ],
  "s2Cols": [
   "Начислено",
   "Основной баланс",
   "Shopping Money"
  ],
  "s2TableTitle": "Как действует лимит Shopping Money",
  "s2TableSub": "Примеры распределения начислений за месяц",
  "s2Ex1Title": "Если до лимита кошелька остался 1 $",
  "s2Ex1Text": "Бонус 25 $, за месяц в кошелёк уже начислено 499 $: 1 $ уходит в Shopping Money, остальные 24 $ — на основной баланс.",
  "s2Ex2Title": "Покупка со средствами Shopping Money",
  "s2Ex2Text": "В кошельке 100 $, заказ на 130 $: 100 $ списываются из кошелька, 30 $ — дополнительная оплата. Можно оплатить всю стоимость или её часть.",
  "s2Note": "После зачисления 500 $ в кошелёк месячный предел достигнут.",
  "indexTitle": "Девять видов вознаграждения",
  "indexSub": "Нажмите на вид вознаграждения, чтобы перейти к его условиям",
  "names": [
   "Бонус маркетплейса",
   "Реферальный бонус",
   "Бинарный бонус",
   "Купоны",
   "Путешествие с командой",
   "Доля мирового товарооборота",
   "Командировочный бонус",
   "Карьера и разовые премии",
   "Матчинг-бонус"
  ],
  "b1Sub": "Покупка клиента по вашей персональной ссылке",
  "b1Steps": [
   [
    "Заказ",
    "Клиент оформляет заказ",
    "Выбирает товары и оплачивает покупку"
   ],
   [
    "Доставка",
    "Компания доставляет",
    "Упаковка и отправка заказа клиенту"
   ],
   [
    "25% CV",
    "Ваш бонус",
    "100 CV × 25% = 25 $ — пример расчёта"
   ]
  ],
  "b1Note": "Работа с покупателями возможна без построенной команды. Ставка применяется к CV, а не автоматически к цене покупки.",
  "b2Sub": "Первая покупка лично приглашённого партнёра",
  "b2Steps": [
   [
    "Ссылка",
    "Регистрация партнёра",
    "Используется ваша ссылка для регистрации"
   ],
   [
    "CV",
    "Первая покупка",
    "Комиссионный объём заказа — база расчёта"
   ],
   [
    "18%",
    "Вознаграждение",
    "100 CV → 18 $ · 500 CV → 90 $ · 1 000 CV → 180 $"
   ]
  ],
  "upTitle": "Когда апгрейд даёт спонсору бонус",
  "upSub": "Повышение пакета в первые 84 дня после регистрации",
  "upCards": [
   [
    "Заказ на повышение",
    "18% CV",
    "База — комиссионный объём заказа"
   ],
   [
    "Обычный повторный заказ",
    "—",
    "Такое реферальное вознаграждение не начисляется"
   ]
  ],
  "upCols": [
   "До 84 дней",
   "После 84 дней"
  ],
  "upBefore": [
   "Одним заказом оплачивается разница:",
   "100 → 250 PV: +150 PV",
   "250 → 1000 PV: +750 PV"
  ],
  "upAfter": [
   "Одним заказом оплачивается полный объём целевого пакета.",
   "Реферальный бонус не начисляется."
  ],
  "upNote": "Несколько небольших покупок для апгрейда не складываются. Срок отсчитывается от регистрации после выбора варианта старта.",
  "b3Sub": "Ставка применяется к совпавшему объёму левой и правой ветки",
  "left": "Левая ветка",
  "right": "Правая ветка",
  "carry": "Остаток",
  "matched": "Совпало: {v} в каждой ветке",
  "b3Ex": "Пример: левая ветка — 12 000 CV, правая — 10 000 CV",
  "b3Cards": [
   [
    "Совпало в каждой ветке",
    "Ставка применяется к совпавшему объёму"
   ],
   [
    "Вознаграждение в примере",
    "7% → 700 $ · 13% → 1 300 $"
   ]
  ],
  "capTitle": "Флеш-аут: недельный предел бинара",
  "capText": "Максимальная выплата — 20 000 $ за расчётную неделю при выполнении условий. Ограничение относится только к бинарному вознаграждению.",
  "carryTitle": "Неиспользованный объём сохраняется",
  "carryText": "Остаток CV ждёт совпадения в двух ветках и учитывается в следующих расчётах.",
  "duplTitle": "Две ветки и дупликация",
  "duplText": "Товарооборот формируется через работу команды: партнёры передают освоенные действия дальше.",
  "b3Note": "Лимит выплаты не является обещанием заработка.",
  "b4Sub": "Два источника начисления купонов",
  "coupons": [
   [
    "Реферальный купон",
    "Один раз — с первой покупки лично приглашённого партнёра"
   ],
   [
    "Купон за личную покупку",
    "При каждом собственном заказе"
   ]
  ],
  "couponValid": "Купон действует 30 дней с момента активации.",
  "orderTitle": "Сначала скидка, затем купон",
  "orderSub": "Пример покупки товара стоимостью 100 $",
  "order": [
   [
    "90 $",
    "Партнёрская скидка",
    "100 $ − 10%"
   ],
   [
    "до 27 $",
    "Лимит оплаты купоном",
    "До 30% от 90 $"
   ],
   [
    "70 $",
    "К оплате с купоном 20 $",
    "90 $ − 20 $"
   ]
  ],
  "orderNote": "Для одного заказа выбирают купон или Shopping Money.",
  "b5Sub": "Условия объявляются перед каждой поездкой",
  "trip": [
   [
    "Направление и сроки",
    "Компания сообщает место и период квалификации"
   ],
   [
    "Требуемый результат",
    "Партнёр выполняет условия в установленный срок"
   ],
   [
    "Что оплачивается",
    "Перечень покрываемых расходов уточняют в условиях поездки"
   ]
  ],
  "b5Note": "У каждой поездки свои условия участия и оплаты расходов.",
  "b6Sub": "Годовой фонд и доли участников",
  "share": [
   [
    "1%",
    "Общий фонд",
    [
     "По итогам календарного года",
     "от мирового товарооборота"
    ]
   ],
   [
    "Доли",
    "Количество долей",
    [
     "250 000 CV → 1 доля",
     "500 000 CV → 2 доли",
     "750 000 CV → 3 доли"
    ]
   ],
   [
    "Пример",
    "Деление фонда",
    [
     "10 000 $ ÷ 4 доли = 2 500 $",
     "1 доля → 2 500 $",
     "3 доли → 7 500 $"
    ]
   ]
  ],
  "b6Note": "Для долей учитывается годовой объём, совпавший в двух ветках.",
  "b7Sub": "Расчёт по новому объёму меньшей ветки за текущий месяц",
  "firstTitle": "Первая выплата: три месяца подряд от 10 000 CV в каждой ветке",
  "month": "Месяц",
  "weaker": "Меньшая ветка",
  "minTitle": "Берётся минимум",
  "minText": "10 000 CV → выплата за третий месяц",
  "fromTitle": "С четвёртого месяца",
  "b7Cols": [
   "Новый объём в каждой ветке",
   "Выплата"
  ],
  "andMore": "и выше",
  "pauseTitle": "Когда выплата приостанавливается",
  "pauseCards": [
   [
    "Менее 5 000 CV",
    "Пауза выплат",
    "Пока условия не восстановлены"
   ],
   [
    "3 месяца",
    "Восстановление",
    "Три месяца подряд от 10 000 CV в каждой ветке"
   ]
  ],
  "b7Note": "Учитывается только новый объём каждого месяца.",
  "b8Sub": "Накопленные PV по меньшей ветке; без ограничения по сроку",
  "b8Cols": [
   "Карьерный статус",
   "PV меньшей ветки",
   "Разовая премия"
  ],
  "doubleTitle": "Double World Star",
  "doubleSub": "Следующий статус после World Star",
  "double": [
   [
    "1",
    "Левая ветка",
    "Лично приглашённый партнёр World Star"
   ],
   [
    "1",
    "Правая ветка",
    "Лично приглашённый партнёр World Star"
   ],
   [
    "50 000 $",
    "Карьерная премия",
    "Выплачивается один раз"
   ]
  ],
  "b8Note": "При переходе на следующий статус накопленные PV сохраняются. Карьерный статус и недельный уровень матчинга — разные понятия.",
  "b9Sub": "Процент от бинарных вознаграждений партнёров вашей команды",
  "lines": [
   [
    "Первая линия",
    "Лично приглашённые вами партнёры"
   ],
   [
    "Вторая линия",
    "Люди, которых пригласили партнёры первой линии"
   ],
   [
    "Третья линия",
    "Приглашённые участниками второй линии"
   ]
  ],
  "linesNote": "Следующие линии формируются таким же образом. Уровень матчинга и линия команды — разные понятия.",
  "weekTitle": "Расчётная неделя",
  "weekText": "Среда 00:00 — вторник 23:59. Объём нужно выполнить в каждой ветке отдельно, ставка определяется уровнем, выполненным за эту неделю.",
  "b9Cols": [
   "Уровень",
   "Объём каждой ветки",
   "Требования к команде",
   "Ставки по линиям"
  ],
  "line": "Линия",
  "noReq": "Дополнительных требований нет",
  "req": "Лично приглашённые: по 1 партнёру уровня {k} слева и справа",
  "reqPlus": "+ ещё 1 участник уровня {m} в любой ветке",
  "exTitle": "Пример на пятом уровне",
  "exSub": "Допущение: бинарные вознаграждения каждой линии — 10 000 $",
  "ex": [
   [
    "5 000 $",
    "Первая линия",
    "10 000 $ × 50%"
   ],
   [
    "1 000 $",
    "Вторая линия",
    "10 000 $ × 10%"
   ],
   [
    "500 $",
    "Третья линия",
    "10 000 $ × 5%"
   ],
   [
    "6 500 $",
    "Итого в примере",
    "5 000 + 1 000 + 500"
   ]
  ],
  "exNote": "Расчёт при выполненных условиях уровня; пример не является прогнозом дохода. У бинара есть недельный предел 20 000 $, для матчинга такой предел в тексте плана не установлен.",
  "sumTitle": "Коротко: условия плана",
  "sumSub": "Повторение главного",
  "sum": [
   [
    "Ежемесячная активность",
    "Нет обязательной ежемесячной закупки"
   ],
   [
    "Остаток объёма",
    "Сохраняется до совпадения в двух ветках"
   ],
   [
    "Накопительная карьера",
    "PV накапливаются и не обнуляются при переходе к следующему статусу"
   ],
   [
    "Маркетплейс",
    "25% CV от заказов клиентов по вашей ссылке, даже без команды"
   ],
   [
    "Матчинг",
    "Начальная ставка 10%, по первой линии — до 50% при выполнении условий уровня"
   ]
  ],
  "disclaimer": "Описание составлено по учебному модулю. Суммы в примерах иллюстрируют расчёт и не являются обещанием дохода. Проверяйте действующие правила компании.",
  "photo": "Иллюстрация к разделу"
 },
 "az": {
  "nav": "Mükafatlandırma planı",
  "title": "Mükafatlandırma planı",
  "sub": "TTS International-da endirimlər, bonuslar və mükafatlar necə hesablanır — addım-addım, hesablama nümunələri ilə.",
  "kicker": "Uğur Akademiyası · Modul 05",
  "heroTitle": "İki göstərici və doqquz mükafat növü",
  "heroText": "Hər bonus öz bazası ilə hesablanır: PV endirimi, binar faizini və karyeranı, CV isə mükafatların məbləğini müəyyən edir. Bölmələri ardıcıl öyrənin, sonda qısa təkrar var.",
  "facts": [
   [
    "40%-dək",
    "məhsullara endirim"
   ],
   [
    "13%-dək",
    "binar bonusun faizi"
   ],
   [
    "11",
    "karyera statusu"
   ],
   [
    "9",
    "matçinq səviyyəsi"
   ]
  ],
  "basicsTitle": "PV və CV: iki fərqli göstərici",
  "basicsSub": "Hər biri hesablamanın öz hissəsinə cavabdehdir",
  "pvTitle": "PV — kvalifikasiya balları",
  "pvText": "Şəxsi alış endirimi və binar faizini müəyyən edir. Komanda həcmi karyera statusunu müəyyən edir.",
  "cvTitle": "CV — komissiya həcmi",
  "cvText": "Sifarişlərə və budaqların üst-üstə düşən həcminə görə mükafatların hesablanma bazası.",
  "basicsNote": "Sifarişin göstəriciləri ödənişdən əvvəl şəxsi kabinetdə yoxlanılır.",
  "s1Title": "Şəxsi alış: endirim və binar faizi",
  "s1Sub": "Müstəqil yığılmış sifariş üçün pillələr",
  "s1Cols": [
   "Şəxsi alış",
   "Məhsullara endirim",
   "Binar bonusun faizi"
  ],
  "from": "{n} PV-dən",
  "s1Note": "Çatılmış ən yüksək pillə tətbiq olunur; hazır dəstlərin öz şərtləri var. Çatılmış binar faizi aylıq təsdiq olmadan saxlanılır.",
  "s2Title": "İki mükafat balansı",
  "s2Sub": "Hesablamanın bölünməsi və pul kisəsinin aylıq həddi",
  "bal": [
   [
    "Əsas balans",
    "Regionunuzun qaydalarına uyğun bank köçürməsi"
   ],
   [
    "Shopping Money",
    "Məhsul almaq üçün; qalıq saxlanılır"
   ],
   [
    "Aylıq hədd",
    "Limitə çatdıqdan sonra bütün hesablama əsas balansa gedir"
   ]
  ],
  "s2Cols": [
   "Hesablanıb",
   "Əsas balans",
   "Shopping Money"
  ],
  "s2TableTitle": "Shopping Money limiti necə işləyir",
  "s2TableSub": "Ay ərzində hesablamaların bölünməsinə nümunələr",
  "s2Ex1Title": "Pul kisəsinin limitinə 1 $ qalıbsa",
  "s2Ex1Text": "Bonus 25 $-dır, bu ay pul kisəsinə artıq 499 $ hesablanıb: 1 $ Shopping Money-yə, qalan 24 $ əsas balansa gedir.",
  "s2Ex2Title": "Shopping Money vəsaiti ilə alış",
  "s2Ex2Text": "Pul kisəsində 100 $, sifariş 130 $: 100 $ pul kisəsindən silinir, 30 $ əlavə ödənilir. Bütün məbləği və ya onun bir hissəsini ödəmək olar.",
  "s2Note": "Pul kisəsinə 500 $ köçürüldükdən sonra aylıq hədd dolur.",
  "indexTitle": "Doqquz mükafat növü",
  "indexSub": "Şərtlərinə keçmək üçün mükafat növünə klikləyin",
  "names": [
   "Marketpleys bonusu",
   "Referal bonusu",
   "Binar bonus",
   "Kuponlar",
   "Komanda ilə səyahət",
   "Dünya dövriyyəsindən pay",
   "Ezamiyyə bonusu",
   "Karyera və birdəfəlik mükafatlar",
   "Matçinq bonusu"
  ],
  "b1Sub": "Müştərinin sizin şəxsi keçidinizlə etdiyi alış",
  "b1Steps": [
   [
    "Sifariş",
    "Müştəri sifariş verir",
    "Məhsulları seçir və alışı ödəyir"
   ],
   [
    "Çatdırılma",
    "Şirkət çatdırır",
    "Sifarişin qablaşdırılması və müştəriyə göndərilməsi"
   ],
   [
    "25% CV",
    "Sizin bonusunuz",
    "100 CV × 25% = 25 $ — hesablama nümunəsi"
   ]
  ],
  "b1Note": "Alıcılarla işləmək üçün komanda qurmaq vacib deyil. Faiz alış qiymətinə deyil, CV-yə tətbiq olunur.",
  "b2Sub": "Şəxsən dəvət olunmuş partnyorun ilk alışı",
  "b2Steps": [
   [
    "Keçid",
    "Partnyorun qeydiyyatı",
    "Qeydiyyat üçün sizin keçidiniz istifadə olunur"
   ],
   [
    "CV",
    "İlk alış",
    "Sifarişin komissiya həcmi — hesablama bazası"
   ],
   [
    "18%",
    "Mükafat",
    "100 CV → 18 $ · 500 CV → 90 $ · 1 000 CV → 180 $"
   ]
  ],
  "upTitle": "Paketin artırılması sponsora nə vaxt bonus verir",
  "upSub": "Qeydiyyatdan sonrakı ilk 84 gündə paketin artırılması",
  "upCards": [
   [
    "Artırma sifarişi",
    "18% CV",
    "Baza — sifarişin komissiya həcmi"
   ],
   [
    "Adi təkrar sifariş",
    "—",
    "Belə referal mükafatı hesablanmır"
   ]
  ],
  "upCols": [
   "84 günədək",
   "84 gündən sonra"
  ],
  "upBefore": [
   "Bir sifarişlə fərq ödənilir:",
   "100 → 250 PV: +150 PV",
   "250 → 1000 PV: +750 PV"
  ],
  "upAfter": [
   "Bir sifarişlə hədəf paketin tam həcmi ödənilir.",
   "Referal bonusu hesablanmır."
  ],
  "upNote": "Paketi artırmaq üçün bir neçə kiçik alış toplanmır. Müddət başlanğıc variantı seçildikdən sonra qeydiyyat tarixindən hesablanır.",
  "b3Sub": "Faiz sol və sağ budağın üst-üstə düşən həcminə tətbiq olunur",
  "left": "Sol budaq",
  "right": "Sağ budaq",
  "carry": "Qalıq",
  "matched": "Üst-üstə düşdü: hər budaqda {v}",
  "b3Ex": "Nümunə: sol budaq — 12 000 CV, sağ budaq — 10 000 CV",
  "b3Cards": [
   [
    "Hər budaqda üst-üstə düşən",
    "Faiz üst-üstə düşən həcmə tətbiq olunur"
   ],
   [
    "Nümunədə mükafat",
    "7% → 700 $ · 13% → 1 300 $"
   ]
  ],
  "capTitle": "Fleş-aut: binarın həftəlik həddi",
  "capText": "Şərtlər yerinə yetirildikdə maksimum ödəniş hesablama həftəsi üçün 20 000 $-dır. Məhdudiyyət yalnız binar mükafatına aiddir.",
  "carryTitle": "İstifadə olunmamış həcm saxlanılır",
  "carryText": "CV qalığı iki budaqda üst-üstə düşməni gözləyir və növbəti hesablamalarda nəzərə alınır.",
  "duplTitle": "İki budaq və duplikasiya",
  "duplText": "Dövriyyə komandanın işi ilə formalaşır: partnyorlar öyrəndikləri hərəkətləri başqalarına ötürürlər.",
  "b3Note": "Ödəniş limiti qazanc vədi deyil.",
  "b4Sub": "Kupon hesablanmasının iki mənbəyi",
  "coupons": [
   [
    "Referal kuponu",
    "Bir dəfə — şəxsən dəvət olunmuş partnyorun ilk alışından"
   ],
   [
    "Şəxsi alışa görə kupon",
    "Hər öz sifarişinizdə"
   ]
  ],
  "couponValid": "Kupon aktivləşdirildiyi andan 30 gün qüvvədədir.",
  "orderTitle": "Əvvəl endirim, sonra kupon",
  "orderSub": "Dəyəri 100 $ olan məhsulun alışı nümunəsi",
  "order": [
   [
    "90 $",
    "Partnyor endirimi",
    "100 $ − 10%"
   ],
   [
    "27 $-dək",
    "Kuponla ödəniş limiti",
    "90 $-ın 30%-nədək"
   ],
   [
    "70 $",
    "20 $-lıq kuponla ödəniləcək",
    "90 $ − 20 $"
   ]
  ],
  "orderNote": "Bir sifariş üçün ya kupon, ya da Shopping Money seçilir.",
  "b5Sub": "Şərtlər hər səyahətdən əvvəl elan olunur",
  "trip": [
   [
    "İstiqamət və müddət",
    "Şirkət məkanı və kvalifikasiya dövrünü bildirir"
   ],
   [
    "Tələb olunan nəticə",
    "Partnyor şərtləri müəyyən olunmuş müddətdə yerinə yetirir"
   ],
   [
    "Nə ödənilir",
    "Ödənilən xərclərin siyahısı səyahətin şərtlərində dəqiqləşdirilir"
   ]
  ],
  "b5Note": "Hər səyahətin öz iştirak və xərclərin ödənilməsi şərtləri var.",
  "b6Sub": "İllik fond və iştirakçıların payları",
  "share": [
   [
    "1%",
    "Ümumi fond",
    [
     "Təqvim ilinin yekunlarına görə",
     "dünya dövriyyəsindən"
    ]
   ],
   [
    "Paylar",
    "Payların sayı",
    [
     "250 000 CV → 1 pay",
     "500 000 CV → 2 pay",
     "750 000 CV → 3 pay"
    ]
   ],
   [
    "Nümunə",
    "Fondun bölünməsi",
    [
     "10 000 $ ÷ 4 pay = 2 500 $",
     "1 pay → 2 500 $",
     "3 pay → 7 500 $"
    ]
   ]
  ],
  "b6Note": "Paylar üçün iki budaqda üst-üstə düşən illik həcm nəzərə alınır.",
  "b7Sub": "Cari ay üçün kiçik budağın yeni həcminə görə hesablama",
  "firstTitle": "İlk ödəniş: ardıcıl üç ay hər budaqda 10 000 CV-dən",
  "month": "Ay",
  "weaker": "Kiçik budaq",
  "minTitle": "Minimum götürülür",
  "minText": "10 000 CV → üçüncü ay üçün ödəniş",
  "fromTitle": "Dördüncü aydan",
  "b7Cols": [
   "Hər budaqda yeni həcm",
   "Ödəniş"
  ],
  "andMore": "və yuxarı",
  "pauseTitle": "Ödəniş nə vaxt dayandırılır",
  "pauseCards": [
   [
    "5 000 CV-dən az",
    "Ödənişlərdə fasilə",
    "Şərtlər bərpa olunanadək"
   ],
   [
    "3 ay",
    "Bərpa",
    "Ardıcıl üç ay hər budaqda 10 000 CV-dən"
   ]
  ],
  "b7Note": "Hər ayın yalnız yeni həcmi nəzərə alınır.",
  "b8Sub": "Kiçik budaq üzrə toplanmış PV; müddət məhdudiyyəti yoxdur",
  "b8Cols": [
   "Karyera statusu",
   "Kiçik budağın PV-si",
   "Birdəfəlik mükafat"
  ],
  "doubleTitle": "Double World Star",
  "doubleSub": "World Star-dan sonrakı status",
  "double": [
   [
    "1",
    "Sol budaq",
    "Şəxsən dəvət olunmuş World Star partnyoru"
   ],
   [
    "1",
    "Sağ budaq",
    "Şəxsən dəvət olunmuş World Star partnyoru"
   ],
   [
    "50 000 $",
    "Karyera mükafatı",
    "Bir dəfə ödənilir"
   ]
  ],
  "b8Note": "Növbəti statusa keçdikdə toplanmış PV saxlanılır. Karyera statusu və həftəlik matçinq səviyyəsi fərqli anlayışlardır.",
  "b9Sub": "Komandanızdakı partnyorların binar mükafatlarından faiz",
  "lines": [
   [
    "Birinci xətt",
    "Şəxsən dəvət etdiyiniz partnyorlar"
   ],
   [
    "İkinci xətt",
    "Birinci xəttin partnyorlarının dəvət etdiyi insanlar"
   ],
   [
    "Üçüncü xətt",
    "İkinci xəttin iştirakçılarının dəvət etdikləri"
   ]
  ],
  "linesNote": "Növbəti xətlər eyni qaydada formalaşır. Matçinq səviyyəsi və komanda xətti fərqli anlayışlardır.",
  "weekTitle": "Hesablama həftəsi",
  "weekText": "Çərşənbə 00:00 — çərşənbə axşamı 23:59. Həcm hər budaqda ayrıca yerinə yetirilməlidir; faiz bu həftə yerinə yetirilmiş səviyyə ilə müəyyən olunur.",
  "b9Cols": [
   "Səviyyə",
   "Hər budağın həcmi",
   "Komandaya tələblər",
   "Xətlər üzrə faizlər"
  ],
  "line": "Xətt",
  "noReq": "Əlavə tələb yoxdur",
  "req": "Şəxsən dəvət olunanlar: sol və sağda {k}-ci səviyyədən 1 partnyor",
  "reqPlus": "+ istənilən budaqda {m}-cü səviyyədən daha 1 iştirakçı",
  "exTitle": "Beşinci səviyyədə nümunə",
  "exSub": "Fərziyyə: hər xəttin binar mükafatları — 10 000 $",
  "ex": [
   [
    "5 000 $",
    "Birinci xətt",
    "10 000 $ × 50%"
   ],
   [
    "1 000 $",
    "İkinci xətt",
    "10 000 $ × 10%"
   ],
   [
    "500 $",
    "Üçüncü xətt",
    "10 000 $ × 5%"
   ],
   [
    "6 500 $",
    "Nümunədə cəmi",
    "5 000 + 1 000 + 500"
   ]
  ],
  "exNote": "Hesablama səviyyənin şərtləri yerinə yetirildikdə aparılır; nümunə gəlir proqnozu deyil. Binarın həftəlik həddi 20 000 $-dır, matçinq üçün planın mətnində belə hədd müəyyən olunmayıb.",
  "sumTitle": "Qısaca: planın şərtləri",
  "sumSub": "Əsas məqamların təkrarı",
  "sum": [
   [
    "Aylıq aktivlik",
    "Məcburi aylıq alış yoxdur"
   ],
   [
    "Həcm qalığı",
    "İki budaqda üst-üstə düşənədək saxlanılır"
   ],
   [
    "Toplanan karyera",
    "PV toplanır və növbəti statusa keçdikdə sıfırlanmır"
   ],
   [
    "Marketpleys",
    "Keçidinizlə gələn müştəri sifarişlərindən 25% CV — komanda olmadan da"
   ],
   [
    "Matçinq",
    "Başlanğıc faiz 10%, səviyyənin şərtləri yerinə yetirildikdə birinci xətt üzrə 50%-dək"
   ]
  ],
  "disclaimer": "Təsvir tədris moduluna əsasən hazırlanıb. Nümunələrdəki məbləğlər hesablamanı izah edir və gəlir vədi deyil. Şirkətin qüvvədə olan qaydalarını yoxlayın.",
  "photo": "Bölməyə illüstrasiya"
 },
 "en": {
  "nav": "Compensation plan",
  "title": "Compensation plan",
  "sub": "How TTS International discounts, bonuses and awards are calculated, step by step and with worked examples.",
  "kicker": "Success Academy · Module 05",
  "heroTitle": "Two metrics and nine types of rewards",
  "heroText": "Each bonus has its own base: PV sets your discount, binary rate and career, while CV sets the amount of your rewards. Go through the sections in order; a short recap is at the end.",
  "facts": [
   [
    "up to 40%",
    "product discount"
   ],
   [
    "up to 13%",
    "binary bonus rate"
   ],
   [
    "11",
    "career ranks"
   ],
   [
    "9",
    "matching levels"
   ]
  ],
  "basicsTitle": "PV and CV: two different metrics",
  "basicsSub": "Each one covers its own part of the calculation",
  "pvTitle": "PV — qualifying points",
  "pvText": "Your personal purchase sets your discount and binary rate. Team volume sets your career rank.",
  "cvTitle": "CV — commissionable volume",
  "cvText": "The base for rewards on orders and on the matched volume of your branches.",
  "basicsNote": "You can check the figures of every order in your back office before paying.",
  "s1Title": "Personal purchase: discount and binary rate",
  "s1Sub": "Tiers for an order you put together yourself",
  "s1Cols": [
   "Personal purchase",
   "Product discount",
   "Binary bonus rate"
  ],
  "from": "from {n} PV",
  "s1Note": "The highest tier reached applies; ready-made sets have their own terms. Once reached, your binary rate is kept without monthly confirmation.",
  "s2Title": "Two reward balances",
  "s2Sub": "How earnings are split and the monthly wallet limit",
  "bal": [
   [
    "Main balance",
    "Bank transfer under the rules of your region"
   ],
   [
    "Shopping Money",
    "For buying products; the balance carries over"
   ],
   [
    "Monthly limit",
    "Once it is reached, all earnings go to the main balance"
   ]
  ],
  "s2Cols": [
   "Earned",
   "Main balance",
   "Shopping Money"
  ],
  "s2TableTitle": "How the Shopping Money limit works",
  "s2TableSub": "Examples of how monthly earnings are split",
  "s2Ex1Title": "If $1 is left before the wallet limit",
  "s2Ex1Text": "A $25 bonus when $499 has already gone to the wallet this month: $1 goes to Shopping Money and the remaining $24 to the main balance.",
  "s2Ex2Title": "Buying with Shopping Money",
  "s2Ex2Text": "$100 in the wallet and a $130 order: $100 is paid from the wallet and $30 is paid separately. You can pay the full price or part of it.",
  "s2Note": "Once $500 has been credited to the wallet, the monthly limit is reached.",
  "indexTitle": "Nine types of rewards",
  "indexSub": "Click a reward type to jump to its terms",
  "names": [
   "Marketplace bonus",
   "Referral bonus",
   "Binary bonus",
   "Coupons",
   "Team travel",
   "Global turnover share",
   "Travel allowance bonus",
   "Career and one-time awards",
   "Matching bonus"
  ],
  "b1Sub": "A customer purchase made through your personal link",
  "b1Steps": [
   [
    "Order",
    "The customer places an order",
    "Chooses products and pays for them"
   ],
   [
    "Delivery",
    "The company delivers",
    "The order is packed and shipped to the customer"
   ],
   [
    "25% CV",
    "Your bonus",
    "100 CV × 25% = $25, an example"
   ]
  ],
  "b1Note": "You can work with customers without having built a team. The rate applies to CV, not automatically to the purchase price.",
  "b2Sub": "The first purchase of a partner you personally invited",
  "b2Steps": [
   [
    "Link",
    "Partner registration",
    "Your link is used to register"
   ],
   [
    "CV",
    "First purchase",
    "The commissionable volume of the order is the base"
   ],
   [
    "18%",
    "Reward",
    "100 CV → $18 · 500 CV → $90 · 1,000 CV → $180"
   ]
  ],
  "upTitle": "When an upgrade earns the sponsor a bonus",
  "upSub": "A package upgrade within 84 days of registration",
  "upCards": [
   [
    "Upgrade order",
    "18% CV",
    "Based on the commissionable volume of the order"
   ],
   [
    "Regular repeat order",
    "—",
    "No referral reward is paid"
   ]
  ],
  "upCols": [
   "Within 84 days",
   "After 84 days"
  ],
  "upBefore": [
   "Pay the difference in one order:",
   "100 → 250 PV: +150 PV",
   "250 → 1000 PV: +750 PV"
  ],
  "upAfter": [
   "Pay the full volume of the target package in one order.",
   "No referral bonus is paid."
  ],
  "upNote": "Several small purchases do not add up to an upgrade. The period starts at registration, after the starting option is chosen.",
  "b3Sub": "The rate applies to the matched volume of the left and right branches",
  "left": "Left branch",
  "right": "Right branch",
  "carry": "Carry-over",
  "matched": "Matched: {v} in each branch",
  "b3Ex": "Example: left branch 12,000 CV, right branch 10,000 CV",
  "b3Cards": [
   [
    "Matched in each branch",
    "The rate applies to the matched volume"
   ],
   [
    "Reward in the example",
    "7% → $700 · 13% → $1,300"
   ]
  ],
  "capTitle": "Flush-out: weekly binary cap",
  "capText": "The maximum payout is $20,000 per calculation week when the conditions are met. The cap applies only to the binary reward.",
  "carryTitle": "Unused volume is kept",
  "carryText": "The remaining CV waits to be matched in both branches and counts in later calculations.",
  "duplTitle": "Two branches and duplication",
  "duplText": "Turnover grows through teamwork: partners pass on what they have learned.",
  "b3Note": "The payout cap is not a promise of earnings.",
  "b4Sub": "Two sources of coupons",
  "coupons": [
   [
    "Referral coupon",
    "Once, from the first purchase of a partner you personally invited"
   ],
   [
    "Personal purchase coupon",
    "With every order of your own"
   ]
  ],
  "couponValid": "A coupon is valid for 30 days from activation.",
  "orderTitle": "Discount first, then the coupon",
  "orderSub": "Example: buying a product that costs $100",
  "order": [
   [
    "$90",
    "Partner discount",
    "$100 − 10%"
   ],
   [
    "up to $27",
    "Coupon payment limit",
    "Up to 30% of $90"
   ],
   [
    "$70",
    "To pay with a $20 coupon",
    "$90 − $20"
   ]
  ],
  "orderNote": "For a single order you use either a coupon or Shopping Money.",
  "b5Sub": "The terms are announced before each trip",
  "trip": [
   [
    "Destination and dates",
    "The company announces the place and the qualifying period"
   ],
   [
    "Required result",
    "The partner meets the conditions within the set period"
   ],
   [
    "What is covered",
    "The list of covered expenses is given in the trip terms"
   ]
  ],
  "b5Note": "Each trip has its own terms for taking part and for covering expenses.",
  "b6Sub": "The annual pool and the participants’ shares",
  "share": [
   [
    "1%",
    "Total pool",
    [
     "Based on the calendar year",
     "of global turnover"
    ]
   ],
   [
    "Shares",
    "Number of shares",
    [
     "250,000 CV → 1 share",
     "500,000 CV → 2 shares",
     "750,000 CV → 3 shares"
    ]
   ],
   [
    "Example",
    "Splitting the pool",
    [
     "$10,000 ÷ 4 shares = $2,500",
     "1 share → $2,500",
     "3 shares → $7,500"
    ]
   ]
  ],
  "b6Note": "Shares are based on the annual volume matched in both branches.",
  "b7Sub": "Calculated on the new volume of the weaker branch in the current month",
  "firstTitle": "First payout: three months in a row with at least 10,000 CV in each branch",
  "month": "Month",
  "weaker": "Weaker branch",
  "minTitle": "The minimum counts",
  "minText": "10,000 CV → payout for the third month",
  "fromTitle": "From the fourth month",
  "b7Cols": [
   "New volume in each branch",
   "Payout"
  ],
  "andMore": "and more",
  "pauseTitle": "When the payout is paused",
  "pauseCards": [
   [
    "Under 5,000 CV",
    "Payouts paused",
    "Until the conditions are met again"
   ],
   [
    "3 months",
    "Restoring",
    "Three months in a row with at least 10,000 CV in each branch"
   ]
  ],
  "b7Note": "Only the new volume of each month counts.",
  "b8Sub": "Accumulated PV in the weaker branch, with no time limit",
  "b8Cols": [
   "Career rank",
   "Weaker-branch PV",
   "One-time award"
  ],
  "doubleTitle": "Double World Star",
  "doubleSub": "The rank after World Star",
  "double": [
   [
    "1",
    "Left branch",
    "A personally invited World Star partner"
   ],
   [
    "1",
    "Right branch",
    "A personally invited World Star partner"
   ],
   [
    "$50,000",
    "Career award",
    "Paid once"
   ]
  ],
  "b8Note": "Accumulated PV is kept when you move to the next rank. Career rank and weekly matching level are different things.",
  "b9Sub": "A percentage of the binary rewards of partners in your team",
  "lines": [
   [
    "First line",
    "Partners you personally invited"
   ],
   [
    "Second line",
    "People invited by your first-line partners"
   ],
   [
    "Third line",
    "People invited by your second-line members"
   ]
  ],
  "linesNote": "Further lines are formed the same way. Matching level and team line are different things.",
  "weekTitle": "Calculation week",
  "weekText": "Wednesday 00:00 to Tuesday 23:59. The volume must be reached in each branch separately; the rate depends on the level reached that week.",
  "b9Cols": [
   "Level",
   "Volume in each branch",
   "Team requirements",
   "Rates by line"
  ],
  "line": "Line",
  "noReq": "No extra requirements",
  "req": "Personally invited: one level {k} partner on the left and one on the right",
  "reqPlus": "+ one more level {m} member in either branch",
  "exTitle": "Example at level 5",
  "exSub": "Assumption: the binary rewards of each line are $10,000",
  "ex": [
   [
    "$5,000",
    "First line",
    "$10,000 × 50%"
   ],
   [
    "$1,000",
    "Second line",
    "$10,000 × 10%"
   ],
   [
    "$500",
    "Third line",
    "$10,000 × 5%"
   ],
   [
    "$6,500",
    "Total in the example",
    "5,000 + 1,000 + 500"
   ]
  ],
  "exNote": "Calculated with the level conditions met; the example is not an income forecast. The binary bonus has a weekly cap of $20,000; the plan sets no such cap for matching.",
  "sumTitle": "In short: the plan terms",
  "sumSub": "A recap of the key points",
  "sum": [
   [
    "Monthly activity",
    "No mandatory monthly purchase"
   ],
   [
    "Volume carry-over",
    "Kept until it is matched in both branches"
   ],
   [
    "Cumulative career",
    "PV accumulates and is not reset when you move up a rank"
   ],
   [
    "Marketplace",
    "25% CV on customer orders through your link, even without a team"
   ],
   [
    "Matching",
    "A starting rate of 10%, up to 50% on the first line when the level conditions are met"
   ]
  ],
  "disclaimer": "This description is based on the training module. The amounts in the examples illustrate the calculation and are not a promise of income. Check the company’s current rules.",
  "photo": "Section illustration"
 },
 "tr": {
  "nav": "Kazanç planı",
  "title": "Kazanç planı",
  "sub": "TTS International’da indirimler, bonuslar ve ödüller nasıl hesaplanır: adım adım, hesaplama örnekleriyle.",
  "kicker": "Başarı Akademisi · Modül 05",
  "heroTitle": "İki gösterge ve dokuz kazanç türü",
  "heroText": "Her bonus kendi tabanıyla hesaplanır: PV indirimi, ikili oranını ve kariyeri, CV ise kazançların tutarını belirler. Bölümleri sırayla inceleyin; sonda kısa bir tekrar var.",
  "facts": [
   [
    "%40’a kadar",
    "ürün indirimi"
   ],
   [
    "%13’e kadar",
    "ikili bonus oranı"
   ],
   [
    "11",
    "kariyer statüsü"
   ],
   [
    "9",
    "eşleştirme seviyesi"
   ]
  ],
  "basicsTitle": "PV ve CV: iki farklı gösterge",
  "basicsSub": "Her biri hesaplamanın kendi kısmından sorumludur",
  "pvTitle": "PV — kalifikasyon puanları",
  "pvText": "Kişisel alım indirimi ve ikili oranını belirler. Ekip hacmi kariyer statüsünü belirler.",
  "cvTitle": "CV — komisyon hacmi",
  "cvText": "Siparişler ve kolların eşleşen hacmi için kazançların hesaplama tabanı.",
  "basicsNote": "Siparişin göstergeleri ödemeden önce kişisel panelde kontrol edilir.",
  "s1Title": "Kişisel alım: indirim ve ikili oranı",
  "s1Sub": "Kendi oluşturduğunuz sipariş için basamaklar",
  "s1Cols": [
   "Kişisel alım",
   "Ürün indirimi",
   "İkili bonus oranı"
  ],
  "from": "{n} PV’den itibaren",
  "s1Note": "Ulaşılan en yüksek basamak uygulanır; hazır setlerin kendi koşulları vardır. Ulaşılan ikili oranı aylık onay olmadan korunur.",
  "s2Title": "İki kazanç bakiyesi",
  "s2Sub": "Kazancın dağılımı ve cüzdanın aylık sınırı",
  "bal": [
   [
    "Ana bakiye",
    "Bölgenizin kurallarına göre banka transferi"
   ],
   [
    "Shopping Money",
    "Ürün almak için; kalan tutar korunur"
   ],
   [
    "Aylık sınır",
    "Sınıra ulaşıldıktan sonra tüm kazanç ana bakiyeye gider"
   ]
  ],
  "s2Cols": [
   "Kazanılan",
   "Ana bakiye",
   "Shopping Money"
  ],
  "s2TableTitle": "Shopping Money sınırı nasıl işler",
  "s2TableSub": "Aylık kazançların dağılımına örnekler",
  "s2Ex1Title": "Cüzdan sınırına 1 $ kaldıysa",
  "s2Ex1Text": "25 $ bonus, bu ay cüzdana zaten 499 $ yatırılmış: 1 $ Shopping Money’ye, kalan 24 $ ana bakiyeye gider.",
  "s2Ex2Title": "Shopping Money ile alışveriş",
  "s2Ex2Text": "Cüzdanda 100 $, sipariş 130 $: 100 $ cüzdandan düşülür, 30 $ ayrıca ödenir. Tutarın tamamını veya bir kısmını ödeyebilirsiniz.",
  "s2Note": "Cüzdana 500 $ yatırıldıktan sonra aylık sınıra ulaşılır.",
  "indexTitle": "Dokuz kazanç türü",
  "indexSub": "Koşullarına gitmek için bir kazanç türüne tıklayın",
  "names": [
   "Pazaryeri bonusu",
   "Referans bonusu",
   "İkili bonus",
   "Kuponlar",
   "Ekiple seyahat",
   "Dünya cirosundan pay",
   "Seyahat harcırahı bonusu",
   "Kariyer ve tek seferlik ödüller",
   "Eşleştirme bonusu"
  ],
  "b1Sub": "Müşterinin kişisel bağlantınız üzerinden yaptığı alışveriş",
  "b1Steps": [
   [
    "Sipariş",
    "Müşteri sipariş verir",
    "Ürünleri seçer ve öder"
   ],
   [
    "Teslimat",
    "Şirket teslim eder",
    "Siparişin paketlenmesi ve müşteriye gönderilmesi"
   ],
   [
    "%25 CV",
    "Bonusunuz",
    "100 CV × %25 = 25 $, hesaplama örneği"
   ]
  ],
  "b1Note": "Müşterilerle çalışmak için ekip kurmuş olmanız gerekmez. Oran satın alma fiyatına değil, CV’ye uygulanır.",
  "b2Sub": "Kişisel olarak davet ettiğiniz partnerin ilk alışverişi",
  "b2Steps": [
   [
    "Bağlantı",
    "Partnerin kaydı",
    "Kayıt için sizin bağlantınız kullanılır"
   ],
   [
    "CV",
    "İlk alışveriş",
    "Siparişin komisyon hacmi hesaplama tabanıdır"
   ],
   [
    "%18",
    "Kazanç",
    "100 CV → 18 $ · 500 CV → 90 $ · 1 000 CV → 180 $"
   ]
  ],
  "upTitle": "Paket yükseltme sponsora ne zaman bonus kazandırır",
  "upSub": "Kayıttan sonraki ilk 84 günde paket yükseltme",
  "upCards": [
   [
    "Yükseltme siparişi",
    "%18 CV",
    "Taban: siparişin komisyon hacmi"
   ],
   [
    "Normal tekrar sipariş",
    "—",
    "Bu tür referans kazancı ödenmez"
   ]
  ],
  "upCols": [
   "84 güne kadar",
   "84 günden sonra"
  ],
  "upBefore": [
   "Tek siparişle fark ödenir:",
   "100 → 250 PV: +150 PV",
   "250 → 1000 PV: +750 PV"
  ],
  "upAfter": [
   "Tek siparişle hedef paketin tam hacmi ödenir.",
   "Referans bonusu ödenmez."
  ],
  "upNote": "Paket yükseltme için birkaç küçük alışveriş toplanmaz. Süre, başlangıç seçeneği seçildikten sonra kayıt tarihinden itibaren işler.",
  "b3Sub": "Oran sol ve sağ kolun eşleşen hacmine uygulanır",
  "left": "Sol kol",
  "right": "Sağ kol",
  "carry": "Kalan",
  "matched": "Eşleşen: her kolda {v}",
  "b3Ex": "Örnek: sol kol 12 000 CV, sağ kol 10 000 CV",
  "b3Cards": [
   [
    "Her kolda eşleşen",
    "Oran eşleşen hacme uygulanır"
   ],
   [
    "Örnekteki kazanç",
    "%7 → 700 $ · %13 → 1 300 $"
   ]
  ],
  "capTitle": "Flaş-aut: ikilinin haftalık sınırı",
  "capText": "Koşullar sağlandığında hesaplama haftası başına en yüksek ödeme 20 000 $’dır. Sınır yalnızca ikili kazanç için geçerlidir.",
  "carryTitle": "Kullanılmayan hacim korunur",
  "carryText": "Kalan CV iki kolda eşleşmeyi bekler ve sonraki hesaplamalarda dikkate alınır.",
  "duplTitle": "İki kol ve çoğaltma",
  "duplText": "Ciro ekip çalışmasıyla oluşur: partnerler öğrendikleri adımları başkalarına aktarır.",
  "b3Note": "Ödeme sınırı bir kazanç vaadi değildir.",
  "b4Sub": "Kuponların iki kaynağı",
  "coupons": [
   [
    "Referans kuponu",
    "Bir kez: kişisel olarak davet ettiğiniz partnerin ilk alışverişinden"
   ],
   [
    "Kişisel alım kuponu",
    "Kendi her siparişinizde"
   ]
  ],
  "couponValid": "Kupon, etkinleştirildiği andan itibaren 30 gün geçerlidir.",
  "orderTitle": "Önce indirim, sonra kupon",
  "orderSub": "100 $ değerinde bir ürün alımı örneği",
  "order": [
   [
    "90 $",
    "Partner indirimi",
    "100 $ − %10"
   ],
   [
    "27 $’a kadar",
    "Kuponla ödeme sınırı",
    "90 $’ın %30’una kadar"
   ],
   [
    "70 $",
    "20 $’lık kuponla ödenecek",
    "90 $ − 20 $"
   ]
  ],
  "orderNote": "Bir sipariş için ya kupon ya da Shopping Money seçilir.",
  "b5Sub": "Koşullar her seyahatten önce duyurulur",
  "trip": [
   [
    "Yer ve tarihler",
    "Şirket yeri ve kalifikasyon dönemini bildirir"
   ],
   [
    "Gereken sonuç",
    "Partner koşulları belirlenen sürede yerine getirir"
   ],
   [
    "Neler karşılanır",
    "Karşılanan masrafların listesi seyahat koşullarında belirtilir"
   ]
  ],
  "b5Note": "Her seyahatin kendi katılım ve masraf karşılama koşulları vardır.",
  "b6Sub": "Yıllık fon ve katılımcıların payları",
  "share": [
   [
    "%1",
    "Toplam fon",
    [
     "Takvim yılının sonunda",
     "dünya cirosundan"
    ]
   ],
   [
    "Paylar",
    "Pay sayısı",
    [
     "250 000 CV → 1 pay",
     "500 000 CV → 2 pay",
     "750 000 CV → 3 pay"
    ]
   ],
   [
    "Örnek",
    "Fonun bölünmesi",
    [
     "10 000 $ ÷ 4 pay = 2 500 $",
     "1 pay → 2 500 $",
     "3 pay → 7 500 $"
    ]
   ]
  ],
  "b6Note": "Paylar için iki kolda eşleşen yıllık hacim dikkate alınır.",
  "b7Sub": "Cari ayda zayıf kolun yeni hacmine göre hesaplama",
  "firstTitle": "İlk ödeme: üst üste üç ay her kolda en az 10 000 CV",
  "month": "Ay",
  "weaker": "Zayıf kol",
  "minTitle": "En düşük değer alınır",
  "minText": "10 000 CV → üçüncü ay için ödeme",
  "fromTitle": "Dördüncü aydan itibaren",
  "b7Cols": [
   "Her kolda yeni hacim",
   "Ödeme"
  ],
  "andMore": "ve üzeri",
  "pauseTitle": "Ödeme ne zaman durdurulur",
  "pauseCards": [
   [
    "5 000 CV’nin altında",
    "Ödemelere ara",
    "Koşullar yeniden sağlanana kadar"
   ],
   [
    "3 ay",
    "Yeniden başlama",
    "Üst üste üç ay her kolda en az 10 000 CV"
   ]
  ],
  "b7Note": "Her ayın yalnızca yeni hacmi dikkate alınır.",
  "b8Sub": "Zayıf kolda biriken PV; süre sınırı yok",
  "b8Cols": [
   "Kariyer statüsü",
   "Zayıf kolun PV’si",
   "Tek seferlik ödül"
  ],
  "doubleTitle": "Double World Star",
  "doubleSub": "World Star’dan sonraki statü",
  "double": [
   [
    "1",
    "Sol kol",
    "Kişisel olarak davet edilmiş World Star partner"
   ],
   [
    "1",
    "Sağ kol",
    "Kişisel olarak davet edilmiş World Star partner"
   ],
   [
    "50 000 $",
    "Kariyer ödülü",
    "Bir kez ödenir"
   ]
  ],
  "b8Note": "Bir sonraki statüye geçerken biriken PV korunur. Kariyer statüsü ile haftalık eşleştirme seviyesi farklı kavramlardır.",
  "b9Sub": "Ekibinizdeki partnerlerin ikili kazançlarından yüzde",
  "lines": [
   [
    "Birinci hat",
    "Kişisel olarak davet ettiğiniz partnerler"
   ],
   [
    "İkinci hat",
    "Birinci hat partnerlerinin davet ettiği kişiler"
   ],
   [
    "Üçüncü hat",
    "İkinci hat üyelerinin davet ettikleri"
   ]
  ],
  "linesNote": "Sonraki hatlar aynı şekilde oluşur. Eşleştirme seviyesi ile ekip hattı farklı kavramlardır.",
  "weekTitle": "Hesaplama haftası",
  "weekText": "Çarşamba 00:00 – salı 23:59. Hacim her kolda ayrı ayrı sağlanmalıdır; oran o hafta ulaşılan seviyeye göre belirlenir.",
  "b9Cols": [
   "Seviye",
   "Her kolun hacmi",
   "Ekip koşulları",
   "Hatlara göre oranlar"
  ],
  "line": "Hat",
  "noReq": "Ek koşul yok",
  "req": "Kişisel davet: solda ve sağda {k}. seviyeden birer partner",
  "reqPlus": "+ herhangi bir kolda {m}. seviyeden bir üye daha",
  "exTitle": "Beşinci seviyede örnek",
  "exSub": "Varsayım: her hattın ikili kazançları 10 000 $",
  "ex": [
   [
    "5 000 $",
    "Birinci hat",
    "10 000 $ × %50"
   ],
   [
    "1 000 $",
    "İkinci hat",
    "10 000 $ × %10"
   ],
   [
    "500 $",
    "Üçüncü hat",
    "10 000 $ × %5"
   ],
   [
    "6 500 $",
    "Örnekte toplam",
    "5 000 + 1 000 + 500"
   ]
  ],
  "exNote": "Hesaplama seviye koşulları sağlandığında yapılır; örnek bir gelir tahmini değildir. İkili bonusun haftalık sınırı 20 000 $’dır, plan metninde eşleştirme için böyle bir sınır yoktur.",
  "sumTitle": "Kısaca: planın koşulları",
  "sumSub": "Önemli noktaların tekrarı",
  "sum": [
   [
    "Aylık aktiflik",
    "Zorunlu aylık alım yok"
   ],
   [
    "Hacim devri",
    "İki kolda eşleşene kadar korunur"
   ],
   [
    "Birikimli kariyer",
    "PV birikir ve bir sonraki statüye geçerken sıfırlanmaz"
   ],
   [
    "Pazaryeri",
    "Bağlantınızla gelen müşteri siparişlerinden %25 CV, ekip olmadan da"
   ],
   [
    "Eşleştirme",
    "Başlangıç oranı %10, seviye koşulları sağlanınca birinci hatta %50’ye kadar"
   ]
  ],
  "disclaimer": "Bu açıklama eğitim modülüne göre hazırlanmıştır. Örneklerdeki tutarlar hesaplamayı gösterir, gelir vaadi değildir. Şirketin güncel kurallarını kontrol edin.",
  "photo": "Bölüm görseli"
 }
};
['ru','az','en','tr'].forEach(l=>{if(T[l])T[l].marketing=PLAN_TX[l].nav;});
const PLAN_ICONS={
 wallet:'<path d="M4 7.5 16.5 4.5V7.5"/><rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M15 12h5.5v4H15a2 2 0 0 1 0-4z"/>',
 bag:'<path d="M5.5 8h13l1 12.5h-15z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
 link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="m12 12 7-7M16 5h3v3"/>',
 ticket:'<path d="M3.5 7h17v3a2 2 0 0 0 0 4v3h-17v-3a2 2 0 0 0 0-4z"/><path d="M15 7v2M15 11v2M15 15v2"/>',
 globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17"/>',
 team:'<circle cx="12" cy="7" r="2.6"/><path d="M8 13a4 4 0 0 1 8 0"/><circle cx="6" cy="14" r="2"/><circle cx="18" cy="14" r="2"/><path d="M2.8 20a3.2 3.2 0 0 1 6.4 0M14.8 20a3.2 3.2 0 0 1 6.4 0"/>',
 calendar:'<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M8 13.5h2M14 13.5h2M8 16.5h2M14 16.5h2"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.5 2"/>',
 award:'<circle cx="12" cy="9" r="5.5"/><path d="m12 6.5.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z"/><path d="m9 13.8-2 6.7 3-1.4M15 13.8l2 6.7-3-1.4"/>',
 check:'<circle cx="12" cy="12" r="8.5"/><path d="m8.2 12.3 2.6 2.6 5-5.4"/>'
};
function planIcon(k){return `<span class="plan-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${PLAN_ICONS[k]||PLAN_ICONS.check}</svg></span>`}
function planTx(){return PLAN_TX[state.lang]||PLAN_TX.ru}
function planNum(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,state.lang==='en'?',':' ')}
function planMoney(n){return state.lang==='en'?'$'+planNum(n):planNum(n)+' $'}
function planPct(n){return state.lang==='tr'?'%'+n:n+'%'}
function planCV(n){return planNum(n)+' CV'}
function planHead(kicker,title,sub,id){return `<div class="plan-head"${id?` id="${id}"`:''}><div class="plan-kicker">${esc(kicker)}</div><h2>${esc(title)}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div>`}
function planCard(icon,big,title,text){const body=Array.isArray(text)?`<ul>${text.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:(text?`<p>${esc(text)}</p>`:'');return `<div class="plan-card">${icon?planIcon(icon):''}${big?`<div class="plan-big">${esc(big)}</div>`:''}${title?`<h3>${esc(title)}</h3>`:''}${body}</div>`}
function planMini(icon,title,big,text){return `<div class="plan-card plan-mini"><div class="plan-mini-head">${planIcon(icon)}<h3>${esc(title)}</h3></div>${big&&big!=='—'?`<div class="plan-big">${esc(big)}</div>`:''}<p>${esc(text)}</p></div>`}
function planBanner(t){return `<div class="plan-banner">${esc(t)}</div>`}
function planPhoto(key,caption){const t=planTx();return `<figure class="plan-figure"><img class="plan-photo" src="img/plan/${key}.jpg" alt="${esc(t.photo)}" loading="lazy" decoding="async"><figcaption class="plan-caption">${esc(caption)}</figcaption></figure>`}
function planTable(cols,rows,cls=''){return `<div class="tablewrap"><table class="plan-table ${cls}"><thead><tr>${cols.map(c=>`<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`}
function planGo(i){const el=document.getElementById('plan-b'+i);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}
function renderMarketing(){
 const t=planTx(),kick=t.kicker,n=(i)=>String(i).padStart(2,'0')+'. '+t.names[i-1];
 const caption=String(kick).split('·')[0].trim()+' · TTS International';
 const s1=[[10,10,5],[100,20,7],[250,30,9],[600,35,11],[1000,40,13]].map(([pv,d,b])=>`<tr data-pv="${pv}"><td>${esc(t.from.replace('{n}',planNum(pv)))}</td><td class="hl">${planPct(d)}</td><td class="hl">${planPct(b)}</td></tr>`);
 const s2=[[1000,900,100],[3000,2700,300],[5000,4500,500],[10000,9500,500]].map(r=>`<tr><td>${planMoney(r[0])}</td><td>${planMoney(r[1])}</td><td class="hl">${planMoney(r[2])}</td></tr>`);
 const career=[['Star',1000,0],['Bronze Star',3000,0],['Silver Star',6000,25],['Gold Star',15000,100],['Crown Star',35000,200],['Shining Star',75000,500],['Diamond Star',150000,1000],['Royal Star',350000,3000],['King Star',750000,10000],['World Star',1500000,20000]]
  .map(([nm,pv,b],i)=>`<tr data-rank="${i+1}"><td><span class="plan-step">${i+1}</span>${esc(nm)}</td><td>${planNum(pv)}</td><td class="hl">${b?planMoney(b):'—'}</td></tr>`)
  .concat([`<tr class="plan-row-top" data-rank="11"><td><span class="plan-step">11</span>Double World Star</td><td>World Star × 2</td><td class="hl">${planMoney(50000)}</td></tr>`]);
 const allowance=[[5000,100],[10000,200],[15000,300],[20000,400],[25000,500]].map(([cv,pay],i)=>`<tr><td>${planCV(cv)}${i===4?' '+esc(t.andMore):''}</td><td class="hl">${planMoney(pay)}</td></tr>`);
 const lv=[[300,0,0,[10]],[750,0,0,[15]],[1500,1,0,[20,5]],[3000,1,0,[40,10]],[6000,1,4,[50,10,5]],[12500,2,4,[50,15,10,5]],[25000,4,4,[50,15,10,10]],[60000,4,5,[50,20,10,10]],[125000,5,6,[50,25,15,10,5]]]
  .map(([v,k,m,r],i)=>`<tr><td><span class="plan-step">${i+1}</span></td><td>${planCV(v)}</td><td>${k?esc(t.req.replace('{k}',k))+(m?`<br><span class="muted">${esc(t.reqPlus.replace('{m}',m))}</span>`:''):`<span class="muted">${esc(t.noReq)}</span>`}</td><td><div class="plan-rates">${r.map((x,j)=>`<span>${esc(t.line)} ${j+1}: ${planPct(x)}</span>`).join('')}</div></td></tr>`);
 const [mt1,mt2]=t.b3Cards;
 return `<h1>${esc(t.title)}</h1><p class="lead">${esc(t.sub)}</p>
 <section class="plan-hero">${planPhoto('team',caption)}
  <div class="card plan-hero-card"><span class="chip green">${esc(kick)}</span><h2>${esc(t.heroTitle)}</h2><p class="muted">${esc(t.heroText)}</p>
  <div class="plan-facts">${t.facts.map(([b,l])=>`<div class="plan-fact"><b>${esc(b)}</b><span>${esc(l)}</span></div>`).join('')}</div></div></section>

 <section class="plan-section">${planHead(kick,t.basicsTitle,t.basicsSub)}
  <div class="plan-cards c2">${planCard('target','PV',t.pvTitle,t.pvText)}${planCard('wallet','CV',t.cvTitle,t.cvText)}</div>${planBanner(t.basicsNote)}</section>

 <section class="plan-section">${planHead(kick,t.s1Title,t.s1Sub)}
  <div class="card">${planTable(t.s1Cols,s1,'plan-discounts')}<div class="note" style="margin-top:14px">${esc(t.s1Note)}</div></div></section>

 <section class="plan-section">${planHead(kick,t.s2Title,t.s2Sub)}
  <div class="plan-cards c3">${planCard('wallet',planPct(90),t.bal[0][0],t.bal[0][1])}${planCard('bag',planPct(10),t.bal[1][0],t.bal[1][1])}${planCard('calendar',planMoney(500),t.bal[2][0],t.bal[2][1])}</div>
  <div class="plan-media">${planPhoto('bags',caption)}<div class="plan-stack">${planMini('wallet',t.s2Ex1Title,'',t.s2Ex1Text)}${planMini('bag',t.s2Ex2Title,'',t.s2Ex2Text)}</div></div>
  <div class="card" style="margin-top:16px"><h3 class="plan-sub">${esc(t.s2TableTitle)}</h3><p class="small muted" style="margin-top:0">${esc(t.s2TableSub)}</p>${planTable(t.s2Cols,s2)}</div>${planBanner(t.s2Note)}</section>

 <section class="plan-section">${planHead(kick,t.indexTitle,t.indexSub)}
  <nav class="plan-index" aria-label="${esc(t.indexTitle)}">${t.names.map((nm,i)=>`<button type="button" onclick="planGo(${i+1})"><span>${String(i+1).padStart(2,'0')}</span>${esc(nm)}</button>`).join('')}</nav></section>

 <section class="plan-section">${planHead(kick,n(1),t.b1Sub,'plan-b1')}
  <div class="plan-cards c3">${t.b1Steps.map((x,i)=>planCard(['bag','globe','wallet'][i],x[0],x[1],x[2])).join('')}</div>${planBanner(t.b1Note)}</section>

 <section class="plan-section">${planHead(kick,n(2),t.b2Sub,'plan-b2')}
  <div class="plan-cards c3">${t.b2Steps.map((x,i)=>planCard(['link','bag','wallet'][i],x[0],x[1],x[2])).join('')}</div>
  <h3 class="plan-sub">${esc(t.upTitle)}</h3><p class="small muted plan-subline">${esc(t.upSub)}</p>
  <div class="plan-media">${planPhoto('meeting',caption)}<div class="plan-stack">${planMini('wallet',t.upCards[0][0],t.upCards[0][1],t.upCards[0][2])}${planMini('bag',t.upCards[1][0],t.upCards[1][1],t.upCards[1][2])}</div></div>
  <div class="plan-cards c2" style="margin-top:16px">${planCard('calendar',t.upCols[0],'',t.upBefore)}${planCard('clock',t.upCols[1],'',t.upAfter)}</div>${planBanner(t.upNote)}</section>

 <section class="plan-section">${planHead(kick,n(3),t.b3Sub,'plan-b3')}<p class="plan-example">${esc(t.b3Ex)}</p>
  <div class="plan-media plan-media-even"><div class="plan-bars" role="img" aria-label="${esc(t.b3Ex)}"><div class="plan-bars-cols">
   <div class="plan-bar"><b>${esc(t.left)}</b><strong>${planCV(12000)}</strong><div class="plan-bar-col"><span class="plan-bar-label">${esc(t.carry)}</span><span class="plan-bar-carry">${planCV(2000)}</span><span class="plan-bar-main top-flat"></span></div></div>
   <div class="plan-bar"><b>${esc(t.right)}</b><strong>${planCV(10000)}</strong><div class="plan-bar-col"><span class="plan-bar-main"></span></div></div>
  </div><div class="plan-matched">${esc(t.matched.replace('{v}',planCV(10000)))}</div></div>
  <div class="plan-stack">${planMini('team',t.left+' + '+t.right,'CV',t.b3Sub)}${planMini('check',mt1[0],planCV(10000),mt1[1])}${planMini('wallet',mt2[0],'',mt2[1])}</div></div>
  <div class="plan-cards c3" style="margin-top:16px">${planCard('wallet',planMoney(20000),t.capTitle,t.capText)}${planCard('team','CV',t.carryTitle,t.carryText)}${planCard('award','',t.duplTitle,t.duplText)}</div>${planBanner(t.b3Note)}</section>

 <section class="plan-section">${planHead(kick,n(4),t.b4Sub,'plan-b4')}
  <div class="plan-cards c2">${planCard('ticket','5% CV'.replace('5%',planPct(5)),t.coupons[0][0],t.coupons[0][1])}${planCard('bag','5% CV'.replace('5%',planPct(5)),t.coupons[1][0],t.coupons[1][1])}</div>${planBanner(t.couponValid)}
  <h3 class="plan-sub">${esc(t.orderTitle)}</h3><p class="small muted plan-subline">${esc(t.orderSub)}</p>
  <div class="plan-cards c3">${t.order.map((x,i)=>planCard(['bag','ticket','wallet'][i],x[0],x[1],x[2])).join('')}</div>${planBanner(t.orderNote)}</section>

 <section class="plan-section">${planHead(kick,n(5),t.b5Sub,'plan-b5')}
  <div class="plan-media">${planPhoto('handshake',caption)}<div class="plan-stack">${t.trip.map((x,i)=>planMini(['globe','target','ticket'][i],x[0],'',x[1])).join('')}</div></div>${planBanner(t.b5Note)}</section>

 <section class="plan-section">${planHead(kick,n(6),t.b6Sub,'plan-b6')}
  <div class="plan-cards c3">${t.share.map((x,i)=>planCard(['globe','team','wallet'][i],x[0],x[1],x[2])).join('')}</div>${planBanner(t.b6Note)}</section>

 <section class="plan-section">${planHead(kick,n(7),t.b7Sub,'plan-b7')}
  <h3 class="plan-sub">${esc(t.firstTitle)}</h3>
  <div class="plan-cards c4">${[10000,15000,25000].map((v,i)=>planCard('calendar',planCV(v),t.month+' '+(i+1),t.weaker)).join('')}${planCard('wallet',planMoney(200),t.minTitle,t.minText)}</div>
  <div class="two" style="margin-top:16px"><div class="card"><h3 class="plan-sub" style="margin-top:0">${esc(t.fromTitle)}</h3>${planTable(t.b7Cols,allowance)}</div>
  <div class="plan-stack"><h3 class="plan-sub" style="margin:0">${esc(t.pauseTitle)}</h3>${t.pauseCards.map((x,i)=>planMini(i?'calendar':'clock',x[1],x[0],x[2])).join('')}</div></div>${planBanner(t.b7Note)}</section>

 <section class="plan-section">${planHead(kick,n(8),t.b8Sub,'plan-b8')}
  <div class="card">${planTable(t.b8Cols,career,'plan-career')}</div>
  <h3 class="plan-sub">${esc(t.doubleTitle)}</h3><p class="small muted plan-subline">${esc(t.doubleSub)}</p>
  <div class="plan-cards c3">${t.double.map((x,i)=>planCard(i<2?'team':'award',x[0],x[1],x[2])).join('')}</div>${planBanner(t.b8Note)}</section>

 <section class="plan-section">${planHead(kick,n(9),t.b9Sub,'plan-b9')}
  <div class="plan-cards c3">${t.lines.map((x,i)=>planCard('team','0'+(i+1),x[0],x[1])).join('')}</div><div class="note" style="margin-top:14px">${esc(t.linesNote)}</div>
  <div class="plan-cards c2" style="margin-top:16px">${planCard('calendar','00:00',t.weekTitle,t.weekText)}${planCard('clock','23:59',t.names[8],t.b9Sub)}</div>
  <div class="card" style="margin-top:16px">${planTable(t.b9Cols,lv,'plan-matching')}</div>
  <h3 class="plan-sub">${esc(t.exTitle)}</h3><p class="small muted plan-subline">${esc(t.exSub)}</p>
  <div class="plan-cards c4">${t.ex.map((x,i)=>planCard(i<3?'team':'wallet',x[0],x[1],x[2])).join('')}</div>${planBanner(t.exNote)}</section>

 <section class="plan-section">${planHead(kick,t.sumTitle,t.sumSub)}
  <div class="plan-media">${planPhoto('planning',caption)}<div class="plan-stack">${t.sum.map((x,i)=>planMini(['calendar','team','award','bag','wallet'][i],x[0],'',x[1])).join('')}</div></div>
  <div class="note warning section">${esc(t.disclaimer)}</div></section>`;
}

// ---- Contacts: rate the whole list, total points, four equal groups ----
const CONTACT_TX = {
 "ru": {
  "lead": "Сначала составьте список (до 100 контактов), затем нажмите «Оценить список контактов». Контакты будут показываться по одному — ответьте на четыре вопроса о каждом.",
  "evalList": "Оценить список контактов",
  "statModel": "Как считается приоритет",
  "statModelVal": "Оценка по 4 вопросам",
  "note": "После оценки контакты сортируются по результатам оценки и делятся на четыре равные группы. При 100 контактах — по 25 человек: места 1–25, 26–50, 51–75 и 76–100. Неоценённые контакты стоят в конце без цвета.",
  "g": [
   "Зелёный — 1-я четверть",
   "Бирюзовый — 2-я четверть",
   "Жёлтый — 3-я четверть",
   "Красный — 4-я четверть"
  ],
  "wizTitle": "Оценка списка контактов",
  "contactOf": "Контакт {i} из {n}",
  "answered": "Отвечено: {a} из 4",
  "prev": "← Предыдущий",
  "next": "Следующий контакт →",
  "finish": "Оценить",
  "hint": "Ответьте на все четыре вопроса, чтобы перейти к следующему контакту.",
  "done": "Список оценён: {n} контактов распределены по группам",
  "empty": "Сначала добавьте контакты в список",
  "pts": "баллов"
 },
 "az": {
  "lead": "Əvvəlcə siyahı tərtib edin (100 kontakta qədər), sonra «Kontakt siyahısını qiymətləndir» düyməsini basın. Kontaktlar bir-bir göstəriləcək — hər biri haqqında dörd suala cavab verin.",
  "evalList": "Kontakt siyahısını qiymətləndir",
  "statModel": "Prioritet necə hesablanır",
  "statModelVal": "4 sual üzrə qiymətləndirmə",
  "note": "Qiymətləndirmədən sonra kontaktlar qiymətləndirmənin nəticəsinə görə sıralanır və dörd bərabər qrupa bölünür. 100 kontakt olduqda hər qrupda 25 nəfər olur: 1–25, 26–50, 51–75 və 76–100-cü yerlər. Qiymətləndirilməmiş kontaktlar rəngsiz olaraq sonda qalır.",
  "g": [
   "Yaşıl — 1-ci rüb",
   "Firuzəyi — 2-ci rüb",
   "Sarı — 3-cü rüb",
   "Qırmızı — 4-cü rüb"
  ],
  "wizTitle": "Kontakt siyahısının qiymətləndirilməsi",
  "contactOf": "Kontakt {i} / {n}",
  "answered": "Cavablandırılıb: {a} / 4",
  "prev": "← Əvvəlki",
  "next": "Növbəti kontakt →",
  "finish": "Qiymətləndir",
  "hint": "Növbəti kontakta keçmək üçün dörd sualın hamısına cavab verin.",
  "done": "Siyahı qiymətləndirildi: {n} kontakt qruplara bölündü",
  "empty": "Əvvəlcə siyahıya kontakt əlavə edin",
  "pts": "bal"
 },
 "en": {
  "lead": "First build your list (up to 100 contacts), then click “Rate the contact list”. Contacts are shown one at a time: answer four questions about each person.",
  "evalList": "Rate the contact list",
  "statModel": "How priority is set",
  "statModelVal": "Rating on 4 questions",
  "note": "After rating, contacts are sorted by their rating results and split into four equal groups. With 100 contacts that is 25 people each: places 1–25, 26–50, 51–75 and 76–100. Unrated contacts stay at the end without a colour.",
  "g": [
   "Green — 1st quarter",
   "Turquoise — 2nd quarter",
   "Yellow — 3rd quarter",
   "Red — 4th quarter"
  ],
  "wizTitle": "Rating the contact list",
  "contactOf": "Contact {i} of {n}",
  "answered": "Answered: {a} of 4",
  "prev": "← Previous",
  "next": "Next contact →",
  "finish": "Rate",
  "hint": "Answer all four questions to move on to the next contact.",
  "done": "List rated: {n} contacts sorted into groups",
  "empty": "Add contacts to the list first",
  "pts": "points"
 },
 "tr": {
  "lead": "Önce listenizi oluşturun (en fazla 100 kişi), sonra «Kişi listesini değerlendir» düğmesine basın. Kişiler tek tek gösterilir: her biri hakkında dört soruyu cevaplayın.",
  "evalList": "Kişi listesini değerlendir",
  "statModel": "Öncelik nasıl belirlenir",
  "statModelVal": "4 soruya göre değerlendirme",
  "note": "Değerlendirmeden sonra kişiler değerlendirme sonucuna göre sıralanır ve dört eşit gruba ayrılır. 100 kişide her grupta 25 kişi olur: 1–25, 26–50, 51–75 ve 76–100. sıralar. Değerlendirilmemiş kişiler renksiz olarak sonda kalır.",
  "g": [
   "Yeşil — 1. çeyrek",
   "Turkuaz — 2. çeyrek",
   "Sarı — 3. çeyrek",
   "Kırmızı — 4. çeyrek"
  ],
  "wizTitle": "Kişi listesinin değerlendirilmesi",
  "contactOf": "Kişi {i} / {n}",
  "answered": "Cevaplanan: {a} / 4",
  "prev": "← Önceki",
  "next": "Sonraki kişi →",
  "finish": "Değerlendir",
  "hint": "Sonraki kişiye geçmek için dört sorunun hepsini cevaplayın.",
  "done": "Liste değerlendirildi: {n} kişi gruplara ayrıldı",
  "empty": "Önce listeye kişi ekleyin",
  "pts": "puan"
 }
};
function cl(k){const t=CONTACT_TX[state.lang]||CONTACT_TX.ru;return t[k]??CONTACT_TX.ru[k]}
function clf(k,vars){return String(cl(k)).replace(/\{(\w+)\}/g,(_,v)=>vars[v])}
function contactScore(c){return contactReady(c)?c.stars.reduce((a,v)=>a+contactPoints(v),0):0}
function startListEvaluation(){const ids=state.contacts.filter(currentOwner).map(c=>c.id);if(!ids.length)return toast(cl('empty'));window.__evalIds=ids;const first=ids.findIndex(id=>!contactReady(state.contacts.find(c=>c.id===id)));window.__evalIdx=first<0?0:first;renderListEvaluation()}
function evalContact(){return state.contacts.find(x=>x.id===(window.__evalIds||[])[window.__evalIdx||0])}
function renderListEvaluation(){
 const ids=window.__evalIds||[],i=window.__evalIdx||0,c=evalContact();if(!c){closeModal();return}
 const s=Array.isArray(c.stars)?c.stars:[0,0,0,0];
 const qs=contactQuestions.map((q,qi)=>`<fieldset class="ev-q ${s[qi]?'done':''}" data-q="${qi}"><legend><span class="ev-qn">${qi+1}</span><span>${esc(q.title)}</span></legend><div class="ev-opts">${q.opts.map((op,oi)=>`<button type="button" class="ev-opt ${s[qi]===oi+1?'on':''}" aria-pressed="${s[qi]===oi+1}" onclick="answerInList(${qi},${oi+1})"><span class="ev-pts" data-preserve>${oi+1}</span><span>${esc(op)}</span></button>`).join('')}</div></fieldset>`).join('');
 const body=`<div class="ev-top"><div class="ev-progress"><span style="width:${Math.round((i+1)/ids.length*100)}%"></span></div><div class="ev-meta"><span>${esc(clf('contactOf',{i:i+1,n:ids.length}))}</span><span id="evAnswered"></span></div><div class="ev-person"><b data-preserve>${esc(c.name)}</b>${c.phone?`<span data-preserve>${esc(c.phone)}</span>`:''}</div></div>${qs}<p class="small muted" id="evHint" style="margin-top:14px">${esc(cl('hint'))}</p>`;
 const foot=`<div class="row" style="width:100%"><button class="btn ghost" type="button" onclick="moveInList(-1)" ${i===0?'disabled':''}>${esc(cl('prev'))}</button><button class="btn" type="button" id="evNext" onclick="moveInList(1)">${esc(i===ids.length-1?cl('finish'):cl('next'))}</button></div>`;
 showModal(cl('wizTitle'),body,foot);updateEvalState();
}
function updateEvalState(){const c=evalContact();if(!c)return;const a=(c.stars||[]).filter(v=>v>=1).length;const el=document.getElementById('evAnswered');if(el)el.textContent=clf('answered',{a});const nx=document.getElementById('evNext');if(nx)nx.disabled=a<4;const h=document.getElementById('evHint');if(h)h.hidden=a===4}
function answerInList(qi,v){const c=evalContact();if(!c)return;c.stars=Array.isArray(c.stars)&&c.stars.length===4?c.stars:[0,0,0,0];c.stars[qi]=v;save();
 const fs=document.querySelector(`.ev-q[data-q="${qi}"]`);if(fs){fs.classList.add('done');fs.querySelectorAll('.ev-opt').forEach((b,oi)=>{b.classList.toggle('on',oi+1===v);b.setAttribute('aria-pressed',String(oi+1===v))})}
 const ov=document.getElementById('overlay'),keep=[...ov.childNodes],md=document.querySelector('.modal'),top=md?md.scrollTop:0;render();ov.replaceChildren(...keep);if(md)md.scrollTop=top;updateEvalState()}
function moveInList(d){const c=evalContact();if(d>0&&!contactReady(c))return toast(cl('hint'));const ids=window.__evalIds||[];let i=(window.__evalIdx||0)+d;if(i>=ids.length)return finishListEvaluation();window.__evalIdx=Math.max(0,i);renderListEvaluation()}
function finishListEvaluation(){closeModal();render();const n=state.contacts.filter(x=>currentOwner(x)&&contactReady(x)).length;toast(clf('done',{n}));document.getElementById('contacts')?.scrollIntoView({behavior:'smooth',block:'start'})}
