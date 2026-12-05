
// ---- Rewards plan (replaces the marketing plan page) ----
const PLAN_TX = {
 "ru": {
  "nav": "План вознаграждения",
  "title": "План вознаграждения",
  "sub": "Как начисляются скидки, бонусы и премии TTS International — по шагам, с примерами расчёта.",
  "kicker": "Академия успеха · Модуль 05",
  "heroTitle": "Два показателя и десять видов вознаграждения",
  "heroText": "Регистрация бесплатная. Каждый бонус считается по своей базе: PV определяет скидку, ставку бинара и карьеру, CV — сумму вознаграждений. Изучайте разделы по порядку, в конце — шесть преимуществ плана.",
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
    "10",
    "видов вознаграждения"
   ],
   [
    "11",
    "карьерных статусов"
   ]
  ],
  "basicsTitle": "PV и CV: два разных показателя",
  "basicsSub": "Каждый отвечает за свою часть расчёта",
  "pvTitle": "PV — квалификационные баллы",
  "pvText": "Личная покупка определяет скидку и ставку бинара. Командный объём определяет карьерный статус.",
  "cvTitle": "CV — комиссионный объём",
  "cvText": "База для расчёта вознаграждений за заказы и совпавшие объёмы веток.",
  "basicsNote": "В личном кабинете — каталог, готовые наборы и персональные ссылки. Показатели заказа видны до оплаты.",
  "s1Title": "Личная покупка: скидка и ставка бинара",
  "s1Sub": "Ступени для самостоятельно собранного заказа",
  "s1Cols": [
   "Личная покупка",
   "Скидка на продукцию",
   "Ставка бинарного бонуса"
  ],
  "from": "от {n} PV",
  "s1Note": "Скидка действует с первой покупки; для каждого заказа применяется самая высокая достигнутая ступень. Ставка 13% — пакет «Professional Business» от 1 000 PV. Достигнутая ставка бинара сохраняется без ежемесячного подтверждения.",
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
  "indexTitle": "Десять видов вознаграждения",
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
   "Бонус быстрого старта «5+5»",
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
  "capText": "Максимальная выплата — 20 000 $ за неделю. Ограничение действует только для бинарного бонуса, в остальных бонусах верхний предел дохода не установлен.",
  "carryTitle": "Неиспользованный объём сохраняется",
  "carryText": "Остаток CV ждёт совпадения в двух ветках и учитывается в следующих расчётах.",
  "duplTitle": "Две ветки и дупликация",
  "duplText": "Учитывается товарооборот по всей глубине структуры. Партнёры повторяют освоенные действия и передают опыт новым участникам — команда может расти в геометрической прогрессии.",
  "b3Note": "Дубликация, которую поддерживает Академия успеха, направлена прежде всего на развитие двух веток и рост бинарного бонуса. Остальные бонусы дополняют доход.",
  "b4Sub": "Два источника начисления купонов",
  "coupons": [
   [
    "Реферальный купон",
    "Один раз — с первой покупки лично приглашённого партнёра, в дополнение к денежному бонусу 18%"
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
    "80 $",
    "Партнёрская скидка",
    "100 $ − 20%"
   ],
   [
    "до 24 $",
    "Лимит оплаты купоном",
    "До 30% от 80 $"
   ],
   [
    "60 $",
    "К оплате с купоном 20 $",
    "80 $ − 20 $"
   ]
  ],
  "orderNote": "Экономия в примере — 40 $: 20 $ дала скидка, 20 $ — купон. Для одного заказа выбирают купон или Shopping Money.",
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
  "b5Note": "Обычно одна-две поездки в год. Команды уже побывали в Дубае и Шарм-эль-Шейхе, путешествовали по Турции и странам Европы, посетили греческие острова и ходили в круизы по Средиземному морю.",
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
  "b6Note": "Учитывается годовой объём, совпавший в двух ветках с 1 января по 31 декабря. За время работы компании партнёры получали по этому бонусу от 5 000 $ до 50 000 $.",
  "b7Sub": "«Ежемесячная зарплата лидера» — от 100 до 500 $ в месяц на поездки и встречи с командой в регионах",
  "b7Cols": [
   "Новый объём в каждой ветке",
   "Выплата в месяц"
  ],
  "andMore": "и выше",
  "pauseTitle": "Как сохранить или восстановить бонус",
  "pauseCards": [
   [
    "от 5 000 CV",
    "Сохранение",
    "После первой квалификации достаточно 5 000 CV в каждой ветке — заново проходить квалификацию не нужно"
   ],
   [
    "менее 5 000 CV",
    "Пауза",
    "Если хотя бы в одной ветке новый объём ниже 5 000 CV, начисление приостанавливается"
   ],
   [
    "3",
    "Восстановление",
    "Снова три месяца подряд от 10 000 CV в каждой ветке"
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
  "doubleSub": "Два лично приглашённых партнёра со статусом World Star — по одному в каждой ветке",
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
    "Квартирный бонус",
    "Карьерная премия, выплачивается один раз"
   ]
  ],
  "b8Note": "Все накопленные PV сохраняются: после Star (1 000 PV) до Bronze Star (3 000 PV) остаётся набрать 2 000 PV. Каждая премия выплачивается один раз и дополняет другие бонусы.",
  "b9Sub": "«Чек от чека»: процент от бинарных вознаграждений партнёров вашей команды",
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
  "exNote": "Расчёт при выполненных условиях уровня; пример не является прогнозом дохода. По мере выполнения более высоких уровней открываются следующие линии в глубину.",
  "sumTitle": "Шесть преимуществ нашего маркетинга",
  "sumSub": "Повторение главного",
  "sum": [
   [
    "Нет обязательной активности",
    "Доход от команды не зависит от ежемесячной закупки"
   ],
   [
    "Баллы не сгорают",
    "Несовпавший объём ждёт схлопывания в двух ветках"
   ],
   [
    "Накопительная карьера",
    "Без дедлайнов и подтверждений: статус, закрытый один раз, остаётся с вами"
   ],
   [
    "Международный маркетплейс",
    "25% CV от заказов даже без команды, независимо от статуса и стартовой позиции"
   ],
   [
    "Матчинг «чек от чека»",
    "10% после первого схлопывания бинара, с первой линии до 50%, по пяти линиям — 105%"
   ],
   [
    "Карьера по объёму двух веток",
    "Для роста карьеры достаточно накопить объём продаж в двух ветках — растить новые карьеры не требуется"
   ]
  ],
  "disclaimer": "Описание составлено по учебному модулю. Суммы в примерах иллюстрируют расчёт и не являются обещанием дохода. Проверяйте действующие правила компании.",
  "photo": "Иллюстрация к разделу",
  "sets": [
   "Готовые наборы",
   "Фиксированный состав. Скидка зависит от набора: 45%, 50%, 55% или 60%. Состав и скидка видны в кабинете до оплаты."
  ],
  "rate": [
   "Курс валюты",
   "Бонус рассчитан в долларах. Для пересчёта берут внутренний курс компании для международной валюты вашего рынка, затем курс местной валюты. Действующий курс указан в личном кабинете."
  ],
  "b7Intro": [
   [
    "CV",
    "Новый объём месяца",
    "Левая и правая ветки считаются отдельно. Остатки прошлых месяцев идут в бинар, сюда их не прибавляют."
   ],
   [
    "3",
    "Первая выплата",
    "Три месяца подряд от 10 000 CV в каждой ветке — первую выплату начисляют за третий месяц."
   ],
   [
    "3",
    "Уровень выплаты",
    "Берут самый высокий порог, который обе ветки удерживали три месяца подряд. Каждый месяц период сдвигается вперёд."
   ]
  ],
  "levelsTitle": "Уровни выплат",
  "keepLabel": "5 000–9 999 CV в одной ветке, в другой — от 5 000 CV",
  "sixTitle": "Пример за шесть месяцев",
  "sixSub": "Новый объём в каждой ветке и выплата за месяц",
  "sixCols": [
   "Месяц",
   "Левая ветка",
   "Правая ветка",
   "Выплата"
  ],
  "sixNote": "Месяцы 1–2 — стартовая квалификация, бонус не начисляется. Обе ветки держали по 15 000 CV со второго по четвёртый месяц, а 300 $ в примере указаны за шестой месяц: правило, по которому определяется месяц перехода на повышенную выплату, ещё уточняется.",
  "autoB": "Авто-бонус",
  "flatB": "Квартирный бонус",
  "ffSub": "До 500 $ дополнительно к обычным реферальным и бинарным выплатам",
  "ffCards": [
   [
    "1 000 PV",
    "Ваш старт",
    "Первая покупка сразу после регистрации — пакет «Professional Business» от 1 000 PV. Если начать со 100 PV и потом сделать апгрейд, этот бонус не откроется."
   ],
   [
    "1 000 PV",
    "Старт партнёров",
    "Засчитываются лично приглашённые партнёры, которые сами начали с «Professional Business» от 1 000 PV при первой покупке."
   ],
   [
    "50 $",
    "За каждого партнёра",
    "Премия начисляется пятёрками: по 50 $ за каждого из пяти партнёров."
   ]
  ],
  "ffGroups": [
   [
    "250 $",
    "Первая пятёрка",
    "Начисляется, когда условие выполнит пятый партнёр"
   ],
   [
    "250 $",
    "Вторая пятёрка",
    "Начисляется, когда условие выполнит десятый партнёр"
   ],
   [
    "500 $",
    "Итого",
    "Дополнительная премия за десять партнёров"
   ]
  ],
  "ffNote": "Реферальный и бинарный бонусы по покупкам этих партнёров начисляются по обычным правилам плана.",
  "mDiffTitle": "Чем отличается этот бонус",
  "mDiff": [
   [
    "99%",
    "На рынке",
    "У 99% компаний матчинга нет. Где он есть, максимум — 10–15%, и только на самых высоких карьерных статусах."
   ],
   [
    "10–50%",
    "У нас",
    "Не привязан к карьерному статусу: 10% — уже при 300 CV в каждой ветке за неделю, с первой линии — до 50%."
   ],
   [
    "∞",
    "Без недельного лимита",
    "У бинара предел 20 000 $ в неделю, у матчинг-бонуса лимита нет."
   ]
  ],
  "mFirstTitle": "Расчёт с первой линии",
  "mFirstSub": "Пример: в первой линии 20 партнёров, за неделю они заработали по бинару 20 000 $",
  "mFirst": [
   [
    "20 000 $",
    "Бинар первой линии",
    "50 $ + 300 $ + 400 $ + 500 $ + … + 5 000 $"
   ],
   [
    "2 000 $",
    "При ставке 10%",
    "20 000 $ × 10%"
   ],
   [
    "10 000 $",
    "При ставке 50%",
    "20 000 $ × 50%"
   ]
  ],
  "mNote": "В компании есть партнёры, которые получали только по матчинг-бонусу 20 000, 30 000, 50 000 $ и больше за неделю."
 },
 "az": {
  "nav": "Mükafatlandırma planı",
  "title": "Mükafatlandırma planı",
  "sub": "TTS International-da endirimlər, bonuslar və mükafatlar necə hesablanır — addım-addım, hesablama nümunələri ilə.",
  "kicker": "Uğur Akademiyası · Modul 05",
  "heroTitle": "İki göstərici və on mükafat növü",
  "heroText": "Qeydiyyat pulsuzdur. Hər bonus öz bazası ilə hesablanır: PV endirimi, binar dərəcəsini və karyeranı, CV isə mükafatların məbləğini müəyyən edir. Bölmələri ardıcıl öyrənin, sonda planın altı üstünlüyü var.",
  "facts": [
   [
    "40%-ə qədər",
    "məhsula endirim"
   ],
   [
    "13%-ə qədər",
    "binar bonusunun dərəcəsi"
   ],
   [
    "10",
    "mükafat növü"
   ],
   [
    "11",
    "karyera statusu"
   ]
  ],
  "basicsTitle": "PV və CV: iki fərqli göstərici",
  "basicsSub": "Hər biri hesablamanın öz hissəsinə cavabdehdir",
  "pvTitle": "PV — kvalifikasiya balları",
  "pvText": "Şəxsi alış endirimi və binar faizini müəyyən edir. Komanda həcmi karyera statusunu müəyyən edir.",
  "cvTitle": "CV — komissiya həcmi",
  "cvText": "Sifarişlərə və budaqların üst-üstə düşən həcminə görə mükafatların hesablanma bazası.",
  "basicsNote": "Şəxsi kabinetdə kataloq, hazır dəstlər və şəxsi keçidlər var. Sifarişin göstəriciləri ödənişdən əvvəl görünür.",
  "s1Title": "Şəxsi alış: endirim və binar faizi",
  "s1Sub": "Müstəqil yığılmış sifariş üçün pillələr",
  "s1Cols": [
   "Şəxsi alış",
   "Məhsullara endirim",
   "Binar bonusun faizi"
  ],
  "from": "{n} PV-dən",
  "s1Note": "Endirim ilk alışdan qüvvədədir; hər sifarişə əldə edilmiş ən yüksək pillə tətbiq olunur. 13% dərəcə 1 000 PV-dən başlayan «Professional Business» paketinə uyğundur. Əldə edilmiş binar dərəcəsi aylıq təsdiq tələb etmədən qalır.",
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
  "indexTitle": "On mükafat növü",
  "indexSub": "Şərtlərinə keçmək üçün mükafat növünə klikləyin",
  "names": [
   "Marketpleys bonusu",
   "Referal bonusu",
   "Binar bonusu",
   "Kuponlar",
   "Komanda ilə səyahət",
   "Dünya dövriyyəsindən pay",
   "Ezamiyyət bonusu",
   "Karyera və birdəfəlik mükafatlar",
   "Sürətli start bonusu «5+5»",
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
  "capText": "Maksimal ödəniş həftədə 20 000 $-dır. Bu məhdudiyyət yalnız binar bonusuna aiddir, digər bonuslarda gəlirin yuxarı həddi yoxdur.",
  "carryTitle": "İstifadə olunmamış həcm saxlanılır",
  "carryText": "CV qalığı iki budaqda üst-üstə düşməni gözləyir və növbəti hesablamalarda nəzərə alınır.",
  "duplTitle": "İki budaq və duplikasiya",
  "duplText": "Strukturun bütün dərinliyi üzrə dövriyyə nəzərə alınır. Partnyorlar öyrəndikləri addımları təkrarlayır və təcrübəni yeni iştirakçılara ötürür, komanda həndəsi silsilə ilə böyüyə bilər.",
  "b3Note": "Uğur Akademiyasının dəstəklədiyi dublikasiya ilk növbədə iki qolun inkişafına və binar bonusunun artmasına yönəlib. Digər bonuslar gəliri tamamlayır.",
  "b4Sub": "Kupon hesablanmasının iki mənbəyi",
  "coupons": [
   [
    "Referal kuponu",
    "Bir dəfə — şəxsən dəvət etdiyiniz partnyorun ilk alışından, 18% pul bonusuna əlavə olaraq"
   ],
   [
    "Şəxsi alış kuponu",
    "Hər öz sifarişinizdə"
   ]
  ],
  "couponValid": "Kupon aktivləşdirildiyi andan 30 gün qüvvədədir.",
  "orderTitle": "Əvvəl endirim, sonra kupon",
  "orderSub": "Dəyəri 100 $ olan məhsulun alışı nümunəsi",
  "order": [
   [
    "80 $",
    "Partnyor endirimi",
    "100 $ − 20%"
   ],
   [
    "24 $-dək",
    "Kuponla ödəniş limiti",
    "80 $-in 30%-nədək"
   ],
   [
    "60 $",
    "20 $-lıq kuponla ödəniləcək",
    "80 $ − 20 $"
   ]
  ],
  "orderNote": "Nümunədə qənaət 40 $-dır: 20 $ endirimdən, 20 $ kupondan. Bir sifariş üçün ya kupon, ya da Shopping Money seçilir.",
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
  "b5Note": "Adətən ildə bir-iki səfər olur. Komandalar artıq Dubayda və Şarm-əş-Şeyxdə olub, Türkiyəni və Avropa ölkələrini gəzib, Yunan adalarına baş çəkib və Aralıq dənizində kruizlərdə iştirak edib.",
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
  "b6Note": "1 yanvardan 31 dekabradək iki qolda üst-üstə düşən illik həcm nəzərə alınır. Şirkətin fəaliyyəti ərzində partnyorlar bu bonusdan 5 000 $-dan 50 000 $-a qədər alıblar.",
  "b7Sub": "«Liderin aylıq maaşı» — regionlarda komanda ilə səfərlər və görüşlər üçün ayda 100–500 $",
  "b7Cols": [
   "Hər qolda yeni həcm",
   "Aylıq ödəniş"
  ],
  "andMore": "və yuxarı",
  "pauseTitle": "Bonusu necə saxlamaq və ya bərpa etmək olar",
  "pauseCards": [
   [
    "5 000 CV-dən",
    "Saxlanma",
    "İlk kvalifikasiyadan sonra hər qolda 5 000 CV kifayətdir — yenidən kvalifikasiya keçmək lazım deyil"
   ],
   [
    "5 000 CV-dən az",
    "Fasilə",
    "Ən azı bir qolda yeni həcm 5 000 CV-dən aşağı düşərsə, hesablama dayanır"
   ],
   [
    "3",
    "Bərpa",
    "Yenidən ardıcıl üç ay hər qolda ən azı 10 000 CV"
   ]
  ],
  "b7Note": "Yalnız hər ayın yeni həcmi nəzərə alınır.",
  "b8Sub": "Kiçik budaq üzrə toplanmış PV; müddət məhdudiyyəti yoxdur",
  "b8Cols": [
   "Karyera statusu",
   "Kiçik budağın PV-si",
   "Birdəfəlik mükafat"
  ],
  "doubleTitle": "Double World Star",
  "doubleSub": "World Star statuslu iki şəxsən dəvət olunmuş partnyor — hər qolda bir",
  "double": [
   [
    "1",
    "Sol qol",
    "Şəxsən dəvət olunmuş World Star partnyoru"
   ],
   [
    "1",
    "Sağ qol",
    "Şəxsən dəvət olunmuş World Star partnyoru"
   ],
   [
    "50 000 $",
    "Mənzil bonusu",
    "Karyera mükafatı, bir dəfə ödənilir"
   ]
  ],
  "b8Note": "Bütün yığılmış PV saxlanılır: Star-dan (1 000 PV) sonra Bronze Star üçün (3 000 PV) daha 2 000 PV toplamaq qalır. Hər mükafat bir dəfə ödənilir və digər bonuslara əlavə olunur.",
  "b9Sub": "«Çekdən çek»: komandanızdakı partnyorların binar mükafatlarından faiz",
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
  "exNote": "Səviyyənin şərtləri yerinə yetirildikdə hesablama; nümunə gəlir proqnozu deyil. Daha yüksək səviyyələr yerinə yetirildikcə dərinlikdə növbəti xətlər açılır.",
  "sumTitle": "Marketinqimizin altı üstünlüyü",
  "sumSub": "Əsas məqamların təkrarı",
  "sum": [
   [
    "Məcburi aktivlik yoxdur",
    "Komandadan gəlir aylıq alışdan asılı deyil"
   ],
   [
    "Xallar yanmır",
    "Üst-üstə düşməyən həcm iki qolda birləşənə qədər gözləyir"
   ],
   [
    "Yığım karyerası",
    "Son tarix və təsdiq yoxdur: bir dəfə qazanılan status sizdə qalır"
   ],
   [
    "Beynəlxalq marketpleys",
    "Komanda olmadan da, status və start mövqeyindən asılı olmayaraq sifarişlərdən 25% CV"
   ],
   [
    "Matçinq «çekdən çek»",
    "Binarın ilk birləşməsindən sonra 10%, birinci xətdən 50%-ə qədər, beş xətt üzrə cəmi 105%"
   ],
   [
    "İki qolun həcmi ilə karyera",
    "Karyera artımı üçün iki qolda satış həcmi toplamaq kifayətdir — yeni karyeralar yetişdirmək tələb olunmur"
   ]
  ],
  "disclaimer": "Təsvir tədris moduluna əsasən hazırlanıb. Nümunələrdəki məbləğlər hesablamanı izah edir və gəlir vədi deyil. Şirkətin qüvvədə olan qaydalarını yoxlayın.",
  "photo": "Bölməyə illüstrasiya",
  "sets": [
   "Hazır dəstlər",
   "Tərkibi sabitdir. Endirim dəstdən asılıdır: 45%, 50%, 55% və ya 60%. Tərkib və endirim ödənişdən əvvəl kabinetdə görünür."
  ],
  "rate": [
   "Valyuta məzənnəsi",
   "Bonus dollarla hesablanır. Çevirmə üçün əvvəlcə şirkətin sizin bazar üçün beynəlxalq valyutaya daxili məzənnəsi, sonra yerli valyuta məzənnəsi tətbiq olunur. Cari məzənnə şəxsi kabinetdə göstərilir."
  ],
  "b7Intro": [
   [
    "CV",
    "Ayın yeni həcmi",
    "Sol və sağ qol ayrıca hesablanır. Keçmiş aylardan qalan xallar binara gedir, buraya əlavə olunmur."
   ],
   [
    "3",
    "İlk ödəniş",
    "Ardıcıl üç ay hər qolda ən azı 10 000 CV — ilk ödəniş üçüncü ay üçün hesablanır."
   ],
   [
    "3",
    "Ödəniş səviyyəsi",
    "Hər iki qolun ardıcıl üç ay saxladığı ən yüksək hədd götürülür. Hər ay dövr bir ay irəli sürüşür."
   ]
  ],
  "levelsTitle": "Ödəniş səviyyələri",
  "keepLabel": "Bir qolda 5 000–9 999 CV, digərində ən azı 5 000 CV",
  "sixTitle": "Altı aylıq nümunə",
  "sixSub": "Hər qolda yeni həcm və ay üzrə ödəniş",
  "sixCols": [
   "Ay",
   "Sol qol",
   "Sağ qol",
   "Ödəniş"
  ],
  "sixNote": "1–2-ci aylar start kvalifikasiyasıdır, bonus hesablanmır. Hər iki qol ikinci aydan dördüncü aya qədər 15 000 CV saxlayıb, nümunədə isə 300 $ altıncı ay üçün göstərilib: artırılmış ödənişə keçid ayını müəyyən edən qayda hələ dəqiqləşdirilir.",
  "autoB": "Avto-bonus",
  "flatB": "Mənzil bonusu",
  "ffSub": "Adi referal və binar ödənişlərinə əlavə olaraq 500 $-a qədər",
  "ffCards": [
   [
    "1 000 PV",
    "Sizin startınız",
    "Qeydiyyatdan dərhal sonra ilk alış — 1 000 PV-dən «Professional Business» paketi. 100 PV ilə başlayıb sonra apqreyd etsəniz, bu bonus açılmır."
   ],
   [
    "1 000 PV",
    "Partnyorların startı",
    "Yalnız ilk alışda özü 1 000 PV-dən «Professional Business» ilə başlayan, şəxsən dəvət etdiyiniz partnyorlar sayılır."
   ],
   [
    "50 $",
    "Hər partnyor üçün",
    "Mükafat beşliklərlə hesablanır: beş partnyorun hər biri üçün 50 $."
   ]
  ],
  "ffGroups": [
   [
    "250 $",
    "Birinci beşlik",
    "Beşinci partnyor şərti yerinə yetirəndə hesablanır"
   ],
   [
    "250 $",
    "İkinci beşlik",
    "Onuncu partnyor şərti yerinə yetirəndə hesablanır"
   ],
   [
    "500 $",
    "Cəmi",
    "On partnyor üçün əlavə mükafat"
   ]
  ],
  "ffNote": "Bu partnyorların alışları üzrə referal və binar bonusları planın adi qaydaları ilə hesablanır.",
  "mDiffTitle": "Bu bonusun fərqi nədir",
  "mDiff": [
   [
    "99%",
    "Bazarda",
    "Şirkətlərin 99%-də matçinq yoxdur. Olan yerdə maksimum 10–15%-dir və yalnız ən yüksək karyera statuslarında."
   ],
   [
    "10–50%",
    "Bizdə",
    "Karyera statusuna bağlı deyil: həftədə hər qolda 300 CV ilə artıq 10%, birinci xətdən 50%-ə qədər."
   ],
   [
    "∞",
    "Həftəlik limit yoxdur",
    "Binarın həftəlik həddi 20 000 $-dır, matçinq bonusunun limiti yoxdur."
   ]
  ],
  "mFirstTitle": "Birinci xətdən hesablama",
  "mFirstSub": "Nümunə: birinci xəttinizdə 20 partnyor həftədə binardan 20 000 $ qazanıb",
  "mFirst": [
   [
    "20 000 $",
    "Birinci xəttin binarı",
    "50 $ + 300 $ + 400 $ + 500 $ + … + 5 000 $"
   ],
   [
    "2 000 $",
    "10% dərəcədə",
    "20 000 $ × 10%"
   ],
   [
    "10 000 $",
    "50% dərəcədə",
    "20 000 $ × 50%"
   ]
  ],
  "mNote": "Şirkətdə yalnız matçinq bonusundan həftədə 20 000, 30 000, 50 000 $ və daha çox alan partnyorlar var."
 },
 "en": {
  "nav": "Compensation plan",
  "title": "Compensation plan",
  "sub": "How TTS International discounts, bonuses and awards are calculated, step by step and with worked examples.",
  "kicker": "Success Academy · Module 05",
  "heroTitle": "Two measures and ten types of rewards",
  "heroText": "Registration is free. Each bonus has its own base: PV sets your discount, binary rate and career, CV sets the amount of rewards. Study the sections in order; the six advantages of the plan are at the end.",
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
    "10",
    "types of rewards"
   ],
   [
    "11",
    "career ranks"
   ]
  ],
  "basicsTitle": "PV and CV: two different metrics",
  "basicsSub": "Each one covers its own part of the calculation",
  "pvTitle": "PV — qualifying points",
  "pvText": "Your personal purchase sets your discount and binary rate. Team volume sets your career rank.",
  "cvTitle": "CV — commissionable volume",
  "cvText": "The base for rewards on orders and on the matched volume of your branches.",
  "basicsNote": "Your cabinet has the catalogue, ready-made sets and personal links. Order figures are shown before payment.",
  "s1Title": "Personal purchase: discount and binary rate",
  "s1Sub": "Tiers for an order you put together yourself",
  "s1Cols": [
   "Personal purchase",
   "Product discount",
   "Binary bonus rate"
  ],
  "from": "from {n} PV",
  "s1Note": "The discount applies from the first purchase; each order gets the highest step reached. The 13% rate comes with the «Professional Business» pack from 1,000 PV. The binary rate you reach stays without monthly confirmation.",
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
  "indexTitle": "Ten types of rewards",
  "indexSub": "Click a reward type to jump to its terms",
  "names": [
   "Marketplace bonus",
   "Referral bonus",
   "Binary bonus",
   "Coupons",
   "Travel with the team",
   "Share of global turnover",
   "Business travel bonus",
   "Career and one-time awards",
   "Fast Start bonus «5+5»",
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
  "capText": "The maximum payout is $20,000 per week. The limit applies only to the binary bonus; the other bonuses have no income cap.",
  "carryTitle": "Unused volume is kept",
  "carryText": "The remaining CV waits to be matched in both branches and counts in later calculations.",
  "duplTitle": "Two branches and duplication",
  "duplText": "Turnover counts across the full depth of your structure. Partners repeat the steps they have learned and pass the experience to newcomers, so the team can grow exponentially.",
  "b3Note": "The duplication supported by the Academy of Success is aimed first of all at building two branches and growing the binary bonus. The other bonuses add to the income.",
  "b4Sub": "Two sources of coupons",
  "coupons": [
   [
    "Referral coupon",
    "Once, from the first purchase of a partner you personally invited, in addition to the 18% cash bonus"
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
    "$80",
    "Partner discount",
    "$100 − 20%"
   ],
   [
    "up to $24",
    "Coupon payment limit",
    "Up to 30% of $80"
   ],
   [
    "$60",
    "To pay with a $20 coupon",
    "$80 − $20"
   ]
  ],
  "orderNote": "Savings in the example: $40, $20 from the discount and $20 from the coupon. For one order you choose either the coupon or Shopping Money.",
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
  "b5Note": "Usually one or two trips a year. Teams have already been to Dubai and Sharm El Sheikh, travelled across Turkey and Europe, visited the Greek islands and cruised the Mediterranean.",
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
  "b6Note": "The annual volume matched in two branches from 1 January to 31 December counts. Since the company started, partners have received from $5,000 to $50,000 from this bonus.",
  "b7Sub": "«The leader's monthly salary»: $100 to $500 a month for trips and team meetings in the regions",
  "b7Cols": [
   "New volume in each branch",
   "Monthly payout"
  ],
  "andMore": "and more",
  "pauseTitle": "How to keep or restore the bonus",
  "pauseCards": [
   [
    "from 5,000 CV",
    "Keeping",
    "After the first qualification 5,000 CV in each branch is enough; no need to qualify again"
   ],
   [
    "below 5,000 CV",
    "Pause",
    "If the new volume of even one branch falls below 5,000 CV, the bonus stops"
   ],
   [
    "3",
    "Restoring",
    "Again three months in a row with at least 10,000 CV in each branch"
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
  "doubleSub": "Two partners you personally invited with the World Star rank, one in each branch",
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
    "Apartment bonus",
    "Career award, paid once"
   ]
  ],
  "b8Note": "All accumulated PV are kept: after Star (1,000 PV) you need 2,000 PV more for Bronze Star (3,000 PV). Each award is paid once and adds to the other bonuses.",
  "b9Sub": "«A check from a check»: a percentage of the binary rewards of your team's partners",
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
  "exNote": "Calculated with the level conditions met; the example is not an income forecast. As you meet higher levels, deeper lines open.",
  "sumTitle": "Six advantages of our plan",
  "sumSub": "The key points again",
  "sum": [
   [
    "No required activity",
    "Income from your team does not depend on a monthly purchase"
   ],
   [
    "Points never expire",
    "Unmatched volume waits until it matches in two branches"
   ],
   [
    "Cumulative career",
    "No deadlines or confirmations: a rank reached once stays with you"
   ],
   [
    "International marketplace",
    "25% CV from orders even without a team, whatever your rank and starting position"
   ],
   [
    "Matching «check from a check»",
    "10% after the first binary match, up to 50% from the first line, 105% across five lines"
   ],
   [
    "Career by volume in two branches",
    "To grow your career it is enough to build sales volume in two branches; you do not need to grow new ranks"
   ]
  ],
  "disclaimer": "This description is based on the training module. The amounts in the examples illustrate the calculation and are not a promise of income. Check the company’s current rules.",
  "photo": "Section illustration",
  "sets": [
   "Ready-made sets",
   "Fixed contents. The discount depends on the set: 45%, 50%, 55% or 60%. The contents and the discount are shown in your cabinet before payment."
  ],
  "rate": [
   "Exchange rate",
   "Bonuses are calculated in dollars. The company's internal rate for the international currency of your market is applied first, then the local currency rate. The current rate is shown in your cabinet."
  ],
  "b7Intro": [
   [
    "CV",
    "New volume of the month",
    "The left and right branches are counted separately. Carry-over from past months goes to the binary bonus and is not added here."
   ],
   [
    "3",
    "First payout",
    "Three months in a row with at least 10,000 CV in each branch; the first payout is for the third month."
   ],
   [
    "3",
    "Payout level",
    "The highest threshold both branches held for three months in a row. The period moves forward every month."
   ]
  ],
  "levelsTitle": "Payout levels",
  "keepLabel": "5,000–9,999 CV in one branch, at least 5,000 CV in the other",
  "sixTitle": "A six-month example",
  "sixSub": "New volume in each branch and the payout for the month",
  "sixCols": [
   "Month",
   "Left branch",
   "Right branch",
   "Payout"
  ],
  "sixNote": "Months 1–2 are the starting qualification; no bonus is paid. Both branches held 15,000 CV from the second to the fourth month, yet the example shows $300 for the sixth month: the rule that sets the month of the higher payout is still being clarified.",
  "autoB": "Car bonus",
  "flatB": "Apartment bonus",
  "ffSub": "Up to $500 on top of the usual referral and binary payouts",
  "ffCards": [
   [
    "1,000 PV",
    "Your start",
    "Your very first purchase after registration is the «Professional Business» pack from 1,000 PV. If you start with 100 PV and upgrade later, this bonus does not open."
   ],
   [
    "1,000 PV",
    "Partners' start",
    "Partners you personally invited count if they themselves started with «Professional Business» from 1,000 PV on their first purchase."
   ],
   [
    "$50",
    "Per partner",
    "The award is paid in fives: $50 for each of five partners."
   ]
  ],
  "ffGroups": [
   [
    "$250",
    "First five",
    "Paid when the fifth partner meets the condition"
   ],
   [
    "$250",
    "Second five",
    "Paid when the tenth partner meets the condition"
   ],
   [
    "$500",
    "Total",
    "Extra award for ten partners"
   ]
  ],
  "ffNote": "Referral and binary bonuses on these partners' purchases are paid under the usual rules of the plan.",
  "mDiffTitle": "What makes this bonus different",
  "mDiff": [
   [
    "99%",
    "On the market",
    "99% of companies have no matching bonus. Where it exists, the maximum is 10–15%, and only at the highest career ranks."
   ],
   [
    "10–50%",
    "With us",
    "Not tied to career rank: 10% already with 300 CV in each branch per week, up to 50% from the first line."
   ],
   [
    "∞",
    "No weekly limit",
    "The binary bonus is capped at $20,000 a week; the matching bonus has no limit."
   ]
  ],
  "mFirstTitle": "Calculation from the first line",
  "mFirstSub": "Example: 20 partners in your first line earned $20,000 in binary bonuses this week",
  "mFirst": [
   [
    "$20,000",
    "First-line binary",
    "$50 + $300 + $400 + $500 + … + $5,000"
   ],
   [
    "$2,000",
    "At a 10% rate",
    "$20,000 × 10%"
   ],
   [
    "$10,000",
    "At a 50% rate",
    "$20,000 × 50%"
   ]
  ],
  "mNote": "The company has partners who received $20,000, $30,000, $50,000 and more per week from the matching bonus alone."
 },
 "tr": {
  "nav": "Kazanç planı",
  "title": "Kazanç planı",
  "sub": "TTS International’da indirimler, bonuslar ve ödüller nasıl hesaplanır: adım adım, hesaplama örnekleriyle.",
  "kicker": "Başarı Akademisi · Modül 05",
  "heroTitle": "İki gösterge ve on kazanç türü",
  "heroText": "Kayıt ücretsizdir. Her prim kendi esasına göre hesaplanır: PV indirimi, ikili sistem oranını ve kariyeri, CV ise kazanç tutarını belirler. Bölümleri sırayla inceleyin; sonda planın altı avantajı yer alıyor.",
  "facts": [
   [
    "%40’a kadar",
    "ürün indirimi"
   ],
   [
    "%13’e kadar",
    "ikili sistem prim oranı"
   ],
   [
    "10",
    "kazanç türü"
   ],
   [
    "11",
    "kariyer unvanı"
   ]
  ],
  "basicsTitle": "PV ve CV: iki farklı gösterge",
  "basicsSub": "Her biri hesaplamanın kendi kısmından sorumludur",
  "pvTitle": "PV — kalifikasyon puanları",
  "pvText": "Kişisel alım indirimi ve ikili oranını belirler. Ekip hacmi kariyer statüsünü belirler.",
  "cvTitle": "CV — komisyon hacmi",
  "cvText": "Siparişler ve kolların eşleşen hacmi için kazançların hesaplama tabanı.",
  "basicsNote": "Kişisel panelinizde katalog, hazır setler ve kişisel bağlantılar bulunur. Sipariş göstergeleri ödemeden önce görünür.",
  "s1Title": "Kişisel alım: indirim ve ikili oranı",
  "s1Sub": "Kendi oluşturduğunuz sipariş için basamaklar",
  "s1Cols": [
   "Kişisel alım",
   "Ürün indirimi",
   "İkili bonus oranı"
  ],
  "from": "{n} PV’den itibaren",
  "s1Note": "İndirim ilk alışverişten itibaren geçerlidir; her siparişte ulaşılan en yüksek kademe uygulanır. %13 oranı, 1 000 PV’den başlayan «Professional Business» paketine karşılık gelir. Ulaşılan ikili sistem oranı aylık onay gerekmeden korunur.",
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
  "indexTitle": "On kazanç türü",
  "indexSub": "Koşullarına gitmek için bir kazanç türüne tıklayın",
  "names": [
   "Pazaryeri primi",
   "Yönlendirme primi",
   "İkili sistem primi",
   "Kuponlar",
   "Ekiple seyahat",
   "Dünya cirosundan pay",
   "İş seyahati primi",
   "Kariyer ve tek seferlik ödüller",
   "Hızlı başlangıç primi «5+5»",
   "Eşleşme primi"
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
  "capText": "En yüksek ödeme haftada 20 000 $’dır. Bu sınır yalnızca ikili sistem primi için geçerlidir; diğer primlerde kazanca üst sınır yoktur.",
  "carryTitle": "Kullanılmayan hacim korunur",
  "carryText": "Kalan CV iki kolda eşleşmeyi bekler ve sonraki hesaplamalarda dikkate alınır.",
  "duplTitle": "İki kol ve çoğaltma",
  "duplText": "Yapınızın tüm derinliğindeki ciro hesaba katılır. Ortaklar öğrendikleri adımları tekrar eder ve deneyimlerini yeni katılanlara aktarır; ekip geometrik olarak büyüyebilir.",
  "b3Note": "Başarı Akademisi’nin desteklediği çoğaltma öncelikle iki kolu geliştirmeye ve ikili sistem primini artırmaya yöneliktir. Diğer primler kazancı tamamlar.",
  "b4Sub": "Kuponların iki kaynağı",
  "coupons": [
   [
    "Yönlendirme kuponu",
    "Bir kez — şahsen davet ettiğiniz ortağın ilk alışverişinden, %18’lik nakit prime ek olarak"
   ],
   [
    "Kişisel alışveriş kuponu",
    "Kendi verdiğiniz her siparişte"
   ]
  ],
  "couponValid": "Kupon, etkinleştirildiği andan itibaren 30 gün geçerlidir.",
  "orderTitle": "Önce indirim, sonra kupon",
  "orderSub": "100 $ değerinde bir ürün alımı örneği",
  "order": [
   [
    "80 $",
    "Partner indirimi",
    "100 $ − %20"
   ],
   [
    "24 $’e kadar",
    "Kuponla ödeme sınırı",
    "80 $’in %30’una kadar"
   ],
   [
    "60 $",
    "20 $’lık kuponla ödenecek",
    "80 $ − 20 $"
   ]
  ],
  "orderNote": "Örnekteki tasarruf 40 $: 20 $ indirimden, 20 $ kupondan. Tek siparişte kupon ya da Shopping Money seçilir.",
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
  "b5Note": "Genellikle yılda bir veya iki seyahat düzenlenir. Ekipler daha önce Dubai’ye ve Şarm eş-Şeyh’e gitti, Türkiye’yi ve Avrupa ülkelerini gezdi, Yunan adalarını ziyaret etti ve Akdeniz’de gemi turlarına katıldı.",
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
  "b6Note": "1 Ocak–31 Aralık arasında iki kolda eşleşen yıllık hacim dikkate alınır. Şirket faaliyete geçtiğinden bu yana ortaklar bu primden 5 000 $ ile 50 000 $ arasında ödeme aldı.",
  "b7Sub": "«Liderin aylık maaşı» — bölgelerdeki ekip seyahatleri ve toplantıları için ayda 100–500 $",
  "b7Cols": [
   "Her koldaki yeni hacim",
   "Aylık ödeme"
  ],
  "andMore": "ve üzeri",
  "pauseTitle": "Primi korumak ve yeniden kazanmak",
  "pauseCards": [
   [
    "5 000 CV’den itibaren",
    "Koruma",
    "İlk hak kazanımdan sonra her kolda 5 000 CV yeterlidir — yeniden hak kazanmanız gerekmez"
   ],
   [
    "5 000 CV’nin altı",
    "Duraklama",
    "Kollardan birinde bile yeni hacim 5 000 CV’nin altına düşerse ödeme durur"
   ],
   [
    "3",
    "Yeniden başlama",
    "Yine art arda üç ay her kolda en az 10 000 CV"
   ]
  ],
  "b7Note": "Yalnızca her ayın yeni hacmi dikkate alınır.",
  "b8Sub": "Zayıf kolda biriken PV; süre sınırı yok",
  "b8Cols": [
   "Kariyer statüsü",
   "Zayıf kolun PV’si",
   "Tek seferlik ödül"
  ],
  "doubleTitle": "Double World Star",
  "doubleSub": "World Star unvanlı, şahsen davet ettiğiniz iki ortak — her kolda bir",
  "double": [
   [
    "1",
    "Sol kol",
    "Şahsen davet edilmiş World Star ortak"
   ],
   [
    "1",
    "Sağ kol",
    "Şahsen davet edilmiş World Star ortak"
   ],
   [
    "50 000 $",
    "Ev primi",
    "Kariyer ödülü, bir kez ödenir"
   ]
  ],
  "b8Note": "Biriken bütün PV korunur: Star’dan (1 000 PV) sonra Bronze Star için (3 000 PV) 2 000 PV daha gerekir. Her ödül bir kez ödenir ve diğer primlere eklenir.",
  "b9Sub": "«Primden prim»: ekibinizdeki ortakların ikili sistem primlerinden yüzde",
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
  "exNote": "Seviye koşulları karşılandığında hesaplama; örnek bir kazanç tahmini değildir. Üst seviyelerin koşulları sağlandıkça daha alt nesiller açılır.",
  "sumTitle": "Kazanç planımızın altı avantajı",
  "sumSub": "Ana noktaların tekrarı",
  "sum": [
   [
    "Zorunlu aktiflik yok",
    "Ekipten gelen kazanç aylık alışverişe bağlı değildir"
   ],
   [
    "Puanlar silinmez",
    "Eşleşmeyen hacim iki kolda eşleşene kadar bekler"
   ],
   [
    "Birikimli kariyer",
    "Son tarih ve yeniden onay yok: bir kez kazanılan unvan sizde kalır"
   ],
   [
    "Uluslararası pazaryeri",
    "Ekip olmadan da, unvan ve başlangıç seviyesinden bağımsız olarak siparişlerden %25 CV"
   ],
   [
    "Eşleşme «primden prim»",
    "İlk eşleşmeden sonra %10, birinci nesilden %50’ye kadar, beş nesilde toplam %105"
   ],
   [
    "İki kolun hacmiyle kariyer",
    "Kariyerde yükselmek için iki kolda satış hacmi biriktirmek yeterlidir — yeni kariyerler yetiştirmek gerekmez"
   ]
  ],
  "disclaimer": "Bu açıklama eğitim modülüne göre hazırlanmıştır. Örneklerdeki tutarlar hesaplamayı gösterir, gelir vaadi değildir. Şirketin güncel kurallarını kontrol edin.",
  "photo": "Bölüm görseli",
  "sets": [
   "Hazır setler",
   "İçerik sabittir. İndirim sete göre %45, %50, %55 veya %60’tır. İçerik ve indirim ödemeden önce panelinizde görünür."
  ],
  "rate": [
   "Döviz kuru",
   "Prim dolar üzerinden hesaplanır. Çevrimde önce şirketin pazarınız için uluslararası para birimine ait iç kuru, ardından yerel döviz kuru uygulanır. Güncel kur kişisel panelinizde görünür."
  ],
  "b7Intro": [
   [
    "CV",
    "Ayın yeni hacmi",
    "Sol ve sağ kol ayrı ayrı hesaplanır. Önceki aylardan devreden puanlar ikili sisteme gider, buraya eklenmez."
   ],
   [
    "3",
    "İlk ödeme",
    "Art arda üç ay her kolda en az 10 000 CV — ilk ödeme üçüncü ay için yapılır."
   ],
   [
    "3",
    "Ödeme düzeyi",
    "Her iki kolun art arda üç ay koruduğu en yüksek eşik esas alınır. Dönem her ay bir ay ileri kayar."
   ]
  ],
  "levelsTitle": "Ödeme düzeyleri",
  "keepLabel": "Bir kolda 5 000–9 999 CV, diğerinde en az 5 000 CV",
  "sixTitle": "Altı aylık örnek",
  "sixSub": "Her koldaki yeni hacim ve aylık ödeme",
  "sixCols": [
   "Ay",
   "Sol kol",
   "Sağ kol",
   "Ödeme"
  ],
  "sixNote": "1–2. aylar başlangıç yeterliliğidir, prim ödenmez. Her iki kol ikinci aydan dördüncü aya kadar 15 000 CV korudu; örnekte ise 300 $ altıncı aya ait: yüksek ödemeye geçiş ayını belirleyen kural henüz netleştiriliyor.",
  "autoB": "Araba primi",
  "flatB": "Ev primi",
  "ffSub": "Olağan yönlendirme ve ikili sistem ödemelerine ek olarak 500 $’a kadar",
  "ffCards": [
   [
    "1 000 PV",
    "Sizin başlangıcınız",
    "Kayıttan hemen sonraki ilk alışveriş — 1 000 PV’den başlayan «Professional Business» paketi. 100 PV ile başlayıp sonra yükseltirseniz bu prim açılmaz."
   ],
   [
    "1 000 PV",
    "Ortakların başlangıcı",
    "Yalnızca ilk alışverişinde kendisi 1 000 PV’den «Professional Business» ile başlayan, şahsen davet ettiğiniz ortaklar sayılır."
   ],
   [
    "50 $",
    "Her ortak için",
    "Ödül beşer kişilik gruplarla ödenir: beş ortağın her biri için 50 $."
   ]
  ],
  "ffGroups": [
   [
    "250 $",
    "İlk beşli",
    "Beşinci ortak koşulu yerine getirdiğinde ödenir"
   ],
   [
    "250 $",
    "İkinci beşli",
    "Onuncu ortak koşulu yerine getirdiğinde ödenir"
   ],
   [
    "500 $",
    "Toplam",
    "On ortak için ek ödül"
   ]
  ],
  "ffNote": "Bu ortakların alışverişlerinden doğan yönlendirme ve ikili sistem primleri planın olağan kurallarına göre hesaplanır.",
  "mDiffTitle": "Bu primi farklı kılan nedir",
  "mDiff": [
   [
    "%99",
    "Piyasada",
    "Şirketlerin %99’unda eşleşme primi yoktur. Olanlarda üst sınır %10–15’tir ve yalnızca en yüksek kariyer seviyelerinde."
   ],
   [
    "%10–50",
    "Bizde",
    "Kariyer unvanına bağlı değildir: haftada her kolda 300 CV ile %10, birinci nesilden %50’ye kadar."
   ],
   [
    "∞",
    "Haftalık sınır yok",
    "İkili sistem priminde haftalık sınır 20 000 $’dır, eşleşme priminde sınır yoktur."
   ]
  ],
  "mFirstTitle": "Birinci nesilden hesaplama",
  "mFirstSub": "Örnek: birinci neslinizdeki 20 ortak bu hafta ikili sistemden 20 000 $ kazandı",
  "mFirst": [
   [
    "20 000 $",
    "Birinci neslin ikili primi",
    "50 $ + 300 $ + 400 $ + 500 $ + … + 5 000 $"
   ],
   [
    "2 000 $",
    "%10 oranla",
    "20 000 $ × %10"
   ],
   [
    "10 000 $",
    "%50 oranla",
    "20 000 $ × %50"
   ]
  ],
  "mNote": "Şirketimizde yalnızca eşleşme priminden haftada 20 000, 30 000, 50 000 $ ve daha fazlasını almış ortaklar var."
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
 const s1=[[10,10,5],[100,20,7],[250,30,9],[600,35,11],[1000,40,13]].map(([pv,d,b])=>`<tr data-pv="${pv}"><td>${esc(t.from.replace('{n}',planNum(pv)))}</td><td class="hl">${d?planPct(d):'—'}</td><td class="hl">${planPct(b)}</td></tr>`);
 const s2=[[1000,900,100],[3000,2700,300],[5000,4500,500],[10000,9500,500]].map(r=>`<tr><td>${planMoney(r[0])}</td><td>${planMoney(r[1])}</td><td class="hl">${planMoney(r[2])}</td></tr>`);
 const career=[['Star',1000,0],['Bronze Star',3000,0],['Silver Star',6000,25],['Gold Star',15000,100],['Crown Star',35000,200],['Shining Star',75000,500],['Diamond Star',150000,1000],['Royal Star',350000,3000],['King Star',750000,10000],['World Star',1500000,20000]]
  .map(([nm,pv,b],i)=>`<tr data-rank="${i+1}"><td><span class="plan-step">${i+1}</span>${esc(nm)}</td><td>${planNum(pv)}</td><td class="hl">${b?planMoney(b):'—'}${i===9?`<span class="plan-tag">${esc(t.autoB)}</span>`:''}</td></tr>`)
  .concat([`<tr class="plan-row-top" data-rank="11"><td><span class="plan-step">11</span>Double World Star</td><td>World Star × 2</td><td class="hl">${planMoney(50000)}<span class="plan-tag">${esc(t.flatB)}</span></td></tr>`]);
 const allowance=[[5000,100],[10000,200],[15000,300],[20000,400],[25000,500]].map(([cv,pay],i)=>`<tr${i?'':' class="plan-row-keep"'}><td>${i?planCV(cv)+(i===4?' '+esc(t.andMore):''):esc(t.keepLabel)}</td><td class="hl">${planMoney(pay)}</td></tr>`);
 const six=[[10000,0],[15000,0],[15000,200],[15000,200],[15000,200],[15000,300]].map(([cv,pay],i)=>`<tr data-month="${i+1}"><td><span class="plan-step">${i+1}</span></td><td>${planCV(cv)}</td><td>${planCV(cv)}</td><td class="hl">${pay?planMoney(pay):'—'}</td></tr>`);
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
  <div class="card">${planTable(t.s1Cols,s1,'plan-discounts')}<div class="note" style="margin-top:14px">${esc(t.s1Note)}</div></div>
  <div class="plan-cards c1 plan-sets" style="margin-top:16px">${planCard('bag',planPct(45)+' · '+planPct(50)+' · '+planPct(55)+' · '+planPct(60),t.sets[0],t.sets[1])}</div></section>

 <section class="plan-section">${planHead(kick,t.s2Title,t.s2Sub)}
  <div class="plan-cards c3">${planCard('wallet',planPct(90),t.bal[0][0],t.bal[0][1])}${planCard('bag',planPct(10),t.bal[1][0],t.bal[1][1])}${planCard('calendar',planMoney(500),t.bal[2][0],t.bal[2][1])}</div>
  <div class="plan-media">${planPhoto('bags',caption)}<div class="plan-stack">${planMini('wallet',t.s2Ex1Title,'',t.s2Ex1Text)}${planMini('bag',t.s2Ex2Title,'',t.s2Ex2Text)}${planMini('globe',t.rate[0],'',t.rate[1])}</div></div>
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
  <div class="plan-cards c3">${t.b7Intro.map((x,i)=>planCard(['team','calendar','award'][i],x[0],x[1],x[2])).join('')}</div>
  <div class="two" style="margin-top:16px"><div class="card"><h3 class="plan-sub" style="margin-top:0">${esc(t.levelsTitle)}</h3>${planTable(t.b7Cols,allowance,'plan-allowance')}</div>
  <div class="plan-stack"><h3 class="plan-sub" style="margin:0">${esc(t.pauseTitle)}</h3>${t.pauseCards.map((x,i)=>planMini(['check','clock','calendar'][i],x[1],x[0],x[2])).join('')}</div></div>
  <div class="card" style="margin-top:16px"><h3 class="plan-sub" style="margin-top:0">${esc(t.sixTitle)}</h3><p class="small muted" style="margin-top:0">${esc(t.sixSub)}</p>${planTable(t.sixCols,six,'plan-six')}<div class="note" style="margin-top:14px">${esc(t.sixNote)}</div></div>${planBanner(t.b7Note)}</section>

 <section class="plan-section">${planHead(kick,n(8),t.b8Sub,'plan-b8')}
  <div class="card">${planTable(t.b8Cols,career,'plan-career')}</div>
  <h3 class="plan-sub">${esc(t.doubleTitle)}</h3><p class="small muted plan-subline">${esc(t.doubleSub)}</p>
  <div class="plan-cards c3">${t.double.map((x,i)=>planCard(i<2?'team':'award',x[0],x[1],x[2])).join('')}</div>${planBanner(t.b8Note)}</section>

 <section class="plan-section">${planHead(kick,n(9),t.ffSub,'plan-b9')}
  <div class="plan-cards c3">${t.ffCards.map((x,i)=>planCard(['target','team','wallet'][i],x[0],x[1],x[2])).join('')}</div>
  <div class="plan-five" role="img" aria-label="${esc(t.ffGroups.map(x=>x[1]+': '+x[0]).join(', '))}">${[0,1].map(g=>`<div class="plan-five-row"><div class="plan-five-dots">${[1,2,3,4,5].map(i=>`<span${i===5?' class="last"':''}>${g*5+i}</span>`).join('')}</div><b>${planMoney(250)}</b></div>`).join('')}</div>
  <div class="plan-cards c3" style="margin-top:16px">${t.ffGroups.map((x,i)=>planCard(i<2?'team':'award',x[0],x[1],x[2])).join('')}</div>${planBanner(t.ffNote)}</section>

 <section class="plan-section">${planHead(kick,n(10),t.b9Sub,'plan-b10')}
  <h3 class="plan-sub" style="margin-top:0">${esc(t.mDiffTitle)}</h3>
  <div class="plan-cards c3">${t.mDiff.map((x,i)=>planCard(['globe','award','wallet'][i],x[0],x[1],x[2])).join('')}</div>
  <h3 class="plan-sub">${esc(t.mFirstTitle)}</h3><p class="small muted plan-subline">${esc(t.mFirstSub)}</p>
  <div class="plan-cards c3">${t.mFirst.map((x,i)=>planCard(i?'wallet':'team',x[0],x[1],x[2])).join('')}</div>${planBanner(t.mNote)}
  <h3 class="plan-sub">${esc(t.names[9])}</h3>
  <div class="plan-cards c3">${t.lines.map((x,i)=>planCard('team','0'+(i+1),x[0],x[1])).join('')}</div><div class="note" style="margin-top:14px">${esc(t.linesNote)}</div>
  <div class="plan-cards c2" style="margin-top:16px">${planCard('calendar','00:00',t.weekTitle,t.weekText)}${planCard('clock','23:59',t.names[9],t.b9Sub)}</div>
  <div class="card" style="margin-top:16px">${planTable(t.b9Cols,lv,'plan-matching')}</div>
  <h3 class="plan-sub">${esc(t.exTitle)}</h3><p class="small muted plan-subline">${esc(t.exSub)}</p>
  <div class="plan-cards c4">${t.ex.map((x,i)=>planCard(i<3?'team':'wallet',x[0],x[1],x[2])).join('')}</div>${planBanner(t.exNote)}</section>

 <section class="plan-section">${planHead(kick,t.sumTitle,t.sumSub)}
  <div class="plan-media">${planPhoto('planning',caption)}<div class="plan-stack">${t.sum.map((x,i)=>planMini(['calendar','team','award','bag','wallet','check'][i],x[0],'',x[1])).join('')}</div></div>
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
