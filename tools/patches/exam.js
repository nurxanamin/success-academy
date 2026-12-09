// ---- The final exam, the order of the first viewing, the invitation line on top of every page ----
const EX_TX={
 ru:{invite:'Есть надёжный бизнес с удобной системой работы и достойным доходом. Могу показать. Когда у тебя будет час свободного времени?',
  invite2:'Есть надёжный бизнес с удобной системой работы и возможностью выйти на достойный доход. Сейчас идёт отбор новых партнёров. Он проходит в два этапа. Сначала ты отвечаешь на четыре вопроса теста на соответствие. Далее, если наберёшь проходной балл, тебя пригласят на собеседование. Могу отправить тебе ссылку на тест. Тебе это интересно?',
  invite3:'Я начал продуктовый сетевой бизнес. Особенно мне нравится наша система «Академия успеха» — с ней удобно работать полностью онлайн. Хочу показать тебе, как она устроена, и услышать твоё мнение. Когда у тебя будет свободный час?',invite3Note:'Как пример обращения к третьему лицу',
  inviteHint:'Приглашая кандидата на бизнес-собеседование, вы можете использовать примеры ниже или составить своё предложение на основе трёх фактов. Главное — донести до кандидата три факта: бизнес надёжный, система работы удобная, доход достойный.',
  warn:'Внимательно слушайте учебные материалы. В конце обучения вы сдадите экзамен и получите сертификат, подтверждающий ваш статус.',
  title:'Экзамен',sub:'Проверка знаний · {0} вопросов · проходной балл — {1}',start:'Пройти экзамен',retry:'Пройти экзамен ещё раз',
  answers:'Правильные ответы',myCert:'Мой сертификат',passedLine:'Экзамен сдан: {0} из {1}',lastLine:'Последний результат: {0} из {1}. Нужно минимум {2}.',
  lockedLine:'Экзамен откроется после просмотра всех уроков: {0} из {1}.',
  order:'Смотрите уроки строго по порядку. Следующий урок: «{0}».',
  orderIntro:'Перед экзаменом пройдите повторно 4 вводных обучения: «Финансовая грамотность», «Презентация», «Условия старта бизнеса» и «Итоговая встреча». Начните с «{0}».',
  examLocked:'Экзамен откроется, когда вы просмотрите все уроки по порядку. Следующий урок: «{0}».',
  q:'Вопрос {0} из {1}',back:'← Назад',next:'Далее →',finish:'Завершить экзамен',answered:'Отвечено: {0} из {1}',sending:'Проверяем ответы…',
  failTitle:'Экзамен не сдан',failText:'Вы набрали {0} из {1}. Для сдачи нужно минимум {2} баллов, поэтому рекомендуем пройти обучение заново — все уроки открыты, их можно смотреть в любом порядке и перематывать. Затем сдайте экзамен ещё раз.',
  toLessons:'К урокам',passText:'Вы набрали {0} из {1}. Ваша реферальная ссылка открыта, а в разделе «Экзамен» доступны правильные ответы.',
  reviewTitle:'Правильные ответы экзамена',reviewLead:'Правильный ответ отмечен бирюзовым кружком. Если вы ответили иначе, ваш ответ отмечен красным.',
  yours:'ваш ответ',why:'Пояснение',close:'Закрыть',error:'Не удалось связаться с сервером. Попробуйте ещё раз.',
  linkExam:'Все уроки просмотрены. Сдайте экзамен (минимум {0} из {1}) — и ваша реферальная ссылка откроется.'},
 az:{invite:'Rahat iş sistemi və yaxşı gəlir imkanı olan etibarlı biznes var. Sənə göstərə bilərəm. Nə vaxt bir saat boş vaxtın olar?',
  invite2:'Rahat iş sistemi və layiqli gəlir əldə etmək imkanı olan etibarlı biznes var. Hazırda yeni tərəfdaşların seçimi gedir. Seçim iki mərhələdə keçir. Əvvəlcə uyğunluq testinin dörd sualına cavab verirsən. Sonra keçid balını toplasan, səni müsahibəyə dəvət edəcəklər. Sənə testin linkini göndərə bilərəm. Bu sənə maraqlıdır?',
  invite3:'Məhsul üzrə şəbəkə biznesinə başlamışam. Xüsusilə «Uğur Akademiyası» sistemimiz xoşuma gəlir — onunla tamamilə onlayn işləmək rahatdır. Sənə onun necə qurulduğunu göstərmək və fikrini eşitmək istəyirəm. Nə vaxt bir saat boş vaxtın olar?',invite3Note:'Üçüncü şəxsə müraciət nümunəsi kimi',
  inviteHint:'Namizədi biznes müsahibəsinə dəvət edərkən aşağıdakı nümunələrdən istifadə edə və ya üç fakt əsasında öz təklifinizi qura bilərsiniz. Əsas odur ki, namizədə üç faktı çatdırasınız: biznes etibarlıdır, iş sistemi rahatdır, gəlir layiqlidir.',
  warn:'Tədris materiallarını diqqətlə dinləyin. Təlimin sonunda imtahan verəcək və statusunuzu təsdiq edən sertifikat alacaqsınız.',
  title:'İmtahan',sub:'Biliklərin yoxlanması · {0} sual · keçid balı — {1}',start:'İmtahan ver',retry:'İmtahanı yenidən ver',
  answers:'Düzgün cavablar',myCert:'Sertifikatım',passedLine:'İmtahan keçildi: {0} / {1}',lastLine:'Son nəticə: {0} / {1}. Ən azı {2} lazımdır.',
  lockedLine:'İmtahan bütün dərslərə baxdıqdan sonra açılacaq: {0} / {1}.',
  order:'Dərslərə ciddi ardıcıllıqla baxın. Növbəti dərs: «{0}».',
  orderIntro:'İmtahandan əvvəl 4 giriş təlimini yenidən keçin: Maliyyə savadlılığı, Təqdimat, Biznesə başlama şərtləri və Yekun görüş. «{0}» ilə başlayın.',
  examLocked:'İmtahan bütün dərslərə ardıcıllıqla baxdıqdan sonra açılacaq. Növbəti dərs: «{0}».',
  q:'Sual {0} / {1}',back:'← Geri',next:'İrəli →',finish:'İmtahanı bitir',answered:'Cavablandırılıb: {0} / {1}',sending:'Cavablar yoxlanılır…',
  failTitle:'İmtahan keçilmədi',failText:'Siz {1} baldan {0} bal topladınız. Keçmək üçün ən azı {2} bal lazımdır, buna görə təlimi yenidən keçməyi tövsiyə edirik — bütün dərslər açıqdır, onlara istənilən ardıcıllıqla baxmaq və irəli çəkmək olar. Sonra imtahanı yenidən verin.',
  toLessons:'Dərslərə',passText:'Siz {1} baldan {0} bal topladınız. Referal keçidiniz açıldı, «İmtahan» bölməsində isə düzgün cavablar mövcuddur.',
  reviewTitle:'İmtahanın düzgün cavabları',reviewLead:'Düzgün cavab firuzəyi dairə ilə qeyd olunub. Fərqli cavab vermisinizsə, cavabınız qırmızı ilə qeyd olunub.',
  yours:'sizin cavabınız',why:'İzah',close:'Bağla',error:'Serverlə əlaqə alınmadı. Yenidən cəhd edin.',
  linkExam:'Bütün dərslərə baxdınız. İmtahanı verin ({1} baldan ən azı {0}) — referal keçidiniz açılacaq.'},
 en:{invite:'There’s a reliable business with a straightforward way of working and the opportunity to earn a good income. I can show you. When would you have an hour free?',
  invite2:'There’s a reliable business with a convenient way of working and the opportunity to reach a decent income. New partners are being selected right now. The selection has two stages. First, you answer the four questions of a suitability test. Then, if you reach the pass mark, you’ll be invited to an interview. I can send you the link to the test. Are you interested?',
  invite3:'I’ve started a product-based network business. What I especially like is our “Success Academy” system — it makes it easy to work completely online. I’d like to show you how it works and hear what you think. When will you have a free hour?',invite3Note:'As an example of addressing a third person',
  inviteHint:'When inviting a candidate to a business interview, you can use the examples below or build your own invitation on three facts. The main thing is to get three facts across to the candidate: the business is reliable, the way of working is convenient, the income is decent.',
  warn:'Listen to the training materials carefully. At the end of the course you will take an exam and receive a certificate confirming your status.',
  title:'Exam',sub:'Knowledge check · {0} questions · pass mark {1}',start:'Take the exam',retry:'Take the exam again',
  answers:'Correct answers',myCert:'My certificate',passedLine:'Exam passed: {0} of {1}',lastLine:'Last result: {0} of {1}. At least {2} is needed.',
  lockedLine:'The exam opens after you watch all lessons: {0} of {1}.',
  order:'Please watch the lessons strictly in order. Next lesson: “{0}”.',
  orderIntro:'Before the exam, watch the 4 intro lessons again: Financial literacy, Presentation, Conditions for starting the business and Final meeting. Start with “{0}”.',
  examLocked:'The exam opens once you have watched all lessons in order. Next lesson: “{0}”.',
  q:'Question {0} of {1}',back:'← Back',next:'Next →',finish:'Finish the exam',answered:'Answered: {0} of {1}',sending:'Checking your answers…',
  failTitle:'Exam not passed',failText:'You scored {0} of {1}. At least {2} points are needed to pass, so we recommend going through the training again — all lessons are open now, in any order and with rewinding. Then take the exam again.',
  toLessons:'To the lessons',passText:'You scored {0} of {1}. Your referral link is open, and the correct answers are available in the Exam section.',
  reviewTitle:'Exam — correct answers',reviewLead:'The correct answer is marked with a teal circle. If you answered differently, your answer is marked in red.',
  yours:'your answer',why:'Explanation',close:'Close',error:'Could not reach the server. Please try again.',
  linkExam:'You have watched all lessons. Pass the exam (at least {0} of {1}) and your referral link opens.'},
 tr:{invite:'Çalışma sistemi kolay, iyi gelir sağlayan güvenilir bir iş var. İstersen sana gösterebilirim. Bir saatini ne zaman ayırabilirsin?',
  invite2:'Rahat bir çalışma sistemi olan ve iyi bir gelire ulaşma imkânı sunan güvenilir bir iş var. Şu anda yeni ortak seçimi yapılıyor. Seçim iki aşamada gerçekleşiyor. Önce uygunluk testinin dört sorusunu yanıtlıyorsun. Ardından geçme puanını alırsan seni görüşmeye davet edecekler. Sana testin linkini gönderebilirim. İlgini çeker mi?',
  invite3:'Ürün odaklı bir ağ pazarlama işine başladım. Özellikle «Başarı Akademisi» sistemimizi çok seviyorum — onunla tamamen online çalışmak çok rahat. Sana nasıl işlediğini göstermek ve fikrini duymak istiyorum. Bir saatlik boş vaktin ne zaman olur?',invite3Note:'Üçüncü bir kişiye hitap örneği olarak',
  inviteHint:'Adayı iş görüşmesine davet ederken aşağıdaki örnekleri kullanabilir ya da üç gerçeğe dayanarak kendi davetinizi oluşturabilirsiniz. Önemli olan adaya üç gerçeği iletmektir: iş güvenilir, çalışma sistemi kolay, gelir tatmin edici.',
  warn:'Eğitim materyallerini dikkatle dinleyin. Eğitimin sonunda sınava girecek ve statünüzü onaylayan bir sertifika alacaksınız.',
  title:'Sınav',sub:'Bilgi değerlendirmesi · {0} soru · geçme puanı {1}',start:'Sınava gir',retry:'Sınava yeniden gir',
  answers:'Doğru cevaplar',myCert:'Sertifikam',passedLine:'Sınav geçildi: {0} / {1}',lastLine:'Son sonuç: {0} / {1}. En az {2} gerekli.',
  lockedLine:'Sınav tüm dersler izlendikten sonra açılır: {0} / {1}.',
  order:'Dersleri kesinlikle sırayla izleyin. Sıradaki ders: «{0}».',
  orderIntro:'Sınavdan önce 4 giriş eğitimini yeniden izleyin: Finansal okuryazarlık, Sunum, İşe başlama koşulları ve Son görüşme. «{0}» ile başlayın.',
  examLocked:'Sınav, tüm dersleri sırayla izlediğinizde açılır. Sıradaki ders: «{0}».',
  q:'Soru {0} / {1}',back:'← Geri',next:'İleri →',finish:'Sınavı bitir',answered:'Cevaplanan: {0} / {1}',sending:'Cevaplar kontrol ediliyor…',
  failTitle:'Sınav geçilmedi',failText:'{1} puan üzerinden {0} puan aldınız. Geçmek için en az {2} puan gerekir; bu yüzden eğitimi yeniden gözden geçirmenizi öneririz — tüm dersler artık açık, istediğiniz sırayla izleyip ileri sarabilirsiniz. Sonra sınava yeniden girin.',
  toLessons:'Derslere',passText:'{1} puan üzerinden {0} puan aldınız. Referans bağlantınız açıldı; «Sınav» bölümünde doğru cevaplar görülebilir.',
  reviewTitle:'Sınavın doğru cevapları',reviewLead:'Doğru cevap turkuaz bir daireyle işaretlendi. Farklı cevap verdiyseniz cevabınız kırmızıyla işaretlendi.',
  yours:'sizin cevabınız',why:'Açıklama',close:'Kapat',error:'Sunucuya ulaşılamadı. Lütfen yeniden deneyin.',
  linkExam:'Tüm dersleri izlediniz. Sınavı geçin ({1} üzerinden en az {0}) — referans bağlantınız açılacak.'},
 uk:{invite:'Є надійний бізнес зі зручною системою роботи й гідним доходом. Можу показати. Коли в тебе буде година вільного часу?',
  invite2:'Є надійний бізнес зі зручною системою роботи та можливістю вийти на гідний дохід. Зараз триває відбір нових партнерів. Він проходить у два етапи. Спочатку ти відповідаєш на чотири запитання тесту на відповідність. Далі, якщо набереш прохідний бал, тебе запросять на співбесіду. Можу надіслати тобі посилання на тест. Тобі це цікаво?',
  invite3:'Я почав продуктовий мережевий бізнес. Особливо мені подобається наша система «Академія успіху» — з нею зручно працювати повністю онлайн. Хочу показати тобі, як вона влаштована, і почути твою думку. Коли в тебе буде вільна година?',invite3Note:'Як приклад звернення до третьої особи',
  inviteHint:'Запрошуючи кандидата на бізнес-співбесіду, ви можете використати приклади нижче або скласти власну пропозицію на основі трьох фактів. Головне — донести до кандидата три факти: бізнес надійний, система роботи зручна, дохід гідний.',
  warn:'Уважно слухайте навчальні матеріали. Наприкінці навчання ви складете іспит і отримаєте сертифікат, що підтверджує ваш статус.',
  title:'Іспит',sub:'Перевірка знань · {0} запитань · прохідний бал — {1}',start:'Скласти іспит',retry:'Скласти іспит ще раз',
  answers:'Правильні відповіді',myCert:'Мій сертифікат',passedLine:'Іспит складено: {0} з {1}',lastLine:'Останній результат: {0} з {1}. Потрібно щонайменше {2}.',
  lockedLine:'Іспит відкриється після перегляду всіх уроків: {0} з {1}.',
  order:'Дивіться уроки суворо по черзі. Наступний урок: «{0}».',
  orderIntro:'Перед іспитом пройдіть повторно 4 вступні навчання: Фінансова грамотність, Презентація, Умови старту бізнесу та Підсумкова зустріч. Почніть із «{0}».',
  examLocked:'Іспит відкриється, коли ви переглянете всі уроки по черзі. Наступний урок: «{0}».',
  q:'Запитання {0} з {1}',back:'← Назад',next:'Далі →',finish:'Завершити іспит',answered:'Відповіли: {0} з {1}',sending:'Перевіряємо відповіді…',
  failTitle:'Іспит не складено',failText:'Ви набрали {0} з {1}. Щоб скласти іспит, потрібно щонайменше {2} балів, тому радимо пройти навчання заново — усі уроки відкриті, їх можна дивитися в будь-якому порядку й перемотувати. Потім складіть іспит ще раз.',
  toLessons:'До уроків',passText:'Ви набрали {0} з {1}. Ваше реферальне посилання відкрито, а в розділі «Іспит» доступні правильні відповіді.',
  reviewTitle:'Правильні відповіді іспиту',reviewLead:'Правильну відповідь позначено бірюзовим кружечком. Якщо ви відповіли інакше, вашу відповідь позначено червоним.',
  yours:'ваша відповідь',why:'Пояснення',close:'Закрити',error:'Не вдалося зв’язатися із сервером. Спробуйте ще раз.',
  linkExam:'Усі уроки переглянуто. Складіть іспит (щонайменше {0} з {1}) — і ваше реферальне посилання відкриється.'},
 ka:{invite:'არის საიმედო ბიზნესი, მუშაობის მოსახერხებელი სისტემითა და ღირსეული შემოსავლით. შემიძლია გაჩვენო. როდის გექნება ერთი საათი თავისუფალი?',
  invite2:'არის საიმედო ბიზნესი მოხერხებული სამუშაო სისტემით და ღირსეული შემოსავლის მიღწევის შესაძლებლობით. ახლა მიმდინარეობს ახალი პარტნიორების შერჩევა. შერჩევა ორ ეტაპად ტარდება. ჯერ შესაბამისობის ტესტის ოთხ კითხვას პასუხობ. შემდეგ, თუ გამსვლელ ქულას დააგროვებ, გასაუბრებაზე მოგიწვევენ. შემიძლია ტესტის ბმული გამოგიგზავნო. გაინტერესებს?',
  invite3:'პროდუქტზე დაფუძნებული ქსელური ბიზნესი დავიწყე. განსაკუთრებით მომწონს ჩვენი სისტემა «წარმატების აკადემია» — მასთან სრულად ონლაინ მუშაობა მოსახერხებელია. მინდა გაჩვენო, როგორ არის მოწყობილი, და მოვისმინო შენი აზრი. როდის გექნება თავისუფალი საათი?',invite3Note:'როგორც მესამე პირისადმი მიმართვის მაგალითი',
  inviteHint:'კანდიდატის ბიზნეს-გასაუბრებაზე მოწვევისას შეგიძლიათ გამოიყენოთ ქვემოთ მოცემული მაგალითები ან სამ ფაქტზე დაყრდნობით შეადგინოთ საკუთარი შეთავაზება. მთავარია, კანდიდატს სამი ფაქტი მიაწოდოთ: ბიზნესი საიმედოა, მუშაობის სისტემა მოსახერხებელია, შემოსავალი ღირსეულია.',
  warn:'ყურადღებით მოუსმინეთ სასწავლო მასალებს. სწავლის ბოლოს ჩააბარებთ გამოცდას და მიიღებთ სერტიფიკატს, რომელიც თქვენს სტატუსს ადასტურებს.',
  title:'გამოცდა',sub:'ცოდნის შემოწმება · {0} კითხვა · გამსვლელი ქულა — {1}',start:'გამოცდის ჩაბარება',retry:'გამოცდის თავიდან ჩაბარება',
  answers:'სწორი პასუხები',myCert:'ჩემი სერტიფიკატი',passedLine:'გამოცდა ჩაბარებულია: {0} / {1}',lastLine:'ბოლო შედეგი: {0} / {1}. საჭიროა მინიმუმ {2}.',
  lockedLine:'გამოცდა გაიხსნება ყველა გაკვეთილის ნახვის შემდეგ: {0} / {1}.',
  order:'გაკვეთილები მკაცრად თანმიმდევრობით ნახეთ. შემდეგი გაკვეთილი: „{0}“.',
  orderIntro:'გამოცდამდე ხელახლა გაიარეთ 4 შესავალი სწავლება: ფინანსური წიგნიერება, პრეზენტაცია, ბიზნესის დაწყების პირობები და შემაჯამებელი შეხვედრა. დაიწყეთ „{0}“-ით.',
  examLocked:'გამოცდა გაიხსნება, როცა ყველა გაკვეთილს თანმიმდევრობით ნახავთ. შემდეგი გაკვეთილი: „{0}“.',
  q:'კითხვა {0} / {1}',back:'← უკან',next:'შემდეგი →',finish:'გამოცდის დასრულება',answered:'პასუხგაცემულია: {0} / {1}',sending:'პასუხები მოწმდება…',
  failTitle:'გამოცდა ვერ ჩაბარდა',failText:'თქვენ მიიღეთ {0} ქულა {1}-დან. ჩასაბარებლად საჭიროა მინიმუმ {2} ქულა, ამიტომ გირჩევთ, სწავლება თავიდან გაიაროთ — ყველა გაკვეთილი ღიაა, შეგიძლიათ ნახოთ ნებისმიერი თანმიმდევრობით და გადაახვიოთ. შემდეგ გამოცდა ხელახლა ჩააბარეთ.',
  toLessons:'გაკვეთილებზე',passText:'თქვენ მიიღეთ {0} ქულა {1}-დან. თქვენი რეფერალური ბმული გაიხსნა, ხოლო „გამოცდის“ განყოფილებაში სწორი პასუხებია ხელმისაწვდომი.',
  reviewTitle:'გამოცდის სწორი პასუხები',reviewLead:'სწორი პასუხი ფირუზისფერი წრითაა მონიშნული. თუ სხვა პასუხი აირჩიეთ, თქვენი პასუხი წითლადაა მონიშნული.',
  yours:'თქვენი პასუხი',why:'განმარტება',close:'დახურვა',error:'სერვერთან კავშირი ვერ მოხერხდა. სცადეთ თავიდან.',
  linkExam:'ყველა გაკვეთილი ნანახია. ჩააბარეთ გამოცდა (მინიმუმ {0} / {1}) — და თქვენი რეფერალური ბმული გაიხსნება.'},
 uz:{invite:'Qulay ish tizimi va munosib daromadga ega ishonchli biznes bor. Ko‘rsatishim mumkin. Qachon bir soat bo‘sh vaqting bo‘ladi?',
  invite2:'Qulay ish tizimi va munosib daromadga chiqish imkoniyati bor ishonchli biznes bor. Hozir yangi hamkorlar tanlovi o‘tkazilmoqda. U ikki bosqichda o‘tadi. Avval moslik testining to‘rtta savoliga javob berasan. Keyin o‘tish balini to‘plasang, seni suhbatga taklif qilishadi. Senga test havolasini yuborishim mumkin. Bu senga qiziqmi?',
  invite3:'Men mahsulotga asoslangan tarmoq biznesini boshladim. Ayniqsa, bizning «Muvaffaqiyat akademiyasi» tizimimiz menga yoqadi — u bilan to‘liq onlayn ishlash qulay. Senga u qanday tuzilganini ko‘rsatib, fikringni eshitmoqchiman. Qachon bir soat bo‘sh vaqting bo‘ladi?',invite3Note:'Uchinchi shaxsga murojaat namunasi sifatida',
  inviteHint:'Nomzodni biznes-suhbatga taklif qilayotganda quyidagi namunalardan foydalanishingiz yoki uchta fakt asosida oʻz taklifingizni tuzishingiz mumkin. Asosiysi — nomzodga uchta faktni yetkazish: biznes ishonchli, ish tizimi qulay, daromad munosib.',
  warn:'Oʻquv materiallarini diqqat bilan tinglang. Oʻqish oxirida imtihon topshirasiz va maqomingizni tasdiqlovchi sertifikat olasiz.',
  title:'Imtihon',sub:'Bilimni tekshirish · {0} ta savol · o‘tish bali — {1}',start:'Imtihon topshirish',retry:'Imtihonni qayta topshirish',
  answers:'To‘g‘ri javoblar',myCert:'Mening sertifikatim',passedLine:'Imtihon topshirildi: {0} / {1}',lastLine:'Oxirgi natija: {0} / {1}. Kamida {2} kerak.',
  lockedLine:'Imtihon barcha darslar ko‘rilgach ochiladi: {0} / {1}.',
  order:'Darslarni qat’iy tartib bilan ko‘ring. Keyingi dars: «{0}».',
  orderIntro:'Imtihondan oldin 4 ta kirish darsini qayta ko‘ring: Moliyaviy savodxonlik, Taqdimot, Biznesni boshlash shartlari va Yakuniy uchrashuv. «{0}» dan boshlang.',
  examLocked:'Imtihon barcha darslarni tartib bilan ko‘rganingizdan keyin ochiladi. Keyingi dars: «{0}».',
  q:'Savol {0} / {1}',back:'← Orqaga',next:'Keyingi →',finish:'Imtihonni yakunlash',answered:'Javob berildi: {0} / {1}',sending:'Javoblar tekshirilmoqda…',
  failTitle:'Imtihon topshirilmadi',failText:'Siz {1} dan {0} ball to‘pladingiz. O‘tish uchun kamida {2} ball kerak, shuning uchun o‘qishni qayta o‘tishni tavsiya qilamiz — barcha darslar ochiq, ularni istalgan tartibda ko‘rish va oldinga o‘tkazish mumkin. So‘ng imtihonni qayta topshiring.',
  toLessons:'Darslarga',passText:'Siz {1} dan {0} ball to‘pladingiz. Referal havolangiz ochildi, «Imtihon» bo‘limida esa to‘g‘ri javoblar mavjud.',
  reviewTitle:'Imtihonning to‘g‘ri javoblari',reviewLead:'To‘g‘ri javob feruza rang doirasi bilan belgilangan. Boshqacha javob bergan bo‘lsangiz, javobingiz qizil rangda belgilangan.',
  yours:'sizning javobingiz',why:'Izoh',close:'Yopish',error:'Server bilan bog‘lanib bo‘lmadi. Qayta urinib ko‘ring.',
  linkExam:'Barcha darslar ko‘rildi. Imtihonni topshiring ({1} dan kamida {0}) — referal havolangiz ochiladi.'},
 kk:{invite:'Жұмыс жүйесі ыңғайлы, табысы лайықты сенімді бизнес бар. Көрсете аламын. Қашан бір сағат бос уақытың болады?',
  invite2:'Жұмыс жүйесі ыңғайлы және лайықты табысқа шығуға мүмкіндік беретін сенімді бизнес бар. Қазір жаңа серіктестерді іріктеу жүріп жатыр. Ол екі кезеңнен тұрады. Алдымен сәйкестік тестінің төрт сұрағына жауап бересің. Одан кейін өту балын жинасаң, сені сұхбатқа шақырады. Саған тесттің сілтемесін жібере аламын. Саған бұл қызық па?',
  invite3:'Мен өнімге негізделген желілік бизнесті бастадым. Әсіресе біздің «Табыс академиясы» жүйесі ұнайды — онымен толығымен онлайн жұмыс істеу ыңғайлы. Саған оның қалай құрылғанын көрсетіп, пікіріңді естігім келеді. Қашан бір сағат бос уақытың болады?',invite3Note:'Үшінші тұлғаға үндеу үлгісі ретінде',
  inviteHint:'Үміткерді бизнес-сұхбатқа шақырғанда төмендегі мысалдарды пайдалана аласыз немесе үш фактіге сүйеніп, өз ұсынысыңызды құра аласыз. Ең бастысы — үміткерге үш фактіні жеткізу: бизнес сенімді, жұмыс жүйесі ыңғайлы, табыс лайықты.',
  warn:'Оқу материалдарын мұқият тыңдаңыз. Оқудың соңында емтихан тапсырып, мәртебеңізді растайтын сертификат аласыз.',
  title:'Емтихан',sub:'Білімді тексеру · {0} сұрақ · өту балы — {1}',start:'Емтихан тапсыру',retry:'Емтиханды қайта тапсыру',
  answers:'Дұрыс жауаптар',myCert:'Менің сертификатым',passedLine:'Емтихан тапсырылды: {0} / {1}',lastLine:'Соңғы нәтиже: {0} / {1}. Кемінде {2} қажет.',
  lockedLine:'Емтихан барлық сабақты көргеннен кейін ашылады: {0} / {1}.',
  order:'Сабақтарды қатаң ретімен көріңіз. Келесі сабақ: «{0}».',
  orderIntro:'Емтихан алдында 4 кіріспе оқуды қайта өтіңіз: Қаржылық сауаттылық, Таныстырылым, Бизнес бастау шарттары және Қорытынды кездесу. «{0}» сабағынан бастаңыз.',
  examLocked:'Емтихан барлық сабақты ретімен көргенде ашылады. Келесі сабақ: «{0}».',
  q:'Сұрақ {0} / {1}',back:'← Артқа',next:'Келесі →',finish:'Емтиханды аяқтау',answered:'Жауап берілді: {0} / {1}',sending:'Жауаптар тексерілуде…',
  failTitle:'Емтихан тапсырылмады',failText:'Сіз {1} балдан {0} балл жинадыңыз. Өту үшін кемінде {2} балл қажет, сондықтан оқуды қайта өтуді ұсынамыз — барлық сабақ ашық, оларды кез келген ретпен көріп, алға айналдыруға болады. Содан кейін емтиханды қайта тапсырыңыз.',
  toLessons:'Сабақтарға',passText:'Сіз {1} балдан {0} балл жинадыңыз. Рефералдық сілтемеңіз ашылды, ал «Емтихан» бөлімінде дұрыс жауаптар қолжетімді.',
  reviewTitle:'Емтиханның дұрыс жауаптары',reviewLead:'Дұрыс жауап көгілдір шеңбермен белгіленген. Басқаша жауап берсеңіз, жауабыңыз қызылмен белгіленген.',
  yours:'сіздің жауабыңыз',why:'Түсіндірме',close:'Жабу',error:'Сервермен байланыс орнамады. Қайталап көріңіз.',
  linkExam:'Барлық сабақ көрілді. Емтиханды тапсырыңыз ({1} балдан кемінде {0}) — рефералдық сілтемеңіз ашылады.'},
 mn:{invite:'Ажлын тогтолцоо нь тохиромжтой, зохистой орлоготой найдвартай бизнес бий. Би харуулж чадна. Чамд хэзээ нэг цаг чөлөөт цаг гарах вэ?',
  invite2:'Ажлын тохиромжтой тогтолцоотой, зохистой орлоготой болох боломжтой найдвартай бизнес бий. Одоо шинэ түншүүдийн сонгон шалгаруулалт явагдаж байна. Энэ нь хоёр үе шаттай. Эхлээд тохирлын тестийн дөрвөн асуултад хариулна. Дараа нь тэнцэх оноо авбал чамайг ярилцлагад урина. Би чамд тестийн холбоосыг илгээж болно. Чамд сонирхолтой юу?',
  invite3:'Би бүтээгдэхүүний сүлжээ бизнес эхлүүлсэн. Ялангуяа манай «Амжилтын академи» систем надад их таалагддаг — түүгээр бүрэн онлайнаар ажиллахад тохиромжтой. Энэ нь хэрхэн ажилладгийг чамд үзүүлж, санаа бодлыг чинь сонсмоор байна. Чамд хэзээ нэг цаг чөлөө гарах вэ?',invite3Note:'Гуравдагч этгээдэд хандах жишээ болгон',
  inviteHint:'Нэр дэвшигчийг бизнес ярилцлагад урихдаа доорх жишээнүүдийг ашиглаж болно, эсвэл гурван баримтад тулгуурлан өөрийн саналаа бүтээж болно. Гол нь нэр дэвшигчид гурван баримтыг хүргэх: бизнес найдвартай, ажлын тогтолцоо тохиромжтой, орлого зохистой.',
  warn:'Сургалтын материалыг анхааралтай сонсоорой. Сургалтын төгсгөлд шалгалт өгч, таны статусыг баталгаажуулсан гэрчилгээ авна.',
  title:'Шалгалт',sub:'Мэдлэгээ сорих · {0} асуулт · тэнцэх оноо — {1}',start:'Шалгалт өгөх',retry:'Шалгалтыг дахин өгөх',
  answers:'Зөв хариултууд',myCert:'Миний гэрчилгээ',passedLine:'Шалгалтад тэнцсэн: {0} / {1}',lastLine:'Сүүлийн дүн: {0} / {1}. Дор хаяж {2} шаардлагатай.',
  lockedLine:'Бүх хичээлийг үзсэний дараа шалгалт нээгдэнэ: {0} / {1}.',
  order:'Хичээлүүдийг дарааллаар нь үзнэ үү. Дараагийн хичээл: «{0}».',
  orderIntro:'Шалгалтын өмнө 4 удиртгал сургалтыг дахин үзнэ үү: Санхүүгийн боловсрол, Танилцуулга, Бизнес эхлүүлэх нөхцөл, Эцсийн уулзалт. «{0}»-өөс эхэлнэ үү.',
  examLocked:'Бүх хичээлийг дарааллаар нь үзсэний дараа шалгалт нээгдэнэ. Дараагийн хичээл: «{0}».',
  q:'Асуулт {0} / {1}',back:'← Буцах',next:'Дараах →',finish:'Шалгалтыг дуусгах',answered:'Хариулсан: {0} / {1}',sending:'Хариултыг шалгаж байна…',
  failTitle:'Шалгалтад тэнцсэнгүй',failText:'Та {1} онооноос {0} оноо авлаа. Тэнцэхэд дор хаяж {2} оноо шаардлагатай тул сургалтаа дахин үзэхийг зөвлөж байна — бүх хичээл нээлттэй, дурын дарааллаар үзэж, урагш гүйлгэж болно. Дараа нь шалгалтаа дахин өгнө үү.',
  toLessons:'Хичээл рүү',passText:'Та {1} онооноос {0} оноо авлаа. Таны урилгын холбоос нээгдлээ, «Шалгалт» хэсэгт зөв хариултууд харагдана.',
  reviewTitle:'Шалгалтын зөв хариултууд',reviewLead:'Зөв хариултыг оюу өнгийн дугуйгаар тэмдэглэсэн. Та өөрөөр хариулсан бол таны хариултыг улаанаар тэмдэглэсэн.',
  yours:'таны хариулт',why:'Тайлбар',close:'Хаах',error:'Сервертэй холбогдож чадсангүй. Дахин оролдоно уу.',
  linkExam:'Бүх хичээлийг үзлээ. Шалгалтад тэнцээрэй ({1}-ээс дор хаяж {0}) — таны урилгын холбоос нээгдэнэ.'},
 ky:{invite:'Иштөө системасы ыңгайлуу, кирешеси татыктуу ишенимдүү бизнес бар. Көрсөтө алам. Качан бир саат бош убактың болот?',
  invite2:'Иштөө системасы ыңгайлуу жана татыктуу кирешеге чыгуу мүмкүнчүлүгү бар ишенимдүү бизнес бар. Азыр жаңы өнөктөштөрдү тандоо жүрүп жатат. Ал эки этаптан турат. Адегенде шайкештик тестинин төрт суроосуна жооп бересиң. Андан кийин өтүү баллын топтосоң, сени маекке чакырышат. Сага тесттин шилтемесин жөнөтө алам. Сага бул кызыкпы?',
  invite3:'Мен продукцияга негизделген тармактык бизнести баштадым. Өзгөчө биздин «Ийгилик академиясы» системасы жагат — аны менен толугу менен онлайн иштөө ыңгайлуу. Сага анын кантип түзүлгөнүн көрсөтүп, пикириңди уккум келет. Качан бир саат бош убактың болот?',invite3Note:'Үчүнчү жакка кайрылуунун үлгүсү катары',
  inviteHint:'Талапкерди бизнес-маекке чакырганда төмөндөгү мисалдарды колдонсоңуз же үч фактыга таянып, өз сунушуңузду түзсөңүз болот. Эң негизгиси — талапкерге үч фактыны жеткирүү: бизнес ишенимдүү, иштөө системасы ыңгайлуу, киреше татыктуу.',
  warn:'Окуу материалдарын кунт коюп угуңуз. Окуунун аягында экзамен тапшырып, статусуңузду тастыктаган сертификат аласыз.',
  title:'Экзамен',sub:'Билимди текшерүү · {0} суроо · өтүү упайы — {1}',start:'Экзамен тапшыруу',retry:'Экзаменди кайра тапшыруу',
  answers:'Туура жооптор',myCert:'Менин сертификатым',passedLine:'Экзамен тапшырылды: {0} / {1}',lastLine:'Акыркы жыйынтык: {0} / {1}. Кеминде {2} керек.',
  lockedLine:'Экзамен бардык сабактарды көргөндөн кийин ачылат: {0} / {1}.',
  order:'Сабактарды так ирети менен көрүңүз. Кийинки сабак: «{0}».',
  orderIntro:'Экзамендин алдында 4 киришүү окуусун кайра өтүңүз: Каржылык сабаттуулук, Презентация, Бизнес баштоонун шарттары жана Жыйынтыктоочу жолугушуу. «{0}» сабагынан баштаңыз.',
  examLocked:'Экзамен бардык сабактарды ирети менен көргөндө ачылат. Кийинки сабак: «{0}».',
  q:'Суроо {0} / {1}',back:'← Артка',next:'Кийинки →',finish:'Экзаменди бүтүрүү',answered:'Жооп берилди: {0} / {1}',sending:'Жооптор текшерилүүдө…',
  failTitle:'Экзамен тапшырылган жок',failText:'Сиз {1} упайдан {0} упай алдыңыз. Өтүү үчүн кеминде {2} упай керек, ошондуктан окууну кайра өтүүнү сунуштайбыз — бардык сабактар ачык, аларды каалаган иретте көрүп, алдыга түрсөңүз болот. Андан кийин экзаменди кайра тапшырыңыз.',
  toLessons:'Сабактарга',passText:'Сиз {1} упайдан {0} упай алдыңыз. Рефералдык шилтемеңиз ачылды, ал эми «Экзамен» бөлүмүндө туура жооптор жеткиликтүү.',
  reviewTitle:'Экзамендин туура жооптору',reviewLead:'Туура жооп бирюза түстөгү тегерек менен белгиленген. Башкача жооп берсеңиз, жообуңуз кызыл менен белгиленген.',
  yours:'сиздин жообуңуз',why:'Түшүндүрмө',close:'Жабуу',error:'Сервер менен байланышуу мүмкүн болгон жок. Кайра аракет кылыңыз.',
  linkExam:'Бардык сабактар көрүлдү. Экзаменди тапшырыңыз ({1} упайдан кеминде {0}) — рефералдык шилтемеңиз ачылат.'},
};
const ext=(k,...a)=>{ let s=String((EX_TX[state.lang]||EX_TX.en)[k]??EX_TX.ru[k]); a.forEach((v,i)=>{ s=s.split('{'+i+'}').join(String(v)); }); return s; };

// the certificate now comes from the exam: "Specialist of the Success Academy", with the advice line
const EX_CERT={
 ru:{status:'Специалист Академии успеха',done:'успешно прошёл(ла) полный курс обучения «Академия успеха» (видеоуроков: {n}) и сдал(а) итоговый экзамен.',advice:'Соблюдайте порядок Академии успеха — это ваш путь к большим финансовым результатам.',congrats:'Поздравляем! Вы — специалист Академии успеха',congratsText:'Вы успешно сдали экзамен и получили сертификат специалиста Академии успеха. Желаем вам больших успехов и высоких финансовых результатов!',pageLead:'Ваш именной сертификат специалиста Академии успеха. Его видят ваш спонсор и администрация.',notYet:'Сертификат появится, когда вы посмотрите все видеоуроки и сдадите итоговый экзамен.',bannerTodo:'Посмотрите все видеоуроки ({n}) по порядку и сдайте итоговый экзамен — вы получите сертификат специалиста.',bannerDone:'Поздравляем! Вы специалист Академии успеха — ваш сертификат готов.',certified:'Специалист'},
 az:{status:'Uğur Akademiyasının mütəxəssisi',done:'«Uğur Akademiyası» tam təlim kursunu — {n} video dərsi — uğurla keçmiş və yekun imtahanı vermişdir.',advice:'Uğur Akademiyasının qaydasına əməl edin — bu, böyük maliyyə nəticələrinə aparan yolunuzdur.',congrats:'Təbriklər! Siz Uğur Akademiyasının mütəxəssisisiniz',congratsText:'İmtahanı uğurla verdiniz və Uğur Akademiyasının mütəxəssis sertifikatını aldınız. Sizə böyük uğurlar və yüksək maliyyə nəticələri arzulayırıq!',pageLead:'Uğur Akademiyasının adınıza verilmiş mütəxəssis sertifikatı. Onu sponsorunuz və administrasiya görür.',notYet:'Sertifikat bütün video dərslərə baxıb yekun imtahanı verdikdən sonra görünəcək.',bannerTodo:'Bütün {n} video dərsə ardıcıllıqla baxın və yekun imtahanı verin — mütəxəssis sertifikatı alacaqsınız.',bannerDone:'Təbriklər! Siz Uğur Akademiyasının mütəxəssisisiniz — sertifikatınız hazırdır.',certified:'Mütəxəssis'},
 en:{status:'Success Academy Specialist',done:'has successfully completed the full “Success Academy” course — {n} video lessons — and passed the final exam.',advice:'Follow the order of the Success Academy — it is your path to great financial results.',congrats:'Congratulations! You are a Success Academy Specialist',congratsText:'You have passed the exam and received the Success Academy Specialist certificate. We wish you great success and outstanding financial results!',pageLead:'Your personal Success Academy Specialist certificate. Your sponsor and the administration can see it.',notYet:'The certificate appears once you have watched all video lessons and passed the final exam.',bannerTodo:'Watch all {n} video lessons in order and pass the final exam — you will receive the Specialist certificate.',bannerDone:'Congratulations! You are a Success Academy Specialist — your certificate is ready.',certified:'Specialist'},
 tr:{status:'Başarı Akademisi Uzmanı',done:'«Başarı Akademisi» eğitim kursunun tamamını — {n} video ders — başarıyla tamamlamış ve final sınavını geçmiştir.',advice:'Başarı Akademisinin düzenine uyun — bu, büyük finansal sonuçlara giden yolunuzdur.',congrats:'Tebrikler! Artık Başarı Akademisi Uzmanısınız',congratsText:'Sınavı başarıyla geçtiniz ve Başarı Akademisi Uzman sertifikasını aldınız. Size büyük başarılar ve yüksek finansal sonuçlar dileriz!',pageLead:'Adınıza düzenlenmiş Başarı Akademisi Uzman sertifikanız. Sponsorunuz ve yönetim bunu görür.',notYet:'Sertifika, tüm video dersleri izleyip final sınavını geçtiğinizde görünür.',bannerTodo:'{n} video dersin tamamını sırayla izleyin ve final sınavını geçin — Uzman sertifikasını alacaksınız.',bannerDone:'Tebrikler! Başarı Akademisi Uzmanısınız — sertifikanız hazır.',certified:'Uzman'},
 uk:{status:'Спеціаліст Академії успіху',done:'успішно пройшов(ла) повний курс навчання «Академія успіху» (відеоуроків: {n}) і склав(ла) підсумковий іспит.',advice:'Дотримуйтеся порядку Академії успіху — це ваш шлях до великих фінансових результатів.',congrats:'Вітаємо! Ви — спеціаліст Академії успіху',congratsText:'Ви успішно склали іспит і отримали сертифікат спеціаліста Академії успіху. Бажаємо вам великих успіхів і високих фінансових результатів!',pageLead:'Ваш іменний сертифікат спеціаліста Академії успіху. Його бачать ваш спонсор і адміністрація.',notYet:'Сертифікат з’явиться, коли ви переглянете всі відеоуроки й складете підсумковий іспит.',bannerTodo:'Перегляньте всі відеоуроки ({n}) по черзі й складіть підсумковий іспит — ви отримаєте сертифікат спеціаліста.',bannerDone:'Вітаємо! Ви спеціаліст Академії успіху — ваш сертифікат готовий.',certified:'Спеціаліст'},
 ka:{status:'წარმატების აკადემიის სპეციალისტი',done:'წარმატებით გაიარა «წარმატების აკადემიის» სრული კურსი — {n} ვიდეოგაკვეთილი — და ჩააბარა დასკვნითი გამოცდა.',advice:'დაიცავით წარმატების აკადემიის წესრიგი — ეს თქვენი გზაა დიდი ფინანსური შედეგებისკენ.',congrats:'გილოცავთ! თქვენ წარმატების აკადემიის სპეციალისტი ხართ',congratsText:'თქვენ წარმატებით ჩააბარეთ გამოცდა და მიიღეთ წარმატების აკადემიის სპეციალისტის სერტიფიკატი. გისურვებთ დიდ წარმატებებს და მაღალ ფინანსურ შედეგებს!',pageLead:'თქვენი სახელობითი სპეციალისტის სერტიფიკატი. მას ხედავენ თქვენი სპონსორი და ადმინისტრაცია.',notYet:'სერტიფიკატი გამოჩნდება, როცა ყველა ვიდეოგაკვეთილს ნახავთ და დასკვნით გამოცდას ჩააბარებთ.',bannerTodo:'ნახეთ ყველა {n} ვიდეოგაკვეთილი თანმიმდევრობით და ჩააბარეთ დასკვნითი გამოცდა — მიიღებთ სპეციალისტის სერტიფიკატს.',bannerDone:'გილოცავთ! თქვენ წარმატების აკადემიის სპეციალისტი ხართ — სერტიფიკატი მზადაა.',certified:'სპეციალისტი'},
 uz:{status:'Muvaffaqiyat akademiyasi mutaxassisi',done:'«Muvaffaqiyat akademiyasi» to‘liq o‘quv kursini — {n} ta video dars — muvaffaqiyatli o‘tdi va yakuniy imtihonni topshirdi.',advice:'Muvaffaqiyat akademiyasi tartibiga amal qiling — bu katta moliyaviy natijalarga olib boradigan yo‘lingiz.',congrats:'Tabriklaymiz! Siz Muvaffaqiyat akademiyasi mutaxassisisiz',congratsText:'Siz imtihonni muvaffaqiyatli topshirdingiz va Muvaffaqiyat akademiyasi mutaxassisi sertifikatini oldingiz. Sizga katta muvaffaqiyatlar va yuqori moliyaviy natijalar tilaymiz!',pageLead:'Muvaffaqiyat akademiyasi mutaxassisining shaxsiy sertifikati. Uni homiyingiz va ma’muriyat ko‘radi.',notYet:'Sertifikat barcha video darslarni ko‘rib, yakuniy imtihonni topshirganingizdan keyin paydo bo‘ladi.',bannerTodo:'Barcha {n} ta video darsni tartib bilan ko‘ring va yakuniy imtihonni topshiring — mutaxassis sertifikatini olasiz.',bannerDone:'Tabriklaymiz! Siz Muvaffaqiyat akademiyasi mutaxassisisiz — sertifikatingiz tayyor.',certified:'Mutaxassis'},
 kk:{status:'Табыс академиясының маманы',done:'«Табыс академиясы» толық оқу курсын — {n} бейнесабақ — сәтті өтіп, қорытынды емтиханды тапсырды.',advice:'Табыс академиясының тәртібін сақтаңыз — бұл үлкен қаржылық нәтижелерге апаратын жолыңыз.',congrats:'Құттықтаймыз! Сіз Табыс академиясының маманысыз',congratsText:'Сіз емтиханды сәтті тапсырып, Табыс академиясының маман сертификатын алдыңыз. Сізге үлкен табыс пен жоғары қаржылық нәтижелер тілейміз!',pageLead:'Табыс академиясы маманының атаулы сертификаты. Оны демеушіңіз бен әкімшілік көреді.',notYet:'Сертификат барлық бейнесабақты көріп, қорытынды емтиханды тапсырғанда пайда болады.',bannerTodo:'Барлық {n} бейнесабақты ретімен көріп, қорытынды емтиханды тапсырыңыз — маман сертификатын аласыз.',bannerDone:'Құттықтаймыз! Сіз Табыс академиясының маманысыз — сертификатыңыз дайын.',certified:'Маман'},
 mn:{status:'Амжилтын академийн мэргэжилтэн',done:'«Амжилтын академи»-ийн бүрэн сургалтыг — {n} видео хичээл — амжилттай дүүргэж, төгсөлтийн шалгалтад тэнцсэн.',advice:'Амжилтын академийн дэг журмыг сахиарай — энэ бол санхүүгийн өндөр үр дүнд хүрэх таны зам.',congrats:'Баяр хүргэе! Та Амжилтын академийн мэргэжилтэн боллоо',congratsText:'Та шалгалтад амжилттай тэнцэж, Амжилтын академийн мэргэжилтний гэрчилгээ авлаа. Танд их амжилт, санхүүгийн өндөр үр дүн хүсье!',pageLead:'Таны нэр дээрх Амжилтын академийн мэргэжилтний гэрчилгээ. Үүнийг таны ивээн тэтгэгч болон удирдлага хардаг.',notYet:'Бүх видео хичээлийг үзэж, төгсөлтийн шалгалтад тэнцсэний дараа гэрчилгээ гарна.',bannerTodo:'Бүх {n} видео хичээлийг дарааллаар нь үзэж, төгсөлтийн шалгалтад тэнцээрэй — мэргэжилтний гэрчилгээ авна.',bannerDone:'Баяр хүргэе! Та Амжилтын академийн мэргэжилтэн — гэрчилгээ тань бэлэн.',certified:'Мэргэжилтэн'},
 ky:{status:'Ийгилик академиясынын адиси',done:'«Ийгилик академиясы» толук окуу курсун — {n} видеосабак — ийгиликтүү өтүп, жыйынтыктоочу экзаменди тапшырды.',advice:'Ийгилик академиясынын тартибин сактаңыз — бул чоң каржылык натыйжаларга алып баруучу жолуңуз.',congrats:'Куттуктайбыз! Сиз Ийгилик академиясынын адисисиз',congratsText:'Сиз экзаменди ийгиликтүү тапшырып, Ийгилик академиясынын адис сертификатын алдыңыз. Сизге чоң ийгиликтерди жана жогорку каржылык натыйжаларды каалайбыз!',pageLead:'Ийгилик академиясынын атыңызга берилген адис сертификаты. Аны демөөрчүңүз жана администрация көрөт.',notYet:'Сертификат бардык видеосабактарды көрүп, жыйынтыктоочу экзаменди тапшыргандан кийин пайда болот.',bannerTodo:'Бардык {n} видеосабакты ирети менен көрүп, жыйынтыктоочу экзаменди тапшырыңыз — адис сертификатын аласыз.',bannerDone:'Куттуктайбыз! Сиз Ийгилик академиясынын адисисиз — сертификатыңыз даяр.',certified:'Адис'},
};
for(const [l,v] of Object.entries(EX_CERT)) if(LN_TX[l]) Object.assign(LN_TX[l],v);
uiText.linkLocked=['Ваша реферальная ссылка откроется после того, как вы посмотрите все уроки Академии по порядку и сдадите итоговый экзамен (минимум 26 из 30).',
 'Referal keçidiniz Akademiyanın bütün dərslərinə ardıcıllıqla baxıb yekun imtahanı verdikdən sonra açılacaq (30 baldan ən azı 26).',
 'Your referral link opens after you watch all Academy lessons in order and pass the final exam (at least 26 of 30).',
 'Referans bağlantınız, Akademinin tüm derslerini sırayla izleyip final sınavını geçtikten sonra açılır (30 üzerinden en az 26).',
 'Ваше реферальне посилання відкриється після того, як ви переглянете всі уроки Академії по черзі й складете підсумковий іспит (щонайменше 26 з 30).',
 'თქვენი რეფერალური ბმული გაიხსნება, როცა აკადემიის ყველა გაკვეთილს თანმიმდევრობით ნახავთ და დასკვნით გამოცდას ჩააბარებთ (მინიმუმ 26 / 30).',
 'Referal havolangiz Akademiyaning barcha darslarini tartib bilan ko‘rib, yakuniy imtihonni topshirganingizdan keyin ochiladi (30 dan kamida 26).',
 'Рефералдық сілтемеңіз Академияның барлық сабағын ретімен көріп, қорытынды емтиханды тапсырғаннан кейін ашылады (30-дан кемінде 26).',
 'Академийн бүх хичээлийг дарааллаар нь үзэж, төгсөлтийн шалгалтад тэнцсэний дараа таны урилгын холбоос нээгдэнэ (30-аас дор хаяж 26).',
 'Рефералдык шилтемеңиз Академиянын бардык сабактарын ирети менен көрүп, жыйынтыктоочу экзаменди тапшыргандан кийин ачылат (30дан кеминде 26).'];

// ---- the order of the first viewing: modules 1..27, then the four intro lessons again ----
const SEQ_ORDER=[...modules.map(m=>m.key),'p2','p3','p4','p5'];
function seqRuleOn(){ return online&&typeof authHasCabinet==='function'&&authHasCabinet()&&!web.lnFree&&!web.cert; }
// the organiser's own cabinet (opened from the admin panel) is the owner's test cabinet: no restrictions, marked on screen
const FREE_TX={ru:'Тестовый кабинет · без ограничений',az:'Test kabineti · məhdudiyyətsiz',en:'Test cabinet · no restrictions',tr:'Test kabini · kısıtlamasız',uk:'Тестовий кабінет · без обмежень',ka:'სატესტო კაბინეტი · შეზღუდვების გარეშე',uz:'Test kabineti · cheklovlarsiz',kk:'Тест кабинеті · шектеусіз',mn:'Туршилтын кабинет · хязгаарлалтгүй',ky:'Тест кабинети · чектөөсүз'};
function lnFreeMark(){
  let el=document.getElementById('free-mark');
  if(!web.lnFree||!online){ el?.remove(); return; }
  if(!el){ el=document.createElement('div'); el.id='free-mark'; el.className='free-mark'; el.setAttribute('role','status'); document.body.append(el); }
  el.textContent='🧪 '+(FREE_TX[state.lang]||FREE_TX.en);
}
function seqNext(){ const p=currentProgress(); return SEQ_ORDER.find(k=>!p[k])||null; }
function seqItem(key){ return [...preparatory,...modules].find(x=>x.key===key); }
function seqName(key){ const it=seqItem(key); return it?`${ui(it.key[0]==='m'?'module':'step')} ${it.number} · ${lessonName(it)}`:key; }
function seqNotice(text){
  document.querySelector('.seq-notice')?.remove();
  const d=document.createElement('div'); d.className='seq-notice'; d.setAttribute('role','alert');
  d.innerHTML=`<span>⚠️</span><p>${esc(text)}</p><button type="button" aria-label="×">×</button>`;
  d.querySelector('button').onclick=()=>d.remove();
  document.body.append(d); setTimeout(()=>d.remove(),9000);
}
function seqGoTo(key,text){
  const go=()=>{
    const card=document.querySelector(`[data-lesson="${key}"]`);
    if(card){ card.scrollIntoView({behavior:'smooth',block:'center'}); card.classList.remove('seq-flash'); void card.offsetWidth; card.classList.add('seq-flash'); }
    else window.scrollTo({top:0,behavior:'smooth'});
    seqNotice(text);
  };
  if(state.active!=='academy'){ setPage('academy'); setTimeout(go,120); } else go();
}
// true = the click was turned away (a lesson outside the order on the first viewing)
function seqBlock(key){
  if(!seqRuleOn()||!SEQ_ORDER.includes(key)) return false;
  const p=currentProgress(), next=seqNext();
  if(!next||p[key]||key===next) return false;
  seqGoTo(next, next[0]==='p'&&key[0]!=='p'&&SEQ_ORDER.slice(0,27).every(k=>p[k]) ? ext('orderIntro',lessonName(seqItem(next))) : ext('order',seqName(next)));
  return true;
}

// ---- the exam card after module 27 ----
let exState=null, exBusy=false;
// the cover uploaded in the admin panel for this language, otherwise the built-in cover of the language
function exCover(){ const own=(((web.lessons||{}).exam||{}).covers||{})[state.lang]; return own||`/img/exam/${['ru','az','en','tr','uk','ka','uz','kk','mn','ky'].includes(state.lang)?state.lang:'en'}.jpg`; }
function exSummary(){ return (web.examSummary)||null; }
function examCard(){
  if(!online||!authHasCabinet()) return '';
  const p=currentProgress(), total=SEQ_ORDER.length, done=web.lnFree?total:SEQ_ORDER.filter(k=>p[k]).length, s=exSummary();
  const passed=!!(s&&s.passed)||!!web.cert, mark=(s&&s.passMark)||26, qn=(s&&s.total)||30;
  let line, btns;
  if(passed){
    line=`<span class="hp-done">✓ ${esc(ext('passedLine',(s&&s.passedScore)||'—',qn))}</span>`;
    btns=`<button type="button" class="btn sm" onclick="examReview()">${esc(ext('answers'))}</button><button type="button" class="btn sm ghost" onclick="setPage('certificate')">🎓 ${esc(ext('myCert'))}</button>`;
  } else {
    line=done<total?`<span class="hp-hint">🔒 ${esc(ext('lockedLine',done,total))}</span>`:(s&&s.attempts?`<span class="hp-hint">${esc(ext('lastLine',s.last,qn,mark))}</span>`:`<span class="hp-hint">${esc(ext('sub',qn,mark))}</span>`);
    btns=`<button type="button" class="btn sm${done<total?' ghost':''}" onclick="examStart()">${esc(ext(s&&s.attempts?'retry':'start'))}</button>`;
  }
  return `<article class="lesson exam-card${passed?' lesson-done':''}" data-lesson="exam" id="exam-card"><button type="button" class="lesson-cover" onclick="${passed?'examReview()':'examStart()'}" aria-label="${esc(ext('title'))}"><img src="${esc(exCover())}" alt="" loading="lazy" decoding="async">${((web.lessons||{}).exam||{}).draft?`<span class="ln-draft ln-draft-cover">${esc(DRAFT_TX[state.lang]||DRAFT_TX.en)}</span>`:''}</button>
    <h3>${esc(ext('title'))}</h3><p class="small muted" style="margin:0 0 8px">${esc(ext('sub',qn,mark))}</p><div class="lesson-foot exam-foot">${line}<span class="ln-btns">${btns}</span></div></article>`;
}
async function examStart(){
  if(!online||typeof authHasCabinet!=='function'||!authHasCabinet()) return;
  if(!web.lnFree){
  if(seqNext()&&typeof lnLoad==='function'){ lnLoadedFor=''; await lnLoad(true); }   // the last lesson may have been counted a moment ago
  const next=seqNext();
  if(next){ seqGoTo(next, next[0]==='p'&&SEQ_ORDER.slice(0,27).every(k=>currentProgress()[k]) ? ext('orderIntro',lessonName(seqItem(next))) : ext('examLocked',seqName(next))); return; }
  }
  examLoad().then(d=>{ if(!d) return; if(d.passed) return examReview(); if(!d.available||!d.questions) return toast(ext('error')); exRun(d); });
}
async function examLoad(){
  if(exBusy) return null; exBusy=true;
  try{ const d=await apiRaw('exam?lang='+encodeURIComponent(state.lang)); exState=d; web.examSummary={passed:d.passed,passedScore:d.passedScore,attempts:d.attempts,last:d.last,best:d.best,total:d.total,passMark:d.passMark}; return d; }
  catch{ toast(ext('error')); return null; } finally{ exBusy=false; }
}
// The exam windows live in their own layer: the cabinet re-renders in the background (progress, contacts,
// notices) and every render empties #overlay — an exam must never disappear in the middle of the answers.
function exModal(title,body,wide){
  exClose();
  const d=document.createElement('div'); d.id='ex-layer';
  d.innerHTML=`<div class="backdrop"><div class="modal ex-modal${wide?' ex-modal-wide':''}" role="dialog" aria-modal="true"><div class="modalhead"><h2 style="margin:0">${esc(title)}</h2><button class="close" type="button" onclick="exClose()" aria-label="×">×</button></div><div class="modalbody">${body}</div></div></div>`;
  document.body.append(d);
}
function exClose(){ document.getElementById('ex-layer')?.remove(); }
function exBox(){ return document.querySelector('#ex-layer .modalbody'); }
// one question at a time; a click chooses the answer and moves on (Back is always possible)
function exRun(d){
  const qs=d.questions, ans={}; let i=0;
  const draw=()=>{
    const q=qs[i], n=Object.keys(ans).length, last=i===qs.length-1;
    const body=`<div class="ex-top"><b>${esc(ext('q',i+1,qs.length))}</b><span class="small muted">${esc(q.lesson)}${q.lessonTitle?' · '+esc(q.lessonTitle):''}</span></div>
      <progress class="ex-prog" value="${n}" max="${qs.length}"></progress>
      <p class="ex-q">${esc(q.q)}</p>
      <div class="ex-opts">${q.options.map((o,j)=>`<button type="button" class="ex-opt${ans[q.id]===o.id?' on':''}" data-o="${esc(o.id)}"><span class="ex-l">${'ABCD'[j]}</span><span>${esc(o.t)}</span></button>`).join('')}</div>
      <div class="ex-nav"><button type="button" class="btn ghost sm" data-nav="-1"${i?'':' disabled'}>${esc(ext('back'))}</button><span class="small muted">${esc(ext('answered',n,qs.length))}</span>
      ${last||n===qs.length?`<button type="button" class="btn sm" data-fin${n===qs.length?'':' disabled'}>${esc(ext('finish'))}</button>`:`<button type="button" class="btn ghost sm" data-nav="1"${ans[q.id]?'':' disabled'}>${esc(ext('next'))}</button>`}</div>`;
    if(exBox()&&document.querySelector('#ex-layer .ex-opts, #ex-layer .ex-top')) exBox().innerHTML=body; else exModal(ext('title'),body);
    exBox().onclick=e=>{
      const o=e.target.closest('[data-o]'), nav=e.target.closest('[data-nav]'), fin=e.target.closest('[data-fin]');
      if(o){ ans[q.id]=o.dataset.o; const at=i; draw(); if(at<qs.length-1) setTimeout(()=>{ if(i===at){ i++; draw(); } },260); return; }
      if(nav&&!nav.disabled){ i=Math.max(0,Math.min(qs.length-1,i+Number(nav.dataset.nav))); draw(); return; }
      if(fin&&!fin.disabled) exSubmit(ans);
    };
  };
  draw();
}
async function exSubmit(ans){
  const box=exBox();
  if(box) box.innerHTML=`<p class="ex-wait">${esc(ext('sending'))}</p>`;
  let r; try{ r=await apiRaw('exam',{lang:state.lang,answers:ans}); }catch(e){ if(box) box.innerHTML=`<p class="err">${esc(ext('error'))}</p>`; return; }
  exState=r; web.examSummary={passed:r.passed,passedScore:r.passedScore,attempts:r.attempts,last:r.last,best:r.best,total:r.total,passMark:r.passMark};
  if(r.progress){ web.cert=r.progress.certificate; web.linkOpen=r.progress.linkOpen!==false; }
  if(r.passed){
    exModal('🎓 '+lnt('congrats'),`<p class="ex-score ok">${esc(ext('passText',r.score,r.total))}</p><p>${esc(lnt('congratsText'))}</p>${web.cert?`<div class="ln-cert ln-cert-modal">${lnCertView(web.cert)}</div>`:''}
      <div class="ln-btns"><button type="button" class="btn" onclick="exClose();setPage('certificate')">${esc(lnt('open'))}</button><button type="button" class="btn ghost" onclick="examReview()">${esc(ext('answers'))}</button></div>`);
    if(typeof lnLoad==='function') setTimeout(()=>{ lnLoadedFor=''; lnLoad(true); },400);
  } else if(box) {
    box.innerHTML=`<h3 class="ex-fail">${esc(ext('failTitle'))}</h3><p class="ex-score">${esc(ext('failText',r.score,r.total,r.passMark))}</p>
      <div class="ln-btns"><button type="button" class="btn" onclick="exClose();setPage('academy');window.scrollTo({top:0,behavior:'smooth'})">${esc(ext('toLessons'))}</button><button type="button" class="btn ghost" onclick="exClose()">${esc(ext('close'))}</button></div>`;
  }
  if(state.active==='academy'){ const c=document.getElementById('exam-card'); if(c) c.outerHTML=examCard(); }
}
// after passing: the same questions with the correct answer marked (teal circle) and the member's own wrong answer in red
async function examReview(){
  const d=(exState&&exState.passed&&exState.lang===state.lang&&exState.questions&&exState.questions[0]&&'correct' in exState.questions[0])?exState:await examLoad();
  if(!d||!d.passed||!d.questions) return;
  const rows=d.questions.map((q,qi)=>`<li class="ex-rq"><p class="ex-q"><b>${qi+1}.</b> ${esc(q.q)} <span class="small muted">· ${esc(q.lesson)}</span></p>
    <ul class="ex-ropts">${q.options.map((o,j)=>{ const ok=o.id===q.correct, mine=o.id===q.mine&&!ok;
      return `<li class="${ok?'ok':''}${mine?' bad':''}"><span class="ex-dot" aria-hidden="true">${ok?'●':mine?'✕':'○'}</span><span><b>${'ABCD'[j]}.</b> ${esc(o.t)}${mine?` <i class="small">(${esc(ext('yours'))})</i>`:''}</span></li>`; }).join('')}</ul>
    ${q.why?`<p class="small muted ex-why"><b>${esc(ext('why'))}:</b> ${esc(q.why)}</p>`:''}</li>`).join('');
  exModal(ext('reviewTitle'),`<p class="small muted">${esc(ext('reviewLead'))}</p><p class="hp-done">✓ ${esc(ext('passedLine',d.passedScore,d.total))}</p><ol class="ex-review">${rows}</ol>`,true);
}
// the progress answer carries the exam summary; keep it for the card
function exFromProgress(r){ if(r&&r.exam) web.examSummary=r.exam; }
if(typeof render==='function'){ const renderPlainFree=render; render=function(...a){ const r=renderPlainFree.apply(this,a); try{ lnFreeMark(); }catch{} return r; }; }
// ---- drafts from the admin panel: only the organiser's test cabinet receives them, marked on the lesson cover ----
const DRAFT_TX={ru:'Черновик',az:'Qaralama',en:'Draft',tr:'Taslak',uk:'Чернетка',ka:'მონახაზი',uz:'Qoralama',kk:'Жоба',mn:'Ноорог',ky:'Долбоор'};
if(typeof lessonCover==='function'){
  const lessonCoverPlain=lessonCover;
  lessonCover=function(key,item){
    const html=lessonCoverPlain(key,item), l=(web.lessons||{})[key];
    if(!html||!l||!l.draft) return html;
    return html.replace(/<\/(button|div)>$/,`<span class="ln-draft ln-draft-cover">${esc(DRAFT_TX[state.lang]||DRAFT_TX.en)}</span></$1>`);
  };
}
// ---- the test cabinet (opened from the admin panel): a way back to the admin panel above "Sign out" ----
const ADMIN_LINK_TX={ru:'← Админ-панель',az:'← Admin paneli',en:'← Admin panel',tr:'← Yönetim paneli',uk:'← Адмін-панель',ka:'← ადმინ-პანელი',uz:'← Admin paneli',kk:'← Әкімші панелі',mn:'← Админ самбар',ky:'← Админ панели'};
if(typeof authLogoutBtn==='function'){
  const authLogoutBtnPlain=authLogoutBtn;
  authLogoutBtn=function(){
    const back=online&&web.admin?`<a class="navbutton au-admin" href="/admin"><span class="ic">⚙</span>${esc(ADMIN_LINK_TX[state.lang]||ADMIN_LINK_TX.en)}</a>`:'';
    return back+authLogoutBtnPlain();
  };
}
