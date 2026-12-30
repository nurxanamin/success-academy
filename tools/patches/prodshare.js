// ---- Home page, under the invitation videos: the video of module 4 («Продукты компании TTS International») for a person
// who is interested in the products. Each send makes a personal link (#prod=<token>): the person gives name and surname,
// watches only this video and marks the products they want with a quantity. Nothing else of the cabinet opens by it.
// The video follows the language like the lessons: az and tr get the Turkish video (Azerbaijani when it is uploaded),
// the other languages the Russian one. The sender sees «Кто смотрит видео о продукции» right under it.
const PROD_IMG='/catalog/media/products/';
const PROD_ITEMS=[
  ['smart','Smart Patch','smart-patch.jpg?v=20261020'],['power','Power Patch','power-patch.jpg?v=20261020'],
  ['pineal','Pineal Patch','pineal-patch.jpg?v=20261020'],['omega','Omega Coenzyme Patch','omega-koenzim-patch.jpg?v=20261020'],
  ['fit','Fit Patch','fit-patch.jpg?v=20261020b'],['woman','Woman Patch','woman-patch.jpg?v=20261020'],
  ['man','Man Patch','man-patch.jpg?v=20261020'],['lipovit','Lipovit Patch','lipovit.jpg?v=20261020'],
  ['pad-day','Free Soft Pad Day','free-soft-pad-gunduz.jpg?v=20261021'],['pad-night','Free Soft Pad Night','free-soft-pad-gece.jpg?v=20261021'],
  ['pad-liner','Free Soft Pad Panty Liner','free-soft-pad-gunluk.jpg?v=20261021'],['coffee','Starmoon Coffee','starmoon-coffee.jpg'],
  ['spf','Liveliness SPF 50+','liveliness-spf50.jpg'],['mask','Liveliness Hydrogel Mask','liveliness-hydrogel.jpg'],
  ['paste','Liveliness Dental Care','liveliness-dental.jpg']
];
const PROD_DESC={
  ru:['Суставы и связки','Сердце, сосуды, энергия','Глубокий сон','Омега-3 и Q10 для клеток','Снижение веса','Женское здоровье','Мужское здоровье','Витамины и антиоксиданты','Прокладки дневные','Прокладки ночные','Ежедневные прокладки','Кофе с рейши и женьшенем','Солнцезащитный крем','Гидрогелевая маска','Зубная паста'],
  az:['Oynaqlar və bağlar','Ürək, damarlar, enerji','Dərin yuxu','Hüceyrələr üçün Omeqa-3 və Q10','Arıqlamaq','Qadın sağlamlığı','Kişi sağlamlığı','Vitaminlər və antioksidantlar','Gündüz pedləri','Gecə pedləri','Gündəlik pedlər','Reyşi və jenşenli qəhvə','Günəşdən qoruyucu krem','Hidrogel maska','Diş pastası'],
  en:['Joints and ligaments','Heart, vessels, energy','Deep sleep','Omega-3 and Q10 for cells','Weight loss','Women’s health','Men’s health','Vitamins and antioxidants','Day pads','Night pads','Panty liners','Coffee with reishi and ginseng','Sunscreen','Hydrogel mask','Toothpaste'],
  tr:['Eklemler ve bağlar','Kalp, damarlar, enerji','Derin uyku','Hücreler için Omega-3 ve Q10','Kilo verme','Kadın sağlığı','Erkek sağlığı','Vitaminler ve antioksidanlar','Gündüz pedi','Gece pedi','Günlük ped','Reishi ve ginsengli kahve','Güneş kremi','Hidrojel maske','Diş macunu'],
  uk:['Суглоби та зв’язки','Серце, судини, енергія','Глибокий сон','Омега-3 і Q10 для клітин','Зниження ваги','Жіноче здоров’я','Чоловіче здоров’я','Вітаміни та антиоксиданти','Денні прокладки','Нічні прокладки','Щоденні прокладки','Кава з рейші та женьшенем','Сонцезахисний крем','Гідрогелева маска','Зубна паста'],
  ka:['სახსრები და იოგები','გული, სისხლძარღვები, ენერგია','ღრმა ძილი','ომეგა-3 და Q10 უჯრედებისთვის','წონის კლება','ქალის ჯანმრთელობა','მამაკაცის ჯანმრთელობა','ვიტამინები და ანტიოქსიდანტები','დღის საფენები','ღამის საფენები','ყოველდღიური საფენები','ყავა რეიშით და ჟენშენით','მზისგან დამცავი კრემი','ჰიდროგელის ნიღაბი','კბილის პასტა'],
  uz:['Boʻgʻimlar va paylar','Yurak, tomirlar, energiya','Chuqur uyqu','Hujayralar uchun Omega-3 va Q10','Vazn kamaytirish','Ayollar salomatligi','Erkaklar salomatligi','Vitaminlar va antioksidantlar','Kunduzgi prokladkalar','Tungi prokladkalar','Kundalik prokladkalar','Reyshi va jenshenli qahva','Quyoshdan himoya kremi','Gidrogel niqob','Tish pastasi'],
  kk:['Буындар мен сіңірлер','Жүрек, тамырлар, қуат','Терең ұйқы','Жасушаларға Омега-3 және Q10','Салмақ азайту','Әйел денсаулығы','Ер адам денсаулығы','Дәрумендер мен антиоксиданттар','Күндізгі төсемдер','Түнгі төсемдер','Күнделікті төсемдер','Рейши мен женьшень қосылған кофе','Күннен қорғайтын крем','Гидрогель маска','Тіс пастасы'],
  mn:['Үе мөч, шөрмөс','Зүрх, судас, эрч хүч','Гүн нойр','Эсэд зориулсан Омега-3 ба Q10','Жин хасах','Эмэгтэйчүүдийн эрүүл мэнд','Эрэгтэйчүүдийн эрүүл мэнд','Витамин ба антиоксидант','Өдрийн жийргэвч','Шөнийн жийргэвч','Өдөр тутмын жийргэвч','Рейши, женьшеньтэй кофе','Нарнаас хамгаалах тос','Гидрогель маск','Шүдний оо'],
  ky:['Муундар жана байламталар','Жүрөк, кан тамырлар, энергия','Терең уйку','Клеткалар үчүн Омега-3 жана Q10','Салмак таштоо','Аялдардын ден соолугу','Эркектердин ден соолугу','Витаминдер жана антиоксиданттар','Күндүзгү прокладкалар','Түнкү прокладкалар','Күнүмдүк прокладкалар','Рейши жана женьшень кошулган кофе','Күндөн коргоочу крем','Гидрогель маска','Тиш пастасы']
};
const PROD_TX={
  ru:{title:'Видео о продукции (модуль 4)',lead:'Отправьте ссылку человеку, которого интересует продукция. Он укажет имя и фамилию, посмотрит видео и отметит нужные продукты с количеством. Отчёт появится в таблице ниже.',send:'Отправить ссылку',linkTitle:'Ссылка на видео о продукции',once:'Ссылка личная: для каждого человека нажмите «Отправить ссылку» заново.',msg:'Посмотрите видео о продукции TTS International и отметьте, что вам интересно:',copy:'Скопировать',share:'Поделиться',soon:'Видео скоро появится',wTitle:'Кто смотрит видео о продукции',wLead:'Каждая отправленная ссылка: кто открыл, сколько посмотрел и какие продукты выбрал. Обновляется само.',wSent:'Отправлено',wWho:'Кто',wWatched:'Просмотр',wPicks:'Выбранные продукты',wNot:'не открывал',wOpened:'открыл',wFull:'досмотрел',wNoPick:'пока не выбрал',wEmpty:'Пока нет отправленных ссылок.',wMore:'Показать все',wTotal:'Всего',pcs:'шт.',pTitle:'Продукция TTS International',pIntro:'Укажите имя и фамилию, чтобы открыть видео.',first:'Имя',last:'Фамилия',open:'Открыть видео',listTitle:'Отметьте продукты, которые вас интересуют',listLead:'Можно выбирать прямо во время просмотра. Количество — кнопками − и +.',submit:'Отправить выбор',resubmit:'Обновить выбор',sent:'Спасибо! Ваш выбор отправлен, с вами свяжутся.',needOne:'Выберите хотя бы один продукт.',needName:'Укажите имя и фамилию.',bad:'Ссылка недействительна',badLead:'Проверьте ссылку или обратитесь к тому, кто её отправил.'},
  az:{title:'Məhsullar haqqında video (modul 4)',lead:'Məhsullarla maraqlanan insana keçid göndərin. O, adını və soyadını yazacaq, videoya baxacaq və istədiyi məhsulları sayı ilə qeyd edəcək. Hesabat aşağıdakı cədvəldə görünəcək.',send:'Keçidi göndər',linkTitle:'Məhsullar haqqında video keçidi',once:'Keçid şəxsidir: hər insan üçün «Keçidi göndər» düyməsini yenidən basın.',msg:'TTS International məhsulları haqqında videoya baxın və sizi maraqlandıranları qeyd edin:',copy:'Kopyala',share:'Paylaş',soon:'Video tezliklə əlavə olunacaq',wTitle:'Məhsullar haqqında videoya kim baxır',wLead:'Göndərilən hər keçid: kim açıb, nə qədər baxıb və hansı məhsulları seçib. Özü yenilənir.',wSent:'Göndərilib',wWho:'Kim',wWatched:'Baxış',wPicks:'Seçilmiş məhsullar',wNot:'açmayıb',wOpened:'açıb',wFull:'sonadək baxıb',wNoPick:'hələ seçməyib',wEmpty:'Hələ göndərilmiş keçid yoxdur.',wMore:'Hamısını göstər',wTotal:'Cəmi',pcs:'əd.',pTitle:'TTS International məhsulları',pIntro:'Videonu açmaq üçün adınızı və soyadınızı yazın.',first:'Ad',last:'Soyad',open:'Videonu aç',listTitle:'Sizi maraqlandıran məhsulları qeyd edin',listLead:'Baxış zamanı da seçə bilərsiniz. Sayı − və + düymələri ilə.',submit:'Seçimi göndər',resubmit:'Seçimi yenilə',sent:'Təşəkkür edirik! Seçiminiz göndərildi, sizinlə əlaqə saxlanılacaq.',needOne:'Ən azı bir məhsul seçin.',needName:'Adınızı və soyadınızı yazın.',bad:'Keçid etibarsızdır',badLead:'Keçidi yoxlayın və ya onu göndərən şəxsə müraciət edin.'},
  en:{title:'Product video (module 4)',lead:'Send the link to a person interested in the products. They enter name and surname, watch the video and mark the products they want with a quantity. The report appears in the table below.',send:'Send a link',linkTitle:'Link to the product video',once:'The link is personal: for every person press «Send a link» again.',msg:'Watch the video about TTS International products and mark what interests you:',copy:'Copy',share:'Share',soon:'The video is coming soon',wTitle:'Who is watching the product video',wLead:'Every link you sent: who opened it, how much they watched and which products they picked. Updates by itself.',wSent:'Sent',wWho:'Who',wWatched:'Watched',wPicks:'Picked products',wNot:'not opened',wOpened:'opened',wFull:'watched to the end',wNoPick:'nothing picked yet',wEmpty:'No links sent yet.',wMore:'Show all',wTotal:'Total',pcs:'pcs',pTitle:'TTS International products',pIntro:'Enter your name and surname to open the video.',first:'Name',last:'Surname',open:'Open the video',listTitle:'Mark the products you are interested in',listLead:'You can pick while watching. Set the quantity with − and +.',submit:'Send my choice',resubmit:'Update my choice',sent:'Thank you! Your choice has been sent, you will be contacted.',needOne:'Pick at least one product.',needName:'Enter your name and surname.',bad:'The link is not valid',badLead:'Check the link or contact the person who sent it.'},
  tr:{title:'Ürün videosu (modül 4)',lead:'Ürünlerle ilgilenen kişiye bağlantı gönderin. Adını ve soyadını yazacak, videoyu izleyecek ve istediği ürünleri adediyle işaretleyecek. Rapor aşağıdaki tabloda görünecek.',send:'Bağlantı gönder',linkTitle:'Ürün videosu bağlantısı',once:'Bağlantı kişiseldir: her kişi için «Bağlantı gönder» düğmesine yeniden basın.',msg:'TTS International ürünleri hakkındaki videoyu izleyin ve ilginizi çekenleri işaretleyin:',copy:'Kopyala',share:'Paylaş',soon:'Video yakında eklenecek',wTitle:'Ürün videosunu kim izliyor',wLead:'Gönderdiğiniz her bağlantı: kim açtı, ne kadar izledi ve hangi ürünleri seçti. Kendiliğinden güncellenir.',wSent:'Gönderildi',wWho:'Kim',wWatched:'İzleme',wPicks:'Seçilen ürünler',wNot:'açmadı',wOpened:'açtı',wFull:'sonuna kadar izledi',wNoPick:'henüz seçmedi',wEmpty:'Henüz gönderilmiş bağlantı yok.',wMore:'Tümünü göster',wTotal:'Toplam',pcs:'adet',pTitle:'TTS International ürünleri',pIntro:'Videoyu açmak için adınızı ve soyadınızı yazın.',first:'Ad',last:'Soyad',open:'Videoyu aç',listTitle:'İlginizi çeken ürünleri işaretleyin',listLead:'İzlerken de seçebilirsiniz. Adedi − ve + düğmeleriyle belirleyin.',submit:'Seçimi gönder',resubmit:'Seçimi güncelle',sent:'Teşekkürler! Seçiminiz gönderildi, sizinle iletişime geçilecek.',needOne:'En az bir ürün seçin.',needName:'Adınızı ve soyadınızı yazın.',bad:'Bağlantı geçersiz',badLead:'Bağlantıyı kontrol edin veya gönderen kişiye başvurun.'},
  uk:{title:'Відео про продукцію (модуль 4)',lead:'Надішліть посилання людині, яку цікавить продукція. Вона вкаже ім’я та прізвище, перегляне відео й позначить потрібні продукти з кількістю. Звіт з’явиться в таблиці нижче.',send:'Надіслати посилання',linkTitle:'Посилання на відео про продукцію',once:'Посилання особисте: для кожної людини натисніть «Надіслати посилання» знову.',msg:'Перегляньте відео про продукцію TTS International і позначте, що вас цікавить:',copy:'Скопіювати',share:'Поділитися',soon:'Відео незабаром з’явиться',wTitle:'Хто дивиться відео про продукцію',wLead:'Кожне надіслане посилання: хто відкрив, скільки переглянув і які продукти вибрав. Оновлюється саме.',wSent:'Надіслано',wWho:'Хто',wWatched:'Перегляд',wPicks:'Вибрані продукти',wNot:'не відкривав(ла)',wOpened:'відкрив(ла)',wFull:'додивився(лась)',wNoPick:'ще не вибрав(ла)',wEmpty:'Поки немає надісланих посилань.',wMore:'Показати всі',wTotal:'Усього',pcs:'шт.',pTitle:'Продукція TTS International',pIntro:'Вкажіть ім’я та прізвище, щоб відкрити відео.',first:'Ім’я',last:'Прізвище',open:'Відкрити відео',listTitle:'Позначте продукти, які вас цікавлять',listLead:'Можна вибирати просто під час перегляду. Кількість — кнопками − і +.',submit:'Надіслати вибір',resubmit:'Оновити вибір',sent:'Дякуємо! Ваш вибір надіслано, з вами зв’яжуться.',needOne:'Виберіть хоча б один продукт.',needName:'Вкажіть ім’я та прізвище.',bad:'Посилання недійсне',badLead:'Перевірте посилання або зверніться до того, хто його надіслав.'},
  ka:{title:'ვიდეო პროდუქციის შესახებ (მოდული 4)',lead:'გაუგზავნეთ ბმული ადამიანს, ვისაც პროდუქცია აინტერესებს. ის მიუთითებს სახელსა და გვარს, ნახავს ვიდეოს და მონიშნავს სასურველ პროდუქტებს რაოდენობით. ანგარიში გამოჩნდება ქვემოთ ცხრილში.',send:'ბმულის გაგზავნა',linkTitle:'ბმული პროდუქციის ვიდეოზე',once:'ბმული პირადია: ყოველი ადამიანისთვის კვლავ დააჭირეთ «ბმულის გაგზავნას».',msg:'ნახეთ ვიდეო TTS International-ის პროდუქციის შესახებ და მონიშნეთ, რაც გაინტერესებთ:',copy:'კოპირება',share:'გაზიარება',soon:'ვიდეო მალე დაემატება',wTitle:'ვინ უყურებს პროდუქციის ვიდეოს',wLead:'ყოველი გაგზავნილი ბმული: ვინ გახსნა, რამდენი ნახა და რომელი პროდუქტები აირჩია. თავისით ახლდება.',wSent:'გაგზავნილია',wWho:'ვინ',wWatched:'ნახვა',wPicks:'არჩეული პროდუქტები',wNot:'არ გაუხსნია',wOpened:'გახსნა',wFull:'ბოლომდე ნახა',wNoPick:'ჯერ არ აურჩევია',wEmpty:'ჯერ არ არის გაგზავნილი ბმულები.',wMore:'ყველას ჩვენება',wTotal:'სულ',pcs:'ც.',pTitle:'TTS International-ის პროდუქცია',pIntro:'ვიდეოს გასახსნელად მიუთითეთ სახელი და გვარი.',first:'სახელი',last:'გვარი',open:'ვიდეოს გახსნა',listTitle:'მონიშნეთ პროდუქტები, რომლებიც გაინტერესებთ',listLead:'შეგიძლიათ აირჩიოთ ნახვის დროსაც. რაოდენობა — ღილაკებით − და +.',submit:'არჩევანის გაგზავნა',resubmit:'არჩევანის განახლება',sent:'გმადლობთ! თქვენი არჩევანი გაიგზავნა, დაგიკავშირდებიან.',needOne:'აირჩიეთ ერთი პროდუქტი მაინც.',needName:'მიუთითეთ სახელი და გვარი.',bad:'ბმული არასწორია',badLead:'შეამოწმეთ ბმული ან მიმართეთ მას, ვინც გამოგიგზავნათ.'},
  uz:{title:'Mahsulotlar haqida video (4-modul)',lead:'Mahsulotlarga qiziqqan insonga havola yuboring. U ismi va familiyasini yozadi, videoni koʻradi va kerakli mahsulotlarni soni bilan belgilaydi. Hisobot quyidagi jadvalda paydo boʻladi.',send:'Havolani yuborish',linkTitle:'Mahsulotlar videosiga havola',once:'Havola shaxsiy: har bir inson uchun «Havolani yuborish» tugmasini qayta bosing.',msg:'TTS International mahsulotlari haqidagi videoni koʻring va sizni qiziqtirganlarini belgilang:',copy:'Nusxalash',share:'Ulashish',soon:'Video tez orada qoʻshiladi',wTitle:'Mahsulotlar videosini kim koʻrmoqda',wLead:'Yuborilgan har bir havola: kim ochdi, qancha koʻrdi va qaysi mahsulotlarni tanladi. Oʻzi yangilanadi.',wSent:'Yuborilgan',wWho:'Kim',wWatched:'Koʻrish',wPicks:'Tanlangan mahsulotlar',wNot:'ochmagan',wOpened:'ochgan',wFull:'oxirigacha koʻrgan',wNoPick:'hali tanlamagan',wEmpty:'Hali yuborilgan havola yoʻq.',wMore:'Hammasini koʻrsatish',wTotal:'Jami',pcs:'dona',pTitle:'TTS International mahsulotlari',pIntro:'Videoni ochish uchun ismingiz va familiyangizni yozing.',first:'Ism',last:'Familiya',open:'Videoni ochish',listTitle:'Sizni qiziqtirgan mahsulotlarni belgilang',listLead:'Koʻrish vaqtida ham tanlashingiz mumkin. Sonini − va + tugmalari bilan belgilang.',submit:'Tanlovni yuborish',resubmit:'Tanlovni yangilash',sent:'Rahmat! Tanlovingiz yuborildi, siz bilan bogʻlanishadi.',needOne:'Kamida bitta mahsulotni tanlang.',needName:'Ismingiz va familiyangizni yozing.',bad:'Havola yaroqsiz',badLead:'Havolani tekshiring yoki uni yuborgan insonga murojaat qiling.'},
  kk:{title:'Өнімдер туралы бейне (4-модуль)',lead:'Өнімдерге қызығатын адамға сілтеме жіберіңіз. Ол аты-жөнін жазып, бейнені көреді және қажетті өнімдерді санымен белгілейді. Есеп төмендегі кестеде пайда болады.',send:'Сілтеме жіберу',linkTitle:'Өнімдер бейнесіне сілтеме',once:'Сілтеме жеке: әр адам үшін «Сілтеме жіберу» батырмасын қайта басыңыз.',msg:'TTS International өнімдері туралы бейнені көріп, қызықтырғанын белгілеңіз:',copy:'Көшіру',share:'Бөлісу',soon:'Бейне жақында қосылады',wTitle:'Өнімдер бейнесін кім көріп жатыр',wLead:'Жіберілген әр сілтеме: кім ашты, қаншасын көрді және қай өнімдерді таңдады. Өзі жаңарады.',wSent:'Жіберілді',wWho:'Кім',wWatched:'Көру',wPicks:'Таңдалған өнімдер',wNot:'ашпаған',wOpened:'ашты',wFull:'соңына дейін көрді',wNoPick:'әлі таңдамаған',wEmpty:'Әзірге жіберілген сілтеме жоқ.',wMore:'Барлығын көрсету',wTotal:'Барлығы',pcs:'дана',pTitle:'TTS International өнімдері',pIntro:'Бейнені ашу үшін атыңыз бен тегіңізді жазыңыз.',first:'Аты',last:'Тегі',open:'Бейнені ашу',listTitle:'Сізді қызықтыратын өнімдерді белгілеңіз',listLead:'Көріп отырып та таңдауға болады. Санын − және + батырмаларымен көрсетіңіз.',submit:'Таңдауды жіберу',resubmit:'Таңдауды жаңарту',sent:'Рақмет! Таңдауыңыз жіберілді, сізбен хабарласады.',needOne:'Кемінде бір өнімді таңдаңыз.',needName:'Атыңыз бен тегіңізді жазыңыз.',bad:'Сілтеме жарамсыз',badLead:'Сілтемені тексеріңіз немесе оны жіберген адамға хабарласыңыз.'},
  mn:{title:'Бүтээгдэхүүний видео (4-р модуль)',lead:'Бүтээгдэхүүн сонирхож буй хүнд холбоос илгээгээрэй. Тэр нэр, овгоо бичээд видеог үзэж, хүссэн бүтээгдэхүүнээ тоо ширхэгтэй нь тэмдэглэнэ. Тайлан доорх хүснэгтэд гарна.',send:'Холбоос илгээх',linkTitle:'Бүтээгдэхүүний видеоны холбоос',once:'Холбоос хувийнх: хүн бүрт «Холбоос илгээх» товчийг дахин дарна уу.',msg:'TTS International-ийн бүтээгдэхүүний видеог үзээд сонирхсон зүйлээ тэмдэглээрэй:',copy:'Хуулах',share:'Хуваалцах',soon:'Видео удахгүй нэмэгдэнэ',wTitle:'Бүтээгдэхүүний видеог хэн үзэж байна',wLead:'Илгээсэн холбоос бүр: хэн нээсэн, хэр их үзсэн, ямар бүтээгдэхүүн сонгосон. Өөрөө шинэчлэгдэнэ.',wSent:'Илгээсэн',wWho:'Хэн',wWatched:'Үзсэн',wPicks:'Сонгосон бүтээгдэхүүн',wNot:'нээгээгүй',wOpened:'нээсэн',wFull:'эцэс хүртэл үзсэн',wNoPick:'одоохондоо сонгоогүй',wEmpty:'Одоогоор илгээсэн холбоос алга.',wMore:'Бүгдийг харуулах',wTotal:'Нийт',pcs:'ш',pTitle:'TTS International-ийн бүтээгдэхүүн',pIntro:'Видеог нээхийн тулд нэр, овгоо бичнэ үү.',first:'Нэр',last:'Овог',open:'Видеог нээх',listTitle:'Сонирхож буй бүтээгдэхүүнээ тэмдэглэнэ үү',listLead:'Үзэж байхдаа ч сонгож болно. Тоог − ба + товчоор заана.',submit:'Сонголтоо илгээх',resubmit:'Сонголтоо шинэчлэх',sent:'Баярлалаа! Таны сонголт илгээгдлээ, тантай холбогдоно.',needOne:'Дор хаяж нэг бүтээгдэхүүн сонгоно уу.',needName:'Нэр, овгоо бичнэ үү.',bad:'Холбоос хүчингүй',badLead:'Холбоосоо шалгах эсвэл илгээсэн хүнд хандана уу.'},
  ky:{title:'Өнүмдөр тууралуу видео (4-модуль)',lead:'Өнүмдөргө кызыккан адамга шилтеме жөнөтүңүз. Ал атын жана фамилиясын жазып, видеону көрөт жана керектүү өнүмдөрдү саны менен белгилейт. Отчёт төмөнкү таблицада пайда болот.',send:'Шилтеме жөнөтүү',linkTitle:'Өнүмдөр видеосуна шилтеме',once:'Шилтеме жеке: ар бир адам үчүн «Шилтеме жөнөтүү» баскычын кайра басыңыз.',msg:'TTS International өнүмдөрү тууралуу видеону көрүп, сизди кызыктырганын белгилеңиз:',copy:'Көчүрүү',share:'Бөлүшүү',soon:'Видео жакында кошулат',wTitle:'Өнүмдөр видеосун ким көрүп жатат',wLead:'Жөнөтүлгөн ар бир шилтеме: ким ачты, канчасын көрдү жана кайсы өнүмдөрдү тандады. Өзү жаңыланат.',wSent:'Жөнөтүлдү',wWho:'Ким',wWatched:'Көрүү',wPicks:'Тандалган өнүмдөр',wNot:'ачкан жок',wOpened:'ачты',wFull:'аягына чейин көрдү',wNoPick:'азырынча тандай элек',wEmpty:'Азырынча жөнөтүлгөн шилтеме жок.',wMore:'Баарын көрсөтүү',wTotal:'Бардыгы',pcs:'даана',pTitle:'TTS International өнүмдөрү',pIntro:'Видеону ачуу үчүн атыңызды жана фамилияңызды жазыңыз.',first:'Аты',last:'Фамилиясы',open:'Видеону ачуу',listTitle:'Сизди кызыктырган өнүмдөрдү белгилеңиз',listLead:'Көрүп жатканда да тандай аласыз. Санын − жана + баскычтары менен көрсөтүңүз.',submit:'Тандоону жөнөтүү',resubmit:'Тандоону жаңыртуу',sent:'Рахмат! Тандооңуз жөнөтүлдү, сиз менен байланышышат.',needOne:'Жок дегенде бир өнүм тандаңыз.',needName:'Атыңызды жана фамилияңызды жазыңыз.',bad:'Шилтеме жараксыз',badLead:'Шилтемени текшериңиз же аны жөнөткөн адамга кайрылыңыз.'}
};
const prodt=k=>(PROD_TX[state.lang]||PROD_TX.en)[k]??PROD_TX.ru[k];
const prodDesc=i=>(PROD_DESC[state.lang]||PROD_DESC.en)[i]||PROD_DESC.ru[i];
const prodName=k=>{ const p=PROD_ITEMS.find(x=>x[0]===k); return p?p[1]:k; };
function prodMedia(lang,cls){
  const v=reelSrc('m4',lang), c=reelPoster('m4',lang);
  if(v&&REEL_FILE.test(v)) return `<video class="prod-video ${cls||''}" controls playsinline preload="metadata" src="${esc(v)}"${c?` poster="${esc(c)}"`:''}></video>`;
  if(v) return `<a class="reel-empty prod-empty" href="${esc(v)}" target="_blank" rel="noopener">${c?`<img src="${esc(c)}" alt="">`:''}<span>▶ ${esc(reelt('open'))}</span></a>`;
  return `<div class="reel-empty prod-empty">${c?`<img src="${esc(c)}" alt="">`:''}<span>${esc(prodt('soon'))}</span></div>`;
}
// ---------------------------------------------------------------- the sender's home page
function renderProd(){
  return `<section class="card section prod"><h2>🛍 ${esc(prodt('title'))}</h2><div class="prod-home"><div class="prod-home-media">${prodMedia()}</div><div class="prod-home-side"><p class="muted small">${esc(prodt('lead'))}</p><button type="button" class="btn prod-send" onclick="prodSend()"${reelSrc('m4')?'':' disabled'}>🔗 ${esc(prodt('send'))}</button></div></div></section>${prodWatchHtml()}`;
}
async function prodSend(){
  if(!online) return toast(ui('resultsOnlineOnly'));
  let token;
  try{ token=(await callApi('product-links',{requestKey:uid(),lang:state.lang},deviceKey(activeMember()))).token; }
  catch(e){ return toast(ui(e.message==='restricted'?'testSender':(Object.hasOwn(uiText,e.message)?e.message:'serviceError'))); }
  prodAt=0; prodFetch();
  const url=livePage('#prod='+encodeURIComponent(token)), msg=prodt('msg')+' '+url;
  window.__prodShare={url,msg};
  showModal(prodt('linkTitle'),`<p class="muted small">${esc(prodt('once'))}</p><div class="linktext" data-preserve>${esc(url)}</div>`,
    `<button class="btn ghost" onclick="copyText(window.__prodShare.url)">${esc(prodt('copy'))}</button>`+
    (navigator.share?`<button class="btn ghost" onclick="navigator.share({text:window.__prodShare.msg}).catch(()=>{})">${esc(prodt('share'))}</button>`:'')+
    `<a class="btn" href="https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(prodt('msg'))}" target="_blank" rel="noopener">Telegram</a>`+
    `<a class="btn mint" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">WhatsApp</a>`);
}
// «Кто смотрит видео о продукции»: right under the video; refreshes itself every 20 s while the home page is open
let prodRows=null, prodAt=0, prodAllRows=false;
function prodWatchHtml(){
  if(!online) return '';
  if(prodRows===null) prodFetch();
  return `<section class="card section prod-watch"><h2>👁 ${esc(prodt('wTitle'))}</h2><p class="muted small">${esc(prodt('wLead'))}</p><div id="prod-watch-body">${prodRows===null?`<p class="muted small">${esc(ui('loading'))}</p>`:prodWatchBody()}</div></section>`;
}
function prodPicksHtml(p){
  const keys=PROD_ITEMS.map(x=>x[0]).filter(k=>p&&p[k]>0);
  if(!keys.length) return '';
  const total=keys.reduce((s,k)=>s+p[k],0);
  return `<ul class="prod-picks">${keys.map(k=>`<li><span>${esc(prodName(k))}</span><b>${p[k]} ${esc(prodt('pcs'))}</b></li>`).join('')}</ul><div class="prod-total">${esc(prodt('wTotal'))}: <b>${total} ${esc(prodt('pcs'))}</b></div>`;
}
function prodWatchBody(){
  const all=prodRows||[];
  if(!all.length) return `<div class="empty">${esc(prodt('wEmpty'))}</div>`;
  const rows=prodAllRows?all:all.slice(0,10);
  const when=s=>{ if(!s) return ''; const d=new Date(s); if(isNaN(d)) return ''; return rsDate(s)+`<span class="reel-time">${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}</span>`; };
  return `<div class="tablewrap"><table class="tabled reel-table prod-table"><thead><tr><th>${esc(prodt('wSent'))}</th><th>${esc(prodt('wWho'))}</th><th>${esc(prodt('wWatched'))}</th><th>${esc(prodt('wPicks'))}</th></tr></thead><tbody>${rows.map(r=>{
    const p=r.watchPct||0;
    const watch=!r.openedAt?`<span class="muted">${esc(prodt('wNot'))}</span>`:`<div class="reel-bar" title="${p}%"><div style="width:${Math.max(p,2)}%"></div></div><span class="reel-pct${p>=100?' full':''}">${p>=100?'✓ '+esc(prodt('wFull')):p?p+'%':esc(prodt('wOpened'))}</span>`;
    const picks=prodPicksHtml(r.picks);
    return `<tr><td class="reel-when">${when(r.createdAt)}</td><td>${r.name?`<b data-preserve>${esc(r.name)}</b>`:'<span class="muted">—</span>'}</td><td class="reel-watch-cell">${watch}</td><td>${picks?picks+`<div class="micro muted">${when(r.pickedAt)}</div>`:`<span class="muted">${esc(prodt('wNoPick'))}</span>`}</td></tr>`;}).join('')}</tbody></table></div>${!prodAllRows&&all.length>10?`<button type="button" class="btn ghost sm reel-more" onclick="prodAllRows=true;document.getElementById('prod-watch-body').innerHTML=prodWatchBody()">${esc(prodt('wMore'))} (${all.length})</button>`:''}`;
}
async function prodFetch(){
  if(!online||prodAt&&Date.now()-prodAt<5000) return;
  prodAt=Date.now();
  try{ prodRows=(await callApi('product-links',undefined,deviceKey(activeMember()))).rows||[]; }catch{ if(prodRows===null) prodRows=[]; }
  const box=document.getElementById('prod-watch-body'); if(box) box.innerHTML=prodWatchBody();
}
setInterval(()=>{ if(typeof state!=='undefined'&&state.active==='dashboard'&&document.visibilityState==='visible'&&document.getElementById('prod-watch-body')){ prodAt=0; prodFetch(); } },20000);

// ---------------------------------------------------------------- the person who opened #prod=<token>
let prodGuest=null;   // {token, named, picks, sent, busy}
function prodHashToken(){ try{ return new URLSearchParams(location.hash.slice(1)).get('prod')||''; }catch{ return ''; } }
function prodShell(inner,st){
  document.getElementById('overlay').innerHTML='';
  document.getElementById('app').innerHTML=`<div class="page-take"><div class="takebox prod-take" data-st="${esc(st||'')}"><div class="duo"><div class="brandicon" style="height:34px;width:34px">A</div><div class="micro muted">${esc(ui('academy'))}</div></div>${inner}</div></div>`;
}
async function prodPage(token){
  if(typeof reelLinkLang==='function') reelLinkLang();
  if(!prodGuest||prodGuest.token!==token){
    prodShell(`<p role="status">${esc(ui('loading'))}</p>`);
    let d;
    try{ const res=await fetch('/api/academy/product-link?token='+encodeURIComponent(token),{cache:'no-store',credentials:'same-origin',headers:{Accept:'application/json'}}); d=await res.json(); if(!res.ok) throw Error(d&&d.error||'x'); }
    catch{ return prodShell(`<h2>${esc(prodt('bad'))}</h2><p>${esc(prodt('badLead'))}</p>`); }
    prodGuest={token,named:!!d.named,picks:Object.assign({},d.picks||{}),sent:!!d.picked,busy:false};
  }
  // the page is already there (the site re-renders after sign-in checks etc.): keep it, the video goes on playing
  const st=(prodGuest.named?'v':'n')+':'+token, here=document.querySelector('.prod-take');
  if(here&&here.dataset.st===st) return;
  if(!prodGuest.named) return prodNameForm(st);
  if(!reelLessons(()=>{ if(prodHashToken()===token) prodPage(token); })) return prodShell(`<p role="status">${esc(ui('loading'))}</p>`);
  prodShell(`<h2 class="prod-title">${esc(prodt('pTitle'))}</h2><div class="prod-take-media">${prodMedia(state.lang)}</div>
    <h3 class="prod-list-title">${esc(prodt('listTitle'))}</h3><p class="muted small">${esc(prodt('listLead'))}</p>
    <div class="prod-grid">${PROD_ITEMS.map(([k,n,img],i)=>`<div class="prod-item" data-prod="${k}"><img src="${esc(PROD_IMG+img)}" alt="" loading="lazy"><div class="prod-info"><b>${esc(n)}</b><span class="micro muted">${esc(prodDesc(i))}</span></div><div class="prod-qty"><button type="button" class="pl-btn" aria-label="−" onclick="prodQty('${k}',-1)">−</button><output>${prodGuest.picks[k]||0}</output><button type="button" class="pl-btn" aria-label="+" onclick="prodQty('${k}',1)">+</button></div></div>`).join('')}</div>
    <div class="prod-foot"><div class="prod-sum" id="prod-sum"></div><button type="button" class="btn prod-submit" onclick="prodSubmit()">${esc(prodt(prodGuest.sent?'resubmit':'submit'))}</button><p class="prod-done" id="prod-done" role="status"${prodGuest.sent?'':' hidden'}>✓ ${esc(prodt('sent'))}</p></div>`,st);
  prodPaint(); prodTrack(token);
}
function prodNameForm(st){
  prodShell(`<h2 class="prod-title">${esc(prodt('pTitle'))}</h2><p>${esc(prodt('pIntro'))}</p><form class="prod-name" onsubmit="prodOpen(event)">
    <label class="field"><span>${esc(prodt('first'))} *</span><input name="first" autocomplete="given-name" maxlength="60" required></label>
    <label class="field"><span>${esc(prodt('last'))} *</span><input name="last" autocomplete="family-name" maxlength="60" required></label>
    <button type="submit" class="btn">▶ ${esc(prodt('open'))}</button></form>`,st);
}
async function prodOpen(e){
  e.preventDefault();
  const f=e.target, first=f.elements.first.value.trim(), last=f.elements.last.value.trim(), b=f.querySelector('[type=submit]');
  if(first.length<2||last.length<2) return toast(prodt('needName'));
  b.disabled=true;
  try{ await callApi('product-open',{token:prodGuest.token,firstName:first,lastName:last}); }
  catch(err){ b.disabled=false; return toast(ui(Object.hasOwn(uiText,err.message)?err.message:'serviceError')); }
  prodGuest.named=true; prodPage(prodGuest.token); window.scrollTo(0,0);
}
function prodQty(k,d){
  const n=Math.max(0,Math.min(99,(prodGuest.picks[k]||0)+d));
  if(n) prodGuest.picks[k]=n; else delete prodGuest.picks[k];
  prodPaint();
}
function prodPaint(){
  document.querySelectorAll('.prod-item').forEach(el=>{ const n=prodGuest.picks[el.dataset.prod]||0; el.classList.toggle('on',n>0); el.querySelector('output').textContent=n; });
  const total=Object.values(prodGuest.picks).reduce((s,n)=>s+n,0), sum=document.getElementById('prod-sum');
  if(sum) sum.textContent=total?prodt('wTotal')+': '+total+' '+prodt('pcs'):'';
}
async function prodSubmit(){
  if(prodGuest.busy) return;
  if(!Object.keys(prodGuest.picks).length) return toast(prodt('needOne'));
  prodGuest.busy=true;
  const b=document.querySelector('.prod-submit'); if(b) b.disabled=true;
  try{ await callApi('product-picks',{token:prodGuest.token,picks:prodGuest.picks}); prodGuest.sent=true; }
  catch(err){ toast(ui(Object.hasOwn(uiText,err.message)?err.message:'serviceError')); }
  prodGuest.busy=false;
  if(b){ b.disabled=false; b.textContent=prodt(prodGuest.sent?'resubmit':'submit'); }
  const done=document.getElementById('prod-done'); if(done&&prodGuest.sent){ done.hidden=false; toast('✓ '+prodt('sent')); }
}
function prodTrack(token){
  const v=document.querySelector('.prod-take video.prod-video');
  const send=(pct,last)=>{ try{ fetch('/api/academy/product-watch',{method:'POST',keepalive:!!last,credentials:'same-origin',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({token,pct})}).catch(()=>{}); }catch{} };
  if(!v||v._pt) return; v._pt=1;
  let best=0, sent=0;
  const pctNow=()=>v.duration&&isFinite(v.duration)?Math.min(100,Math.floor(v.currentTime/v.duration*100)):0;
  v.addEventListener('timeupdate',()=>{ const p=pctNow(); if(p>best) best=p; if(best>=sent+5||(best>=98&&sent<100)){ sent=best>=98?100:best; send(sent); } });
  v.addEventListener('ended',()=>{ best=100; if(sent<100){ sent=100; send(100); } });
  const flush=()=>{ if(best>sent){ sent=best; send(best,true); } };
  v.addEventListener('pause',flush); window.addEventListener('pagehide',flush);
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden') flush(); });
}
// #prod=… opens only this page: no sign-in screen, no cabinet; the cabinet's language stays as it was
const prodBaseRender=render;
render=function(...a){ const t=prodHashToken(); if(t) return prodPage(t); return prodBaseRender.apply(this,a); };
if(typeof bdApplyLang==='function'){ const prodBd=bdApplyLang; bdApplyLang=function(...a){ if(/^#prod=/.test(location.hash)&&uiLanguages.includes(REEL_LINK_LANG)) return; return prodBd(...a); }; }
