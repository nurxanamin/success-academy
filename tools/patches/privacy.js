
// ---- Privacy policy (10 languages) and the consent checkbox at registration ----
const PRIV_DATE='29.11.2026';
const PRIV={
ru:{title:'Политика конфиденциальности',upd:'Редакция от',agree:'Я прочитал(а) {link} и даю согласие на обработку моих персональных данных.',link:'Политику конфиденциальности',need:'Чтобы зарегистрироваться, отметьте согласие с Политикой конфиденциальности.',contactMail:'по адресу {email}',contactNone:'в администрацию Академии или к своему спонсору',back:'Назад',s:[
['1. Кто обрабатывает данные','Ваши данные обрабатывает {org} в онлайн-кабинете «Академия успеха» — системе обучения и работы с командой для партнёров.'],
['2. Какие данные мы собираем','Фамилия, имя, отчество, дата рождения, страна и город; телефон, WhatsApp и/или Telegram, электронная почта; по желанию — ссылки на соцсети и фото профиля. Пароль хранится только в зашифрованном виде. Также сохраняются: кто вас пригласил и кого пригласили вы, прогресс обучения и сертификат, результаты тестов, ваши заметки, список контактов и календарь, дата последнего входа и технические данные для защиты от подбора пароля.'],
['3. Зачем','Для регистрации и входа в кабинет; для обучения и выдачи сертификата; для работы партнёрской структуры; чтобы связаться с вами и поздравить с днём рождения; для безопасности кабинета.'],
['4. Кто видит ваши данные','Вы сами; ваш спонсор — данные, указанные при регистрации, и прогресс обучения людей, которых он пригласил лично; администрация Академии. Мы не продаём ваши данные и не передаём их третьим лицам, кроме случаев, предусмотренных законом, и компании, на серверах которой размещён сайт.'],
['5. Основание','Ваше согласие, которое вы даёте, отмечая галочку при регистрации. Согласие можно отозвать в любой момент.'],
['6. Сколько храним','Пока существует ваш кабинет. После удаления кабинета данные удаляются; в резервных копиях они исчезают в течение 14 дней.'],
['7. Защита','Сайт работает только по защищённому соединению (HTTPS), пароли хранятся в зашифрованном виде, доступ к данным есть только у администрации.'],
['8. Ваши права','Вы можете узнать, какие данные о вас хранятся, исправить их в разделе «Профиль», попросить удалить кабинет и данные или отозвать согласие. Для этого обратитесь {contact}.'],
['9. Память браузера','Сайт хранит в браузере только то, что нужно для работы: вход в кабинет и выбранный язык. Рекламных и следящих cookie нет.'],
['10. Возраст','Кабинет предназначен для лиц старше 18 лет.'],
['11. Изменения','Новая редакция публикуется на этой странице с указанием даты.']]},
en:{title:'Privacy Policy',upd:'Version of',agree:'I have read the {link} and agree to the processing of my personal data.',link:'Privacy Policy',need:'To register, please accept the Privacy Policy.',contactMail:'at {email}',contactNone:'the Academy administration or your sponsor',back:'Back',s:[
['1. Who processes your data','Your data is processed by {org} in the “Success Academy” online cabinet — a training and team system for partners.'],
['2. What we collect','Surname, first name, patronymic, date of birth, country and city; phone, WhatsApp and/or Telegram, e-mail; optionally social media links and a profile photo. Your password is stored only in encrypted form. We also keep who invited you and whom you invited, your training progress and certificate, test results, your notes, contact list and calendar, the date of your last sign-in and technical data that protects against password guessing.'],
['3. Why','To register you and let you sign in; for training and the certificate; for the partner structure to work; to contact you and wish you a happy birthday; to keep your cabinet secure.'],
['4. Who sees your data','You; your sponsor — the registration details and training progress of the people they personally invited; the Academy administration. We do not sell your data or pass it to third parties, except where the law requires it and the company whose servers host the site.'],
['5. Legal basis','Your consent, given by ticking the box at registration. You can withdraw it at any time.'],
['6. How long we keep it','As long as your cabinet exists. When the cabinet is deleted, the data is deleted; it disappears from backups within 14 days.'],
['7. Security','The site works only over a secure connection (HTTPS), passwords are encrypted, and only the administration has access to the data.'],
['8. Your rights','You can find out what data is kept about you, correct it in “Profile”, ask for your cabinet and data to be deleted, or withdraw your consent. Contact {contact}.'],
['9. Browser storage','The site keeps in your browser only what it needs to work: your sign-in and chosen language. No advertising or tracking cookies.'],
['10. Age','The cabinet is intended for persons over 18.'],
['11. Changes','A new version is published on this page with its date.']]},
az:{title:'Məxfilik siyasəti',upd:'Redaksiya tarixi',agree:'{link} ilə tanış oldum və şəxsi məlumatlarımın emalına razılıq verirəm.',link:'Məxfilik siyasəti',need:'Qeydiyyatdan keçmək üçün Məxfilik siyasəti ilə razılığı qeyd edin.',contactMail:'{email} ünvanına',contactNone:'Akademiya rəhbərliyinə və ya sponsorunuza',back:'Geri',s:[
['1. Məlumatları kim emal edir','Məlumatlarınızı {org} «Uğur Akademiyası» onlayn kabinetində — partnyorlar üçün təlim və komanda ilə iş sistemində emal edir.'],
['2. Hansı məlumatları toplayırıq','Soyad, ad, ata adı, doğum tarixi, ölkə və şəhər; telefon, WhatsApp və/və ya Telegram, e-poçt; istəyə görə sosial şəbəkə keçidləri və profil şəkli. Şifrə yalnız şifrələnmiş şəkildə saxlanılır. Həmçinin saxlanılır: sizi kim dəvət edib və siz kimi dəvət etmisiniz, təlim irəliləyişi və sertifikat, test nəticələri, qeydləriniz, əlaqələr siyahısı və təqvim, son giriş tarixi və şifrənin seçilməsindən qorunmaq üçün texniki məlumatlar.'],
['3. Nə üçün','Qeydiyyat və kabinetə giriş üçün; təlim və sertifikat üçün; partnyor strukturunun işləməsi üçün; sizinlə əlaqə saxlamaq və ad gününüzü təbrik etmək üçün; kabinetin təhlükəsizliyi üçün.'],
['4. Məlumatlarınızı kim görür','Siz özünüz; sponsorunuz — şəxsən dəvət etdiyi insanların qeydiyyat məlumatlarını və təlim irəliləyişini; Akademiya rəhbərliyi. Məlumatlarınızı satmırıq və üçüncü şəxslərə vermirik — qanunla nəzərdə tutulan hallar və saytın yerləşdiyi serverlərin şirkəti istisna olmaqla.'],
['5. Əsas','Qeydiyyat zamanı işarə qoymaqla verdiyiniz razılıq. Razılığı istənilən vaxt geri götürə bilərsiniz.'],
['6. Nə qədər saxlayırıq','Kabinetiniz mövcud olduqca. Kabinet silindikdə məlumatlar silinir; ehtiyat nüsxələrdən 14 gün ərzində yox olur.'],
['7. Qorunma','Sayt yalnız qorunan bağlantı (HTTPS) ilə işləyir, şifrələr şifrələnmiş saxlanılır, məlumatlara yalnız rəhbərliyin girişi var.'],
['8. Hüquqlarınız','Haqqınızda hansı məlumatların saxlandığını öyrənə, onları «Profil» bölməsində düzəldə, kabinetin və məlumatların silinməsini istəyə və ya razılığı geri götürə bilərsiniz. Bunun üçün {contact} müraciət edin.'],
['9. Brauzer yaddaşı','Sayt brauzerdə yalnız iş üçün lazım olanı saxlayır: kabinetə giriş və seçilmiş dil. Reklam və izləmə cookie-ləri yoxdur.'],
['10. Yaş','Kabinet 18 yaşdan yuxarı şəxslər üçündür.'],
['11. Dəyişikliklər','Yeni redaksiya tarixi göstərilməklə bu səhifədə dərc olunur.']]},
tr:{title:'Gizlilik Politikası',upd:'Sürüm tarihi',agree:'{link} metnini okudum ve kişisel verilerimin işlenmesine onay veriyorum.',link:'Gizlilik Politikası',need:'Kayıt olmak için Gizlilik Politikasını onaylayın.',contactMail:'{email} adresine',contactNone:'Akademi yönetimine veya sponsorunuza',back:'Geri',s:[
['1. Verileri kim işler','Verileriniz, {org} tarafından «Başarı Akademisi» çevrimiçi kabinesinde — ortaklar için eğitim ve ekip sisteminde işlenir.'],
['2. Hangi verileri topluyoruz','Soyadı, adı, baba adı, doğum tarihi, ülke ve şehir; telefon, WhatsApp ve/veya Telegram, e-posta; isteğe bağlı olarak sosyal medya bağlantıları ve profil fotoğrafı. Şifre yalnızca şifrelenmiş olarak saklanır. Ayrıca sizi kimin davet ettiği ve sizin kimi davet ettiğiniz, eğitim ilerlemesi ve sertifika, test sonuçları, notlarınız, kişi listesi ve takvim, son giriş tarihi ve şifre tahminine karşı koruma için teknik veriler saklanır.'],
['3. Neden','Kayıt ve kabineye giriş için; eğitim ve sertifika için; ortaklık yapısının çalışması için; sizinle iletişim kurmak ve doğum gününüzü kutlamak için; kabinenin güvenliği için.'],
['4. Verilerinizi kim görür','Siz; sponsorunuz — kişisel olarak davet ettiği kişilerin kayıt bilgilerini ve eğitim ilerlemesini; Akademi yönetimi. Verilerinizi satmayız ve üçüncü kişilere vermeyiz — yasanın gerektirdiği durumlar ve sitenin barındığı sunucu şirketi hariç.'],
['5. Hukuki dayanak','Kayıt sırasında kutuyu işaretleyerek verdiğiniz onay. Onayınızı istediğiniz zaman geri alabilirsiniz.'],
['6. Ne kadar saklıyoruz','Kabineniz var olduğu sürece. Kabine silindiğinde veriler silinir; yedeklerden 14 gün içinde kaybolur.'],
['7. Güvenlik','Site yalnızca güvenli bağlantı (HTTPS) ile çalışır, şifreler şifrelenmiş saklanır, verilere yalnızca yönetim erişebilir.'],
['8. Haklarınız','Hakkınızda hangi verilerin saklandığını öğrenebilir, «Profil» bölümünde düzeltebilir, kabine ve verilerin silinmesini isteyebilir veya onayınızı geri alabilirsiniz. Bunun için {contact} başvurun.'],
['9. Tarayıcı belleği','Site tarayıcıda yalnızca çalışması için gerekeni saklar: kabine girişi ve seçilen dil. Reklam veya takip çerezi yoktur.'],
['10. Yaş','Kabine 18 yaşından büyükler içindir.'],
['11. Değişiklikler','Yeni sürüm tarihiyle birlikte bu sayfada yayımlanır.']]},
uk:{title:'Політика конфіденційності',upd:'Редакція від',agree:'Я прочитав(ла) {link} і даю згоду на обробку моїх персональних даних.',link:'Політику конфіденційності',need:'Щоб зареєструватися, позначте згоду з Політикою конфіденційності.',contactMail:'за адресою {email}',contactNone:'до адміністрації Академії або до свого спонсора',back:'Назад',s:[
['1. Хто обробляє дані','Ваші дані обробляє {org} в онлайн-кабінеті «Академія успіху» — системі навчання та роботи з командою для партнерів.'],
['2. Які дані ми збираємо','Прізвище, ім’я, по батькові, дата народження, країна й місто; телефон, WhatsApp та/або Telegram, електронна пошта; за бажанням — посилання на соцмережі та фото профілю. Пароль зберігається лише в зашифрованому вигляді. Також зберігаються: хто вас запросив і кого запросили ви, прогрес навчання та сертифікат, результати тестів, ваші нотатки, список контактів і календар, дата останнього входу та технічні дані для захисту від підбору пароля.'],
['3. Навіщо','Для реєстрації та входу до кабінету; для навчання та видачі сертифіката; для роботи партнерської структури; щоб зв’язатися з вами й привітати з днем народження; для безпеки кабінету.'],
['4. Хто бачить ваші дані','Ви самі; ваш спонсор — дані реєстрації та прогрес навчання людей, яких він запросив особисто; адміністрація Академії. Ми не продаємо ваші дані й не передаємо їх третім особам, крім випадків, передбачених законом, і компанії, на серверах якої розміщено сайт.'],
['5. Підстава','Ваша згода, яку ви даєте, ставлячи позначку під час реєстрації. Згоду можна відкликати будь-коли.'],
['6. Скільки зберігаємо','Поки існує ваш кабінет. Після видалення кабінету дані видаляються; з резервних копій вони зникають протягом 14 днів.'],
['7. Захист','Сайт працює лише через захищене з’єднання (HTTPS), паролі зберігаються зашифрованими, доступ до даних має лише адміністрація.'],
['8. Ваші права','Ви можете дізнатися, які дані про вас зберігаються, виправити їх у розділі «Профіль», попросити видалити кабінет і дані або відкликати згоду. Для цього зверніться {contact}.'],
['9. Пам’ять браузера','Сайт зберігає в браузері лише необхідне для роботи: вхід до кабінету та обрану мову. Рекламних і стежувальних cookie немає.'],
['10. Вік','Кабінет призначений для осіб, старших за 18 років.'],
['11. Зміни','Нова редакція публікується на цій сторінці із зазначенням дати.']]},
ka:{title:'კონფიდენციალურობის პოლიტიკა',upd:'რედაქცია',agree:'გავეცანი {link} და ვეთანხმები ჩემი პერსონალური მონაცემების დამუშავებას.',link:'კონფიდენციალურობის პოლიტიკას',need:'რეგისტრაციისთვის მონიშნეთ თანხმობა კონფიდენციალურობის პოლიტიკაზე.',contactMail:'მისამართზე {email}',contactNone:'აკადემიის ადმინისტრაციას ან თქვენს სპონსორს',back:'უკან',s:[
['1. ვინ ამუშავებს მონაცემებს','თქვენს მონაცემებს ამუშავებს {org} ონლაინ-კაბინეტში «წარმატების აკადემია» — პარტნიორებისთვის სწავლისა და გუნდთან მუშაობის სისტემაში.'],
['2. რა მონაცემებს ვაგროვებთ','გვარი, სახელი, მამის სახელი, დაბადების თარიღი, ქვეყანა და ქალაქი; ტელეფონი, WhatsApp და/ან Telegram, ელფოსტა; სურვილისამებრ — სოციალური ქსელების ბმულები და პროფილის ფოტო. პაროლი ინახება მხოლოდ დაშიფრული სახით. ასევე ინახება: ვინ მოგიწვიათ და ვინ მოიწვიეთ თქვენ, სწავლის პროგრესი და სერტიფიკატი, ტესტების შედეგები, თქვენი შენიშვნები, კონტაქტების სია და კალენდარი, ბოლო შესვლის თარიღი და ტექნიკური მონაცემები პაროლის შერჩევისგან დასაცავად.'],
['3. რისთვის','რეგისტრაციისა და კაბინეტში შესვლისთვის; სწავლისა და სერტიფიკატისთვის; პარტნიორული სტრუქტურის მუშაობისთვის; თქვენთან დასაკავშირებლად და დაბადების დღის მისალოცად; კაბინეტის უსაფრთხოებისთვის.'],
['4. ვინ ხედავს თქვენს მონაცემებს','თქვენ; თქვენი სპონსორი — პირადად მოწვეული ადამიანების სარეგისტრაციო მონაცემებსა და სწავლის პროგრესს; აკადემიის ადმინისტრაცია. ჩვენ არ ვყიდით თქვენს მონაცემებს და არ გადავცემთ მესამე პირებს, გარდა კანონით გათვალისწინებული შემთხვევებისა და იმ კომპანიისა, რომლის სერვერებზეც საიტია განთავსებული.'],
['5. საფუძველი','თქვენი თანხმობა, რომელსაც რეგისტრაციისას ნიშნის დასმით იძლევით. თანხმობის გაუქმება ნებისმიერ დროს შეგიძლიათ.'],
['6. რამდენ ხანს ვინახავთ','სანამ თქვენი კაბინეტი არსებობს. კაბინეტის წაშლისას მონაცემები იშლება; სარეზერვო ასლებიდან ქრება 14 დღის განმავლობაში.'],
['7. დაცვა','საიტი მუშაობს მხოლოდ დაცული კავშირით (HTTPS), პაროლები ინახება დაშიფრულად, მონაცემებზე წვდომა მხოლოდ ადმინისტრაციას აქვს.'],
['8. თქვენი უფლებები','შეგიძლიათ გაიგოთ, რა მონაცემები ინახება თქვენ შესახებ, შეასწოროთ ისინი «პროფილში», მოითხოვოთ კაბინეტისა და მონაცემების წაშლა ან გააუქმოთ თანხმობა. ამისთვის მიმართეთ {contact}.'],
['9. ბრაუზერის მეხსიერება','საიტი ბრაუზერში ინახავს მხოლოდ მუშაობისთვის საჭიროს: კაბინეტში შესვლას და არჩეულ ენას. სარეკლამო და მეთვალყურე cookie არ არის.'],
['10. ასაკი','კაბინეტი განკუთვნილია 18 წელს გადაცილებული პირებისთვის.'],
['11. ცვლილებები','ახალი რედაქცია ქვეყნდება ამ გვერდზე თარიღის მითითებით.']]},
uz:{title:'Maxfiylik siyosati',upd:'Tahrir sanasi',agree:'{link} bilan tanishdim va shaxsiy maʼlumotlarimni qayta ishlashga roziman.',link:'Maxfiylik siyosati',need:'Roʻyxatdan oʻtish uchun Maxfiylik siyosatiga rozilikni belgilang.',contactMail:'{email} manziliga',contactNone:'Akademiya maʼmuriyatiga yoki homiyingizga',back:'Orqaga',s:[
['1. Maʼlumotlarni kim qayta ishlaydi','Maʼlumotlaringizni {org} «Muvaffaqiyat akademiyasi» onlayn kabinetida — hamkorlar uchun oʻqish va jamoa bilan ishlash tizimida qayta ishlaydi.'],
['2. Qanday maʼlumotlar toʻplanadi','Familiya, ism, otasining ismi, tugʻilgan sana, mamlakat va shahar; telefon, WhatsApp va/yoki Telegram, elektron pochta; xohishga koʻra ijtimoiy tarmoq havolalari va profil rasmi. Parol faqat shifrlangan holda saqlanadi. Shuningdek: sizni kim taklif qilgani va siz kimni taklif qilganingiz, oʻqish natijasi va sertifikat, test natijalari, eslatmalaringiz, kontaktlar roʻyxati va taqvim, oxirgi kirish sanasi hamda parolni tanlashdan himoya uchun texnik maʼlumotlar saqlanadi.'],
['3. Nima uchun','Roʻyxatdan oʻtish va kabinetga kirish uchun; oʻqish va sertifikat uchun; hamkorlik tuzilmasining ishlashi uchun; siz bilan bogʻlanish va tugʻilgan kuningiz bilan tabriklash uchun; kabinet xavfsizligi uchun.'],
['4. Maʼlumotlaringizni kim koʻradi','Siz; homiyingiz — u shaxsan taklif qilgan odamlarning roʻyxatdan oʻtish maʼlumotlari va oʻqish natijasini; Akademiya maʼmuriyati. Maʼlumotlaringizni sotmaymiz va uchinchi shaxslarga bermaymiz — qonunda nazarda tutilgan hollar va sayt joylashgan serverlar kompaniyasi bundan mustasno.'],
['5. Asos','Roʻyxatdan oʻtishda belgi qoʻyib bergan roziligingiz. Rozilikni istalgan vaqtda qaytarib olishingiz mumkin.'],
['6. Qancha saqlaymiz','Kabinetingiz mavjud ekan. Kabinet oʻchirilganda maʼlumotlar oʻchiriladi; zaxira nusxalardan 14 kun ichida yoʻqoladi.'],
['7. Himoya','Sayt faqat himoyalangan ulanish (HTTPS) orqali ishlaydi, parollar shifrlangan holda saqlanadi, maʼlumotlarga faqat maʼmuriyat kira oladi.'],
['8. Huquqlaringiz','Siz haqingizda qanday maʼlumotlar saqlanayotganini bilishingiz, ularni «Profil» boʻlimida tuzatishingiz, kabinet va maʼlumotlarni oʻchirishni soʻrashingiz yoki rozilikni qaytarib olishingiz mumkin. Buning uchun {contact} murojaat qiling.'],
['9. Brauzer xotirasi','Sayt brauzerda faqat ishlashi uchun kerakli narsani saqlaydi: kabinetga kirish va tanlangan til. Reklama va kuzatuv cookie-lari yoʻq.'],
['10. Yosh','Kabinet 18 yoshdan oshgan shaxslar uchun moʻljallangan.'],
['11. Oʻzgarishlar','Yangi tahrir sanasi koʻrsatilgan holda shu sahifada eʼlon qilinadi.']]},
kk:{title:'Құпиялылық саясаты',upd:'Редакция күні',agree:'{link} таныстым және дербес деректерімді өңдеуге келісім беремін.',link:'Құпиялылық саясатымен',need:'Тіркелу үшін Құпиялылық саясатына келісімді белгілеңіз.',contactMail:'{email} мекенжайына',contactNone:'Академия әкімшілігіне немесе демеушіңізге',back:'Артқа',s:[
['1. Деректерді кім өңдейді','Деректеріңізді {org} «Табыс академиясы» онлайн кабинетінде — серіктестерге арналған оқу және командамен жұмыс жүйесінде өңдейді.'],
['2. Қандай деректер жиналады','Тегі, аты, әкесінің аты, туған күні, ел мен қала; телефон, WhatsApp және/немесе Telegram, электрондық пошта; қалауыңыз бойынша әлеуметтік желі сілтемелері мен профиль фотосы. Құпиясөз тек шифрланған түрде сақталады. Сондай-ақ: сізді кім шақырғаны және сіз кімді шақырғаныңыз, оқу прогресі мен сертификат, тест нәтижелері, жазбаларыңыз, байланыстар тізімі мен күнтізбе, соңғы кіру күні және құпиясөзді іріктеуден қорғауға арналған техникалық деректер сақталады.'],
['3. Не үшін','Тіркелу және кабинетке кіру үшін; оқу және сертификат беру үшін; серіктестік құрылымның жұмысы үшін; сізбен байланысу және туған күніңізбен құттықтау үшін; кабинет қауіпсіздігі үшін.'],
['4. Деректеріңізді кім көреді','Сіз; демеушіңіз — өзі жеке шақырған адамдардың тіркелу деректері мен оқу прогресін; Академия әкімшілігі. Деректеріңізді сатпаймыз және үшінші тұлғаларға бермейміз — заңда көзделген жағдайлар мен сайт орналасқан серверлер компаниясынан басқа.'],
['5. Негіз','Тіркелу кезінде белгі қою арқылы берген келісіміңіз. Келісімді кез келген уақытта кері қайтара аласыз.'],
['6. Қанша уақыт сақтаймыз','Кабинетіңіз бар болғанша. Кабинет жойылғанда деректер жойылады; сақтық көшірмелерден 14 күн ішінде жоғалады.'],
['7. Қорғау','Сайт тек қорғалған байланыс (HTTPS) арқылы жұмыс істейді, құпиясөздер шифрланып сақталады, деректерге тек әкімшілік қол жеткізе алады.'],
['8. Құқықтарыңыз','Сіз туралы қандай деректер сақталатынын біле аласыз, оларды «Профиль» бөлімінде түзете аласыз, кабинет пен деректерді жоюды сұрай аласыз немесе келісімді кері қайтара аласыз. Ол үшін {contact} хабарласыңыз.'],
['9. Браузер жады','Сайт браузерде тек жұмысқа қажеттісін сақтайды: кабинетке кіру және таңдалған тіл. Жарнамалық және бақылау cookie жоқ.'],
['10. Жас','Кабинет 18 жастан асқан тұлғаларға арналған.'],
['11. Өзгерістер','Жаңа редакция күні көрсетіліп осы бетте жарияланады.']]},
mn:{title:'Нууцлалын бодлого',upd:'Хувилбарын огноо',agree:'Би {link} уншиж, хувийн мэдээллээ боловсруулахыг зөвшөөрч байна.',link:'Нууцлалын бодлогыг',need:'Бүртгүүлэхийн тулд Нууцлалын бодлогыг зөвшөөрнө үү.',contactMail:'{email} хаягаар',contactNone:'Академийн удирдлага эсвэл ивээн тэтгэгчдээ',back:'Буцах',s:[
['1. Мэдээллийг хэн боловсруулдаг вэ','Таны мэдээллийг {org} «Амжилтын академи» онлайн кабинетэд — түншүүдэд зориулсан сургалт, багийн ажлын системд боловсруулна.'],
['2. Ямар мэдээлэл цуглуулдаг вэ','Овог, нэр, эцгийн нэр, төрсөн огноо, улс, хот; утас, WhatsApp болон/эсвэл Telegram, имэйл; хүсвэл сошиал сүлжээний холбоос, профайл зураг. Нууц үгийг зөвхөн шифрлэгдсэн хэлбэрээр хадгална. Мөн таныг хэн урьсан, та хэнийг урьсан, сургалтын ахиц, гэрчилгээ, тестийн үр дүн, таны тэмдэглэл, холбоо барих жагсаалт, хуанли, сүүлд нэвтэрсэн огноо, нууц үг таахаас хамгаалах техникийн мэдээллийг хадгална.'],
['3. Юуны тулд','Бүртгэл, кабинетэд нэвтрэхэд; сургалт, гэрчилгээ олгоход; түншлэлийн бүтэц ажиллахад; тантай холбогдож, төрсөн өдрөөр тань мэндчилэхэд; кабинетын аюулгүй байдалд.'],
['4. Таны мэдээллийг хэн хардаг вэ','Та өөрөө; таны ивээн тэтгэгч — биечлэн урьсан хүмүүсийнхээ бүртгэлийн мэдээлэл, сургалтын ахицыг; Академийн удирдлага. Бид таны мэдээллийг худалдахгүй, гуравдагч этгээдэд дамжуулахгүй — хуульд заасан тохиолдол болон сайт байрлах серверийн компаниас бусад.'],
['5. Үндэслэл','Бүртгүүлэхдээ тэмдэг тавьж өгсөн таны зөвшөөрөл. Зөвшөөрлөө хүссэн үедээ цуцалж болно.'],
['6. Хэр удаан хадгалах вэ','Таны кабинет байгаа хугацаанд. Кабинет устгагдвал мэдээлэл устна; нөөц хуулбараас 14 хоногийн дотор алга болно.'],
['7. Хамгаалалт','Сайт зөвхөн хамгаалагдсан холболтоор (HTTPS) ажиллана, нууц үгийг шифрлэн хадгална, мэдээлэлд зөвхөн удирдлага хандана.'],
['8. Таны эрх','Таны тухай ямар мэдээлэл хадгалагдаж байгааг мэдэх, «Профайл» хэсэгт засах, кабинет болон мэдээллээ устгуулах эсвэл зөвшөөрлөө цуцлах боломжтой. Үүний тулд {contact} хандана уу.'],
['9. Хөтчийн санах ой','Сайт хөтөчид зөвхөн ажиллахад шаардлагатайг хадгална: кабинетэд нэвтрэлт, сонгосон хэл. Сурталчилгааны болон хянах cookie байхгүй.'],
['10. Нас','Кабинет 18-аас дээш насны хүмүүст зориулагдсан.'],
['11. Өөрчлөлт','Шинэ хувилбарыг огнооны хамт энэ хуудсанд нийтэлнэ.']]},
ky:{title:'Купуялуулук саясаты',upd:'Редакция күнү',agree:'Мен {link} тааныштым жана жеке маалыматтарымды иштетүүгө макулдугумду берем.',link:'Купуялуулук саясаты менен',need:'Катталуу үчүн Купуялуулук саясатына макулдукту белгилеңиз.',contactMail:'{email} дарегине',contactNone:'Академиянын администрациясына же демөөрчүңүзгө',back:'Артка',s:[
['1. Маалыматтарды ким иштетет','Маалыматтарыңызды {org} «Ийгилик академиясы» онлайн кабинетинде — өнөктөштөр үчүн окуу жана команда менен иштөө системасында иштетет.'],
['2. Кандай маалыматтар чогултулат','Фамилия, аты, атасынын аты, туулган күнү, өлкө жана шаар; телефон, WhatsApp жана/же Telegram, электрондук почта; каалооңуз боюнча социалдык тармак шилтемелери жана профиль сүрөтү. Сырсөз шифрленген түрдө гана сакталат. Ошондой эле: сизди ким чакырганы жана сиз кимди чакырганыңыз, окуу прогресси жана сертификат, тест жыйынтыктары, эскертмелериңиз, байланыштар тизмеси жана календарь, акыркы кирүү күнү жана сырсөздү тандоодон коргоо үчүн техникалык маалыматтар сакталат.'],
['3. Эмне үчүн','Катталуу жана кабинетке кирүү үчүн; окуу жана сертификат берүү үчүн; өнөктөштүк түзүмдүн иштеши үчүн; сиз менен байланышуу жана туулган күнүңүз менен куттуктоо үчүн; кабинеттин коопсуздугу үчүн.'],
['4. Маалыматтарыңызды ким көрөт','Сиз; демөөрчүңүз — өзү жеке чакырган адамдардын катталуу маалыматтарын жана окуу прогрессин; Академиянын администрациясы. Маалыматтарыңызды сатпайбыз жана үчүнчү жактарга бербейбиз — мыйзамда каралган учурлар жана сайт жайгашкан серверлердин компаниясы гана өзгөчө.'],
['5. Негиз','Катталууда белги коюу менен берген макулдугуңуз. Макулдукту каалаган убакта кайтарып ала аласыз.'],
['6. Канча убакыт сактайбыз','Кабинетиңиз бар болгонго чейин. Кабинет өчүрүлгөндө маалыматтар өчүрүлөт; камдык көчүрмөлөрдөн 14 күндүн ичинде жоголот.'],
['7. Коргоо','Сайт корголгон байланыш (HTTPS) аркылуу гана иштейт, сырсөздөр шифрленип сакталат, маалыматтарга администрация гана кире алат.'],
['8. Укуктарыңыз','Сиз жөнүндө кандай маалыматтар сакталарын биле аласыз, аларды «Профиль» бөлүмүндө оңдой аласыз, кабинетти жана маалыматтарды өчүрүүнү сурай аласыз же макулдукту кайтарып ала аласыз. Ал үчүн {contact} кайрылыңыз.'],
['9. Браузер эс тутуму','Сайт браузерде иштөө үчүн керектүүнү гана сактайт: кабинетке кирүү жана тандалган тил. Жарнамалык жана көзөмөлдөөчү cookie жок.'],
['10. Жаш','Кабинет 18 жаштан өткөн адамдар үчүн арналган.'],
['11. Өзгөртүүлөр','Жаңы редакция күнү көрсөтүлүп ушул бетте жарыяланат.']]}
};
function privLang(lang){ return PRIV[lang]?lang:'en'; }
function privT(lang){ return PRIV[privLang(lang)]; }
function privFill(text,P){
  const org=(window.ACADEMY_CONFIG&&window.ACADEMY_CONFIG.orgName)||ui('academy');
  const mail=window.ACADEMY_CONFIG&&window.ACADEMY_CONFIG.privacyEmail;
  const contact=mail?P.contactMail.replace('{email}',mail):P.contactNone;
  return esc(text).replace('{org}',`<b>${esc(org)}</b>`).replace('{contact}',mail?P.contactMail.replace('{email}',`<a href="mailto:${esc(mail)}">${esc(mail)}</a>`):esc(contact));
}
function privacyHtml(lang){
  const P=privT(lang);
  return `<div class="priv" lang="${privLang(lang)}"><p class="muted small">${esc(P.upd)} ${PRIV_DATE}</p>${P.s.map(([h,t])=>`<h3>${esc(h)}</h3><p>${privFill(t,P)}</p>`).join('')}</div>`;
}
// the language of the country chosen in the registration form (else the site language, else English)
function privFormLang(){
  const c=document.querySelector('#registration-form [name=country]')?.value;
  const l=c&&typeof bdCountryLang==='function'?bdCountryLang(c):'';
  return PRIV[l]?l:privLang(state.lang);
}
function privOpen(lang){ const l=lang||privFormLang(); showModal(privT(l).title,privacyHtml(l)); }
function privacyPage(){
  const l=privLang(new URLSearchParams(location.hash.slice(1)).get('lang')||state.lang);
  registerShell(`<h1>${esc(privT(l).title)}</h1>${privacyHtml(l)}<button type="button" class="btn ghost" onclick="history.length>1?history.back():(location.hash='')">← ${esc(privT(l).back)}</button>`);
}
function privConsentField(){
  const P=privT(state.lang), checked=web.draft&&web.draft.values&&web.draft.values.consent?'checked':'';
  const label=esc(P.agree).replace('{link}',`<a href="#" onclick="event.preventDefault();privOpen()">${esc(P.link)}</a>`);
  return `<label class="priv-consent"><input type="checkbox" name="consent" value="1" required ${checked}><span>${label}</span></label>`;
}
function privCheck(values,form,err){
  if(!form.querySelector('[name=consent]')?.checked){ err.textContent=privT(state.lang).need; form.querySelector('[name=consent]')?.focus(); return false; }
  values.consent=true; values.consentLang=privFormLang(); return true;
}
Object.assign(uiText,{consentRequired:['Чтобы зарегистрироваться, отметьте согласие с Политикой конфиденциальности.','Qeydiyyatdan keçmək üçün Məxfilik siyasəti ilə razılığı qeyd edin.','To register, please accept the Privacy Policy.','Kayıt olmak için Gizlilik Politikasını onaylayın.']});
