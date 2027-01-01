// Host-only prompts of a meeting room: six steps, ten languages. Seen only by the organiser, never sent to the room.
// A line "*…*" is a note for the host (muted italics, never copied). A line starting with "!" is a key line (bold, highlighted). {C} = candidate's name, {I} = inviter's name.
// Step p5 has a common part and five situations (branches); the first four are the candidate's possible answers.
const MT_SC_LANGS=['ru','tr','az','en','uk','ka','uz','kk','mn','ky'];
const MT_SC_KEYS=['intro','p2','p3','b4','p4','p5'];
const MT_SC_NAMES={ru:'Русский',tr:'Türkçe',az:'Azərbaycanca',en:'English',uk:'Українська',ka:'ქართული',uz:'O‘zbekcha',kk:'Қазақша',mn:'Монгол',ky:'Кыргызча'};
const MT_SC={
ru:{
intro:{label:"Знакомство",body:[
"Здравствуйте, {C}! Добро пожаловать на бизнес-собеседование Академии успеха.",
"Вас пригласил {I}, мы его очень ценим.",
"Что побудило вас прийти сегодня?",
"*Выслушайте ответ кандидата.*",
"Встреча займёт меньше часа. Вы узнаете, как построить свой бизнес с Академией успеха.",
"Порядок собеседования такой. Сначала я познакомлю вас с Алексом: вы послушаете его историю успеха, а затем презентацию, на которой он узнал о бизнес-возможностях. На его примере вы получите ту информацию, за которой сегодня сюда пришли.",
"Будьте внимательны: через 30 минут мы отправим вам итоговый тест с вопросами по этим видеоматериалам. Так мы поймём уровень вашей внимательности, желания и потенциала, и это поможет нам принять решение относительно вас.",
"Устраивайтесь поудобнее, смотрим первый материал — 7 минут."]},
p2:{label:"После истории успеха",body:[
"Как вам история Алекса?",
"*Выслушайте короткий ответ.*",
"Теперь посмотрим, с чего начался его путь.",
"На этой встрече есть нужная вам информация. Будьте внимательны."]},
p3:{label:"После презентации",body:[
"Спасибо за внимание! Что заинтересовало вас больше всего?",
"*Выслушайте ответ кандидата.*",
"Первый этап завершён. Решать сейчас не нужно.",
"Я пришлю ссылку на итоговый тест, он займёт 10 минут. Наберёте 19 баллов и больше — предложим два времени для завтрашней встречи.",
"Записывайте вопросы, завтра разберём их и условия старта. Удачи! До завтра!"]},
b4:{label:"До итоговой встречи",body:[
"Здравствуйте, {C}! Рады снова вас видеть. Поздравляем с тестом! Сегодня второй, завершающий этап.",
"Какие мысли появились после вчерашней встречи?",
"*Выслушайте ответ кандидата.*",
"Сначала посмотрим итоговую встречу Алекса, 20 минут: там Алекс задаёт актуальные вопросы. Потом вы узнаете об условиях старта, 10 минут. Остальное время отведём на ваши оставшиеся вопросы.",
"Начинаем?"]},
p4:{label:"После итоговой встречи",body:[
"На какие вопросы вы уже получили ответы?",
"*Выслушайте кандидата.*",
"Как устроен бизнес и откуда доход, вы уже знаете. Осталось понять, с чего начать.",
"Есть четыре варианта старта. Смотрим условия?"]},
p5:{label:"После условий старта бизнеса",body:[
"{C}, теперь вы знаете продукцию, бизнес, систему Академии успеха и условия старта.",
"Остались вопросы или сомнения?",
"*Выслушайте и ответьте на вопросы.*",
"Мы сами пользуемся продукцией, строим этот бизнес и ищем тех, с кем расти вместе.",
"Что вам ближе: продукция для себя или свой бизнес вместе с нами?"],
branches:[
{t:"Если принял решение стать партнёром",body:[
"Поздравляю с решением! Добро пожаловать в команду!",
"Мы поддержим вас на старте и поможем расти.",
"!Успешный старт — ваша визитная карточка. Он складывается из двух факторов: какой пакет вы выбираете и как быстро вы начинаете.",
"Почему это важно: после встречи люди подсознательно повторяют путь тех, кто начинал до них. «Я выбрал третий пакет и начал в первую же неделю» звучит намного сильнее, чем «я взял самый маленький пакет и решался три недели».",
"!Фактор первый — скорость. Раз в неделю, каждый понедельник, начинается новый цикл обучения для новичков — «Система Академии Успеха».",
"!Первое ближайшее обучение — отличный результат. Второе — хороший результат. Третье — последний шанс.",
"Например, встреча была в пятницу: в субботу, воскресенье или в понедельник до начала обучения вы выбираете продукцию, покупаете пакет и попадаете на первое обучение. Не успели — делаете покупку в течение следующей недели и попадаете на следующий понедельник. Упустили и это — остаётся третий понедельник, последний шанс.",
"!Фактор второй — пакет. Пакетов четыре: чем больше пакет, тем сильнее ваш старт.",
"Ваш старт сразу становится вашей историей: вы будете рассказывать её везде, и это будет правда. Чем сильнее старт — больше пакет и раньше обучение, — тем эффективнее вы будете: новые партнёры будут повторять ваши шаги. Это ускорит ваш рост.",
"Если вам важна скорость в бизнесе — выбирайте отличный результат. Если скорость не так важна — хороший результат. А если как получится, так и получится — успеете и на последний шанс: в уходящий поезд тоже можно запрыгнуть.",
"Какой результат выбираете вы?",
"Какой из четырёх вариантов старта вы выбираете?",
"*Уточните причину выбора.*",
"Подберём вариант под ваши цели и бюджет.",
"Приступаем к регистрации!"]},
{t:"Если интересует только продукция",body:[
"Отлично! Многие наши партнёры начинали с продукции.",
"Сейчас пришлю вам видео о продукции: посмотрите и отметьте, что вас интересует.",
"Потом созвонимся, и я помогу с заказом.",
"*Отправьте кандидату ссылку из блока «Видео о продукции (модуль 4)» на главной странице. Его выбор появится в таблице под видео.*"]},
{t:"Если сомневается",body:[
"Понимаю, сомнения — это нормально.",
"Что мешает решить сегодня: деньги, время, опыт или что-то другое?",
"*Выясните причину и обсудите её.*",
"Если решим этот вопрос, начнёте с нами?"]},
{t:"Если хочет подумать",body:[
"Конечно. Над чем именно хотите подумать? Возможно, разберёмся сразу.",
"*Если нужно время, договоритесь о дате и времени следующего разговора.*"]}]}},
tr:{
intro:{label:"Tanışma",body:[
"Merhaba {C}! Başarı Akademisi iş görüşmesine hoş geldiniz.",
"Sizi {I} davet etti, kendisine çok değer veriyoruz.",
"Bugün gelmeye sizi ne yöneltti?",
"*Adayın cevabını dinleyin.*",
"Görüşme bir saatten kısa sürecek. Başarı Akademisi ile kendi işinizi nasıl kuracağınızı öğreneceksiniz.",
"Görüşmenin sırası şöyle. Önce sizi Aleks ile tanıştıracağım: onun başarı hikâyesini, ardından iş fırsatlarını öğrendiği sunumu dinleyeceksiniz. Onun örneğinde bugün buraya almak için geldiğiniz bilgileri alacaksınız.",
"Dikkatli olun: 30 dakika sonra size bu videolarla ilgili soruların yer aldığı son değerlendirme testini göndereceğiz. Böylece dikkatinizi, isteğinizi ve potansiyelinizi anlayacağız; bu da sizinle ilgili karar vermemize yardımcı olacak.",
"Rahatınıza bakın, ilk videoyu izliyoruz — 7 dakika."]},
p2:{label:"Başarı Hikâyesi Sonrası",body:[
"Aleks’in hikâyesini nasıl buldunuz?",
"*Kısa cevabı dinleyin.*",
"Şimdi onun yolculuğunun nasıl başladığını görelim.",
"Bu toplantıda ihtiyacınız olan bilgiler var. Dikkatli olun."]},
p3:{label:"Sunum Sonrası",body:[
"İlginiz için teşekkürler! En çok ne ilginizi çekti?",
"*Adayın cevabını dinleyin.*",
"İlk aşama tamamlandı. Şimdi karar vermeniz gerekmiyor.",
"Size son değerlendirme testinin linkini göndereceğim, 10 dakika sürer. 19 puan veya daha fazla alırsanız, yarınki görüşme için iki saat seçeneği sunacağız.",
"Sorularınızı not edin, yarın onları ve işe başlama koşullarını konuşacağız. Başarılar! Yarın görüşmek üzere!"]},
b4:{label:"Karar Görüşmesi Öncesi",body:[
"Merhaba {C}! Sizi tekrar görmek güzel. Testi geçtiğiniz için tebrikler! Bugün ikinci ve son aşama.",
"Dünkü görüşmeden sonra aklınızda neler oluştu?",
"*Adayın cevabını dinleyin.*",
"Önce Aleks’in karar görüşmesini izleyeceğiz, 20 dakika: Aleks orada güncel sorular soruyor. Ardından işe başlama koşullarını öğreneceksiniz, 10 dakika. Kalan zamanı sorularınıza ayıracağız.",
"Başlayalım mı?"]},
p4:{label:"Karar Görüşmesi Sonrası",body:[
"Sorularınızdan hangilerine cevap aldınız?",
"*Adayı dinleyin.*",
"İşin nasıl işlediğini ve gelirin nereden geldiğini artık biliyorsunuz. Geriye nereden başlayacağınızı netleştirmek kaldı.",
"Dört başlangıç seçeneği var. Koşulları izleyelim mi?"]},
p5:{label:"İşe Başlama Koşulları Sonrası",body:[
"{C}, artık ürünleri, işi, Başarı Akademisinin sistemini ve işe başlama koşullarını biliyorsunuz.",
"Sorunuz veya tereddüdünüz kaldı mı?",
"*Adayı dinleyin ve sorularını cevaplayın.*",
"Ürünleri kendimiz kullanıyor, bu işi kuruyor ve birlikte büyüyebileceğimiz insanları arıyoruz.",
"Size hangisi daha yakın: kendiniz için ürünler mi, yoksa bizimle birlikte kendi işiniz mi?"],
branches:[
{t:"Ortak olmaya karar verdiyse",body:[
"Kararınız için tebrikler! Ekibimize hoş geldiniz!",
"Başlangıçta size destek olacak ve büyümenize yardımcı olacağız.",
"!Başarılı bir başlangıç sizin kartvizitinizdir. İki faktörden oluşur: hangi paketi seçtiğiniz ve ne kadar hızlı başladığınız.",
"Bu neden önemli: görüşmeden sonra insanlar bilinçaltında kendilerinden önce başlayanların yolunu tekrarlar. «Üçüncü paketi seçtim ve ilk hafta başladım» demek, «en küçük paketi aldım ve üç hafta karar veremedim» demekten çok daha güçlü duyulur.",
"!Birinci faktör: hız. Haftada bir, her pazartesi yeni başlayanlar için yeni bir eğitim dönemi başlar: «Başarı Akademisi Sistemi».",
"!En yakın ilk eğitim mükemmel sonuçtur. İkincisi iyi sonuç. Üçüncüsü son şans.",
"Örneğin görüşme cuma günüydü: cumartesi, pazar ya da pazartesi eğitim başlamadan önce ürünleri seçip paketinizi alırsınız ve ilk eğitime katılırsınız. Yetişemezseniz alışverişi sonraki hafta yaparsınız ve bir sonraki pazartesiye katılırsınız. Onu da kaçırırsanız üçüncü pazartesi kalır: son şans.",
"!İkinci faktör: paket. Dört paket var: paket ne kadar büyükse başlangıcınız o kadar güçlü olur.",
"Başlangıcınız hemen sizin hikâyeniz olur: onu her yerde anlatacaksınız ve doğru olacak. Başlangıç ne kadar güçlü olursa, yani paket büyük ve eğitim erken, o kadar etkili olursunuz: yeni ortaklar sizin adımlarınızı tekrarlar. Bu, büyümenizi hızlandırır.",
"İşte hız sizin için önemliyse mükemmel sonucu seçin. Hız o kadar önemli değilse iyi sonucu. «Ne olursa olsun» diyorsanız son şansa da yetişirsiniz: kalkan trene de atlanabilir.",
"Siz hangi sonucu seçiyorsunuz?",
"Dört başlangıç seçeneğinden hangisini seçiyorsunuz?",
"*Seçimin nedenini sorun.*",
"Hedeflerinize ve bütçenize uygun seçeneği birlikte belirleyelim.",
"Kayda başlayalım!"]},
{t:"Sadece ürünlerle ilgileniyorsa",body:[
"Harika! Ortaklarımızın çoğu ürünlerle başladı.",
"Şimdi size ürün videosunu göndereceğim: izleyin ve ilginizi çekenleri işaretleyin.",
"Sonra konuşuruz, siparişte size yardımcı olurum.",
"*Adaya ana sayfadaki «Ürün videosu (modül 4)» bölümünden link gönderin. Seçimi videonun altındaki tabloda görünecek.*"]},
{t:"Tereddüt ediyorsa",body:[
"Anlıyorum, tereddüt etmek normal.",
"Bugün karar vermenizi ne engelliyor: para, zaman, deneyim ya da başka bir şey mi?",
"*Nedeni öğrenin ve konuşun.*",
"Bu konuyu çözersek bizimle başlar mısınız?"]},
{t:"Düşünmek istiyorsa",body:[
"Elbette. Tam olarak neyi düşünmek istiyorsunuz? Belki hemen netleştirebiliriz.",
"*Zamana ihtiyacı varsa, bir sonraki konuşma için tarih ve saat belirleyin.*"]}]}},
az:{
intro:{label:"Tanışlıq",body:[
"Salam, {C}! Uğur Akademiyasının biznes müsahibəsinə xoş gəlmisiniz.",
"Sizi {I} dəvət edib, biz onu çox dəyərləndiririk.",
"Bu gün gəlməyinizə nə səbəb oldu?",
"*Namizədin cavabını dinləyin.*",
"Görüş bir saatdan az çəkəcək. Uğur Akademiyası ilə öz biznesinizi necə qurmağı öyrənəcəksiniz.",
"Müsahibənin qaydası belədir. Əvvəlcə sizi Alekslə tanış edəcəyəm: onun uğur hekayəsini, sonra isə biznes imkanları haqqında məlumat aldığı təqdimatı dinləyəcəksiniz. Onun nümunəsində bu gün buraya almağa gəldiyiniz məlumatı əldə edəcəksiniz.",
"Diqqətli olun: 30 dəqiqədən sonra sizə bu videomateriallar üzrə sualları olan yekun test göndərəcəyik. Bununla diqqətinizin, istəyinizin və potensialınızın səviyyəsini anlayacağıq və bu, sizinlə bağlı qərar verməyimizə kömək edəcək.",
"Rahat əyləşin, ilk materiala baxırıq — 7 dəqiqə."]},
p2:{label:"Uğur hekayəsindən sonra",body:[
"Aleksin hekayəsi sizə necə gəldi?",
"*Qısa cavabı dinləyin.*",
"İndi onun yolunun necə başladığına baxaq.",
"Bu görüşdə sizə lazım olan məlumat var. Diqqətli olun."]},
p3:{label:"Təqdimatdan sonra",body:[
"Diqqətiniz üçün təşəkkürlər! Sizi ən çox nə maraqlandırdı?",
"*Namizədin cavabını dinləyin.*",
"Birinci mərhələ başa çatdı. İndi qərar vermək lazım deyil.",
"Sizə yekun testin linkini göndərəcəyəm, 10 dəqiqə çəkir. 19 və daha çox bal toplasanız, sabahkı görüş üçün iki vaxt təklif edəcəyik.",
"Suallarınızı qeyd edin, sabah onları və başlanğıc şərtlərini müzakirə edəcəyik. Uğurlar! Sabaha qədər!"]},
b4:{label:"Yekun görüşdən əvvəl",body:[
"Salam, {C}! Sizi yenidən görməyə şadıq. Testdən keçdiyiniz üçün təbriklər! Bu gün ikinci, yekun mərhələdir.",
"Dünənki görüşdən sonra hansı fikirləriniz yarandı?",
"*Namizədin cavabını dinləyin.*",
"Əvvəlcə Aleksin yekun görüşünə baxacağıq, 20 dəqiqə: orada Aleks aktual suallar verir. Sonra başlanğıc şərtləri ilə tanış olacaqsınız, 10 dəqiqə. Qalan vaxtı sizin suallarınıza ayıracağıq.",
"Başlayaq?"]},
p4:{label:"Yekun görüşdən sonra",body:[
"Hansı suallarınıza artıq cavab aldınız?",
"*Namizədi dinləyin.*",
"Biznesin necə qurulduğunu və gəlirin haradan gəldiyini artıq bilirsiniz. Haradan başlamağı aydınlaşdırmaq qalır.",
"Dörd başlanğıc variantı var. Şərtlərə baxaq?"]},
p5:{label:"Başlanğıc şərtlərindən sonra",body:[
"{C}, artıq məhsulları, biznesi, Uğur Akademiyasının sistemini və başlanğıc şərtlərini bilirsiniz.",
"Sualınız və ya şübhəniz qaldımı?",
"*Namizədi dinləyin və suallarını cavablandırın.*",
"Biz məhsullardan özümüz istifadə edir, bu biznesi qurur və birlikdə böyüyəcəyimiz insanları axtarırıq.",
"Sizə hansı daha yaxındır: özünüz üçün məhsullar, yoxsa bizimlə birlikdə öz biznesiniz?"],
branches:[
{t:"Tərəfdaş olmağa qərar veribsə",body:[
"Qərarınız münasibətilə təbrik edirəm! Komandaya xoş gəlmisiniz!",
"Başlanğıcda sizə dəstək olacaq və böyüməyinizə kömək edəcəyik.",
"!Uğurlu başlanğıc — sizin vizit kartınızdır. O, iki amildən ibarətdir: hansı paketi seçirsiniz və nə qədər tez başlayırsınız.",
"Bu niyə vacibdir: görüşdən sonra insanlar şüuraltı olaraq özlərindən əvvəl başlayanların yolunu təkrarlayırlar. «Üçüncü paketi seçdim və elə birinci həftə başladım» sözü «ən kiçik paketi aldım və üç həftə qərar verə bilmədim» sözündən qat-qat güclü səslənir.",
"!Birinci amil — sürət. Həftədə bir dəfə, hər bazar ertəsi yeni başlayanlar üçün yeni təlim dövrü başlayır — «Uğur Akademiyası Sistemi».",
"!Ən yaxın birinci təlim — əla nəticə. İkinci — yaxşı nəticə. Üçüncü — son şans.",
"Məsələn, görüş cümə günü olub: şənbə, bazar və ya bazar ertəsi təlim başlamazdan əvvəl məhsulları seçir, paket alır və birinci təlimə düşürsünüz. Çatdırmasanız, alışı növbəti həftə edirsiniz və növbəti bazar ertəsinə düşürsünüz. Bunu da buraxsanız, üçüncü bazar ertəsi qalır — son şans.",
"!İkinci amil — paket. Dörd paket var: paket nə qədər böyükdürsə, başlanğıcınız bir o qədər güclüdür.",
"Başlanğıcınız dərhal sizin hekayənizə çevrilir: onu hər yerdə danışacaqsınız və bu, həqiqət olacaq. Başlanğıc nə qədər güclü olsa — paket böyük, təlim tez, — bir o qədər effektiv olacaqsınız: yeni partnyorlar sizin addımlarınızı təkrarlayacaq. Bu, böyüməyinizi sürətləndirəcək.",
"Biznesdə sürət sizin üçün vacibdirsə — əla nəticəni seçin. Sürət o qədər də vacib deyilsə — yaxşı nəticəni. Yox, əgər «necə alınsa, elə olsun» deyirsinizsə — son şansa da çatarsınız: gedən qatara da tullanmaq olar.",
"Siz hansı nəticəni seçirsiniz?",
"Dörd başlanğıc variantından hansını seçirsiniz?",
"*Seçimin səbəbini dəqiqləşdirin.*",
"Məqsədlərinizə və büdcənizə uyğun variantı birlikdə seçək.",
"Qeydiyyata başlayaq!"]},
{t:"Yalnız məhsullar maraqlandırırsa",body:[
"Əla! Tərəfdaşlarımızın çoxu məhsullardan başlayıb.",
"İndi sizə məhsullar haqqında video göndərəcəyəm: baxın və sizi maraqlandıranları qeyd edin.",
"Sonra danışarıq, sifarişdə sizə kömək edərəm.",
"*Namizədə ana səhifədəki «Məhsullar haqqında video (modul 4)» bölməsindən link göndərin. Onun seçimi videonun altındakı cədvəldə görünəcək.*"]},
{t:"Şübhə edirsə",body:[
"Başa düşürəm, şübhə etmək normaldır.",
"Bu gün qərar verməyinizə nə mane olur: pul, vaxt, təcrübə, yoxsa başqa bir şey?",
"*Səbəbi aydınlaşdırın və müzakirə edin.*",
"Bu məsələni həll etsək, bizimlə başlayarsınızmı?"]},
{t:"Düşünmək istəyirsə",body:[
"Əlbəttə. Məhz nə barədə düşünmək istəyirsiniz? Bəlkə elə indi aydınlaşdıraq.",
"*Vaxta ehtiyacı varsa, növbəti söhbət üçün tarix və saat razılaşdırın.*"]}]}},
en:{
intro:{label:"Welcome",body:[
"Hello, {C}! Welcome to your Success Academy business interview.",
"You were invited by {I}, someone we truly value.",
"What made you come today?",
"*Listen to the candidate’s answer.*",
"The meeting will take less than an hour. You will learn how to build your own business with Success Academy.",
"Here is how the interview goes. First I will introduce you to Alex: you will hear his success story and then the presentation where he learned about the business opportunities. Through his example you will get the information you came here for today.",
"Please pay attention: in 30 minutes we will send you the final test with questions about these videos. It shows us your level of attention, motivation and potential, and helps us make a decision about you.",
"Make yourself comfortable — we are watching the first video, 7 minutes."]},
p2:{label:"After the success story",body:[
"How did you like Alex’s story?",
"*Listen to the short answer.*",
"Now let’s see where his journey began.",
"This meeting has the information you need. Pay attention."]},
p3:{label:"After the presentation",body:[
"Thank you for your attention! What interested you most?",
"*Listen to the candidate’s answer.*",
"The first stage is complete. You don’t need to decide now.",
"I’ll send you a link to the final test; it takes 10 minutes. If you score 19 points or more, we will offer you two times for tomorrow’s meeting.",
"Write down your questions — tomorrow we will go through them and the starting conditions. Good luck! See you tomorrow!"]},
b4:{label:"Before the final meeting",body:[
"Hello, {C}! Glad to see you again. Congratulations on the test! Today is the second, final stage.",
"What thoughts came to you after yesterday’s meeting?",
"*Listen to the candidate’s answer.*",
"First we will watch Alex’s final meeting, 20 minutes: there Alex asks the questions that matter. Then you will learn about the starting conditions, 10 minutes. The rest of the time is for your remaining questions.",
"Shall we start?"]},
p4:{label:"After the final meeting",body:[
"Which of your questions have already been answered?",
"*Listen to the candidate.*",
"You already know how the business works and where the income comes from. What remains is where to start.",
"There are four ways to start. Shall we watch the conditions?"]},
p5:{label:"After the starting conditions",body:[
"{C}, now you know the products, the business, the Success Academy system and the starting conditions.",
"Any questions or doubts left?",
"*Listen and answer the questions.*",
"We use the products ourselves, build this business and look for people to grow with.",
"What is closer to you: the products for yourself, or your own business together with us?"],
branches:[
{t:"If they decided to become a partner",body:[
"Congratulations on your decision! Welcome to the team!",
"We will support you at the start and help you grow.",
"!A successful start is your business card. It is made of two factors: which pack you choose and how fast you start.",
"Why it matters: after the meeting people subconsciously repeat the path of those who started before them. «I chose the third pack and started in the very first week» sounds much stronger than «I took the smallest pack and took three weeks to decide».",
"!Factor one: speed. Once a week, every Monday, a new training cycle for newcomers starts: «Success Academy System».",
"!The first nearest training is an excellent result. The second is a good result. The third is the last chance.",
"For example, the meeting was on Friday: on Saturday, Sunday or Monday before the training starts you choose the products, buy a pack and join the first training. If you miss it, you buy during the next week and join the following Monday. If you miss that too, the third Monday is left: the last chance.",
"!Factor two: the pack. There are four packs: the bigger the pack, the stronger your start.",
"Your start becomes your story right away: you will tell it everywhere, and it will be true. The stronger the start, a bigger pack and an earlier training, the more effective you will be: new partners will repeat your steps. This speeds up your growth.",
"If speed in business matters to you, choose the excellent result. If speed is not that important, the good result. And if you say «whatever happens, happens», you can still make the last chance: you can jump on a leaving train too.",
"Which result do you choose?",
"Which of the four starting options do you choose?",
"*Ask why they chose it.*",
"Let’s pick the option that fits your goals and budget.",
"Let’s get you registered!"]},
{t:"If interested only in the products",body:[
"Great! Many of our partners started with the products.",
"I’ll send you a video about the products now: watch it and mark what interests you.",
"Then we’ll talk, and I’ll help you with the order.",
"*Send the candidate the link from the «Product video (module 4)» block on the home page. Their choice will appear in the table under the video.*"]},
{t:"If in doubt",body:[
"I understand, doubts are normal.",
"What keeps you from deciding today: money, time, experience or something else?",
"*Find out the reason and discuss it.*",
"If we solve this, will you start with us?"]},
{t:"If they want to think it over",body:[
"Of course. What exactly would you like to think over? Maybe we can sort it out right away.",
"*If they need time, agree on a date and time for the next talk.*"]}]}},
uk:{
intro:{label:"Знайомство",body:[
"Вітаю, {C}! Ласкаво просимо на бізнес-співбесіду Академії успіху.",
"Вас запросив {I}, ми його дуже цінуємо.",
"Що спонукало вас прийти сьогодні?",
"*Вислухайте відповідь кандидата.*",
"Зустріч триватиме менше години. Ви дізнаєтеся, як побудувати власний бізнес з Академією успіху.",
"Порядок співбесіди такий. Спочатку я познайомлю вас з Алексом: ви послухаєте його історію успіху, а потім презентацію, на якій він дізнався про бізнес-можливості. На його прикладі ви отримаєте ту інформацію, по яку сьогодні сюди прийшли.",
"Будьте уважні: через 30 хвилин ми надішлемо вам підсумковий тест із запитаннями за цими відеоматеріалами. Так ми зрозуміємо рівень вашої уважності, бажання й потенціалу, і це допоможе нам ухвалити рішення щодо вас.",
"Влаштовуйтеся зручніше, дивимося перший матеріал — 7 хвилин."]},
p2:{label:"Після історії успіху",body:[
"Як вам історія Алекса?",
"*Вислухайте коротку відповідь.*",
"Тепер подивимося, з чого почався його шлях.",
"На цій зустрічі є потрібна вам інформація. Будьте уважні."]},
p3:{label:"Після презентації",body:[
"Дякую за увагу! Що вас зацікавило найбільше?",
"*Вислухайте відповідь кандидата.*",
"Перший етап завершено. Вирішувати зараз не потрібно.",
"Я надішлю посилання на підсумковий тест, він триває 10 хвилин. Наберете 19 балів і більше — запропонуємо два варіанти часу для завтрашньої зустрічі.",
"Записуйте запитання, завтра розберемо їх і умови старту. Успіхів! До завтра!"]},
b4:{label:"Перед підсумковою зустріччю",body:[
"Вітаю, {C}! Раді знову вас бачити. Вітаємо з тестом! Сьогодні другий, завершальний етап.",
"Які думки з’явилися після вчорашньої зустрічі?",
"*Вислухайте відповідь кандидата.*",
"Спочатку подивимося підсумкову зустріч Алекса, 20 хвилин: там Алекс ставить актуальні запитання. Потім ви дізнаєтеся про умови старту, 10 хвилин. Решту часу приділимо вашим запитанням, що залишилися.",
"Починаємо?"]},
p4:{label:"Після підсумкової зустрічі",body:[
"На які запитання ви вже отримали відповіді?",
"*Вислухайте кандидата.*",
"Як влаштований бізнес і звідки дохід, ви вже знаєте. Залишилося зрозуміти, з чого почати.",
"Є чотири варіанти старту. Дивимося умови?"]},
p5:{label:"Після умов старту",body:[
"{C}, тепер ви знаєте продукцію, бізнес, систему Академії успіху та умови старту.",
"Залишилися запитання чи сумніви?",
"*Вислухайте й дайте відповіді на запитання.*",
"Ми самі користуємося продукцією, будуємо цей бізнес і шукаємо тих, із ким рости разом.",
"Що вам ближче: продукція для себе чи власний бізнес разом із нами?"],
branches:[
{t:"Якщо вирішив стати партнером",body:[
"Вітаю з рішенням! Ласкаво просимо до команди!",
"Ми підтримаємо вас на старті й допоможемо зростати.",
"!Успішний старт — ваша візитна картка. Він складається з двох чинників: який пакет ви обираєте і як швидко починаєте.",
"Чому це важливо: після зустрічі люди підсвідомо повторюють шлях тих, хто починав до них. «Я обрав третій пакет і почав у перший же тиждень» звучить набагато сильніше, ніж «я взяв найменший пакет і вирішував три тижні».",
"!Чинник перший — швидкість. Раз на тиждень, щопонеділка, починається новий цикл навчання для новачків — «Система Академії Успіху».",
"!Перше найближче навчання — відмінний результат. Друге — добрий результат. Третє — останній шанс.",
"Наприклад, зустріч була в п’ятницю: у суботу, неділю або в понеділок до початку навчання ви обираєте продукцію, купуєте пакет і потрапляєте на перше навчання. Не встигли — купуєте протягом наступного тижня й потрапляєте на наступний понеділок. Пропустили й це — лишається третій понеділок, останній шанс.",
"!Чинник другий — пакет. Пакетів чотири: що більший пакет, то сильніший ваш старт.",
"Ваш старт одразу стає вашою історією: ви розповідатимете її всюди, і це буде правда. Що сильніший старт — більший пакет і раніше навчання, — то ефективнішими ви будете: нові партнери повторюватимуть ваші кроки. Це пришвидшить ваше зростання.",
"Якщо вам важлива швидкість у бізнесі — обирайте відмінний результат. Якщо швидкість не така важлива — добрий результат. А якщо як вийде, так і вийде — встигнете й на останній шанс: у потяг, що вже рушає, теж можна заскочити.",
"Який результат обираєте ви?",
"Який із чотирьох варіантів старту ви обираєте?",
"*Уточніть причину вибору.*",
"Підберемо варіант під ваші цілі та бюджет.",
"Переходимо до реєстрації!"]},
{t:"Якщо цікавить лише продукція",body:[
"Чудово! Багато наших партнерів починали з продукції.",
"Зараз надішлю вам відео про продукцію: перегляньте й позначте, що вас цікавить.",
"Потім зідзвонимося, і я допоможу із замовленням.",
"*Надішліть кандидату посилання з блоку «Відео про продукцію (модуль 4)» на головній сторінці. Його вибір з’явиться в таблиці під відео.*"]},
{t:"Якщо сумнівається",body:[
"Розумію, сумніви — це нормально.",
"Що заважає вирішити сьогодні: гроші, час, досвід чи щось інше?",
"*З’ясуйте причину й обговоріть її.*",
"Якщо вирішимо це питання, почнете з нами?"]},
{t:"Якщо хоче подумати",body:[
"Звісно. Над чим саме хочете подумати? Можливо, розберемося одразу.",
"*Якщо потрібен час, домовтеся про дату й час наступної розмови.*"]}]}},
ka:{
intro:{label:"გაცნობა",body:[
"გამარჯობა, {C}! კეთილი იყოს თქვენი მობრძანება წარმატების აკადემიის ბიზნეს-გასაუბრებაზე.",
"თქვენ მოგიწვიათ {I} — ადამიანმა, რომელსაც ძალიან ვაფასებთ.",
"რამ გადაგაწყვეტინათ დღეს მოსვლა?",
"*მოუსმინეთ კანდიდატის პასუხს.*",
"შეხვედრა ერთ საათზე ნაკლებს გაგრძელდება. გაიგებთ, როგორ ააშენოთ საკუთარი ბიზნესი წარმატების აკადემიასთან ერთად.",
"გასაუბრების რიგი ასეთია. ჯერ გაგაცნობთ ალექსს: მოისმენთ მის წარმატების ისტორიას, შემდეგ კი პრეზენტაციას, სადაც მან ბიზნეს-შესაძლებლობების შესახებ შეიტყო. მისი მაგალითით მიიღებთ იმ ინფორმაციას, რისთვისაც დღეს აქ მოხვედით.",
"იყავით ყურადღებით: 30 წუთში გამოგიგზავნით შემაჯამებელ ტესტს ამ ვიდეომასალების შესახებ კითხვებით. ასე გავიგებთ თქვენი ყურადღების, სურვილისა და პოტენციალის დონეს, და ეს დაგვეხმარება თქვენთან დაკავშირებით გადაწყვეტილების მიღებაში.",
"მოეწყვეთ კომფორტულად, ვუყურებთ პირველ მასალას — 7 წუთი."]},
p2:{label:"წარმატების ისტორიის შემდეგ",body:[
"როგორ მოგეწონათ ალექსის ისტორია?",
"*მოუსმინეთ მოკლე პასუხს.*",
"ახლა ვნახოთ, საიდან დაიწყო მისი გზა.",
"ამ შეხვედრაზე თქვენთვის საჭირო ინფორმაციაა. იყავით ყურადღებით."]},
p3:{label:"პრეზენტაციის შემდეგ",body:[
"გმადლობთ ყურადღებისთვის! ყველაზე მეტად რა დაგაინტერესათ?",
"*მოუსმინეთ კანდიდატის პასუხს.*",
"პირველი ეტაპი დასრულდა. ახლა გადაწყვეტილების მიღება საჭირო არ არის.",
"გამოგიგზავნით შემაჯამებელი ტესტის ბმულს, ის 10 წუთს გაგრძელდება. თუ 19 ან მეტ ქულას დააგროვებთ, ხვალინდელი შეხვედრისთვის ორ დროს შემოგთავაზებთ.",
"ჩაიწერეთ კითხვები, ხვალ განვიხილავთ მათ და დაწყების პირობებს. წარმატებები! ხვალამდე!"]},
b4:{label:"შემაჯამებელ შეხვედრამდე",body:[
"გამარჯობა, {C}! მოხარულები ვართ, რომ კვლავ გხედავთ. გილოცავთ ტესტს! დღეს მეორე, დასკვნითი ეტაპია.",
"რა ფიქრები გაგიჩნდათ გუშინდელი შეხვედრის შემდეგ?",
"*მოუსმინეთ კანდიდატის პასუხს.*",
"ჯერ ვნახავთ ალექსის შემაჯამებელ შეხვედრას, 20 წუთი: იქ ალექსი აქტუალურ კითხვებს სვამს. შემდეგ გაიგებთ დაწყების პირობებს, 10 წუთი. დარჩენილ დროს თქვენს დარჩენილ კითხვებს დავუთმობთ.",
"დავიწყოთ?"]},
p4:{label:"შემაჯამებელი შეხვედრის შემდეგ",body:[
"რომელ კითხვებზე მიიღეთ უკვე პასუხი?",
"*მოუსმინეთ კანდიდატს.*",
"როგორ არის მოწყობილი ბიზნესი და საიდან მოდის შემოსავალი, უკვე იცით. დარჩა გაგება, საიდან დაიწყოთ.",
"დაწყების ოთხი ვარიანტი არსებობს. ვნახოთ პირობები?"]},
p5:{label:"დაწყების პირობების ჩვენების შემდეგ",body:[
"{C}, ახლა უკვე იცნობთ პროდუქციას, ბიზნესს, წარმატების აკადემიის სისტემას და დაწყების პირობებს.",
"დაგრჩათ კითხვები ან ეჭვები?",
"*მოუსმინეთ და უპასუხეთ კითხვებს.*",
"ჩვენ თვითონ ვიყენებთ პროდუქციას, ვაშენებთ ამ ბიზნესს და ვეძებთ ადამიანებს, ვისთან ერთადაც გავიზრდებით.",
"რა არის თქვენთვის უფრო ახლოს: პროდუქცია საკუთარი თავისთვის თუ საკუთარი ბიზნესი ჩვენთან ერთად?"],
branches:[
{t:"თუ პარტნიორობა გადაწყვიტა",body:[
"გილოცავთ გადაწყვეტილებას! კეთილი იყოს თქვენი მობრძანება გუნდში!",
"დაწყებისას მხარს დაგიჭერთ და ზრდაში დაგეხმარებით.",
"!წარმატებული სტარტი თქვენი სავიზიტო ბარათია. ის ორი ფაქტორისგან შედგება: რომელ პაკეტს ირჩევთ და რამდენად სწრაფად იწყებთ.",
"რატომ არის ეს მნიშვნელოვანი: შეხვედრის შემდეგ ადამიანები ქვეცნობიერად იმეორებენ მათ გზას, ვინც მათზე ადრე დაიწყო. «მესამე პაკეტი ავირჩიე და პირველივე კვირაში დავიწყე» ბევრად უფრო ძლიერად ჟღერს, ვიდრე «ყველაზე პატარა პაკეტი ავიღე და სამი კვირა ვფიქრობდი».",
"!პირველი ფაქტორი — სიჩქარე. კვირაში ერთხელ, ყოველ ორშაბათს, ახალბედებისთვის იწყება სწავლების ახალი ციკლი — «წარმატების აკადემიის სისტემა».",
"!პირველი უახლოესი სწავლება შესანიშნავი შედეგია. მეორე — კარგი შედეგი. მესამე — ბოლო შანსი.",
"მაგალითად, შეხვედრა პარასკევს იყო: შაბათს, კვირას ან ორშაბათს სწავლების დაწყებამდე ირჩევთ პროდუქციას, ყიდულობთ პაკეტს და ხვდებით პირველ სწავლებაზე. თუ ვერ მოასწარით, ყიდვას შემდეგ კვირაში აკეთებთ და ხვდებით შემდეგ ორშაბათს. თუ ესეც გამოგრჩათ, რჩება მესამე ორშაბათი — ბოლო შანსი.",
"!მეორე ფაქტორი — პაკეტი. პაკეტი ოთხია: რაც უფრო დიდია პაკეტი, მით უფრო ძლიერია თქვენი სტარტი.",
"თქვენი სტარტი მაშინვე თქვენს ისტორიად იქცევა: ყველგან მოყვებით და ეს სიმართლე იქნება. რაც უფრო ძლიერია სტარტი — დიდი პაკეტი და ადრეული სწავლება, — მით უფრო ეფექტური იქნებით: ახალი პარტნიორები გაიმეორებენ თქვენს ნაბიჯებს. ეს დააჩქარებს თქვენს ზრდას.",
"თუ ბიზნესში სიჩქარე გიმნიშვნელოვანია — აირჩიეთ შესანიშნავი შედეგი. თუ სიჩქარე არც ისე მნიშვნელოვანია — კარგი შედეგი. ხოლო თუ «როგორც გამოვა, ისე იყოს» — ბოლო შანსსაც მოასწრებთ: მიმავალ მატარებელშიც შეიძლება ახტომა.",
"რომელ შედეგს ირჩევთ თქვენ?",
"დაწყების ოთხი ვარიანტიდან რომელს ირჩევთ?",
"*დააზუსტეთ არჩევანის მიზეზი.*",
"შევარჩიოთ ვარიანტი თქვენი მიზნებისა და ბიუჯეტის მიხედვით.",
"გადავიდეთ რეგისტრაციაზე!"]},
{t:"თუ მხოლოდ პროდუქცია აინტერესებს",body:[
"შესანიშნავია! ჩვენი ბევრი პარტნიორი პროდუქციით დაიწყო.",
"ახლა გამოგიგზავნით ვიდეოს პროდუქციის შესახებ: ნახეთ და მონიშნეთ, რაც გაინტერესებთ.",
"შემდეგ დაგირეკავთ და შეკვეთაში დაგეხმარებით.",
"*გაუგზავნეთ კანდიდატს ბმული მთავარ გვერდზე არსებული ბლოკიდან «ვიდეო პროდუქციის შესახებ (მოდული 4)». მისი არჩევანი ვიდეოს ქვემოთ ცხრილში გამოჩნდება.*"]},
{t:"თუ ეჭვი ეპარება",body:[
"მესმის, ეჭვები ნორმალურია.",
"რა გიშლით ხელს დღეს გადაწყვეტაში: ფული, დრო, გამოცდილება თუ სხვა რამ?",
"*გაარკვიეთ მიზეზი და განიხილეთ.*",
"თუ ამ საკითხს მოვაგვარებთ, დაიწყებთ ჩვენთან ერთად?"]},
{t:"თუ სურს დაფიქრება",body:[
"რა თქმა უნდა. კონკრეტულად რაზე გსურთ დაფიქრება? შესაძლოა, ახლავე გავარკვიოთ.",
"*თუ დრო სჭირდება, შეუთანხმდით შემდეგი საუბრის თარიღსა და დროს.*"]}]}},
uz:{
intro:{label:"Tanishuv",body:[
"Assalomu alaykum, {C}! Muvaffaqiyat akademiyasining biznes-suhbatiga xush kelibsiz.",
"Sizni {I} taklif qildi, biz uni juda qadrlaymiz.",
"Bugun kelishingizga nima sabab bo‘ldi?",
"*Nomzodning javobini tinglang.*",
"Uchrashuv bir soatdan kamroq davom etadi. Muvaffaqiyat akademiyasi bilan o‘z biznesingizni qanday qurishni bilib olasiz.",
"Suhbat tartibi quyidagicha. Avval sizni Aleks bilan tanishtiraman: uning muvaffaqiyat hikoyasini, keyin esa biznes imkoniyatlari haqida bilib olgan taqdimotini tinglaysiz. Uning misolida bugun bu yerga qaysi ma’lumot uchun kelgan bo‘lsangiz, o‘shani olasiz.",
"Diqqatli bo‘ling: 30 daqiqadan so‘ng sizga shu videomateriallar bo‘yicha savollari bor yakuniy testni yuboramiz. Shu orqali diqqatingiz, xohishingiz va salohiyatingiz darajasini tushunamiz, bu esa siz haqingizda qaror qabul qilishimizga yordam beradi.",
"Qulayroq o‘tiring, birinchi materialni ko‘ramiz — 7 daqiqa."]},
p2:{label:"Muvaffaqiyat hikoyasidan keyin",body:[
"Aleksning hikoyasi sizga qanday tuyuldi?",
"*Qisqa javobni tinglang.*",
"Endi uning yo‘li qayerdan boshlanganini ko‘ramiz.",
"Bu uchrashuvda sizga kerakli ma’lumot bor. Diqqatli bo‘ling."]},
p3:{label:"Taqdimotdan keyin",body:[
"E’tiboringiz uchun rahmat! Sizni eng ko‘p nima qiziqtirdi?",
"*Nomzodning javobini tinglang.*",
"Birinchi bosqich yakunlandi. Hozir qaror qabul qilish shart emas.",
"Sizga yakuniy test havolasini yuboraman, u 10 daqiqa davom etadi. 19 ball va undan ko‘p to‘plasangiz, ertangi uchrashuv uchun ikki vaqt taklif qilamiz.",
"Savollaringizni yozib boring, ertaga ularni va boshlash shartlarini ko‘rib chiqamiz. Omad! Ertagacha!"]},
b4:{label:"Yakuniy uchrashuvdan oldin",body:[
"Assalomu alaykum, {C}! Sizni yana ko‘rganimizdan xursandmiz. Test bilan tabriklaymiz! Bugun ikkinchi, yakuniy bosqich.",
"Kechagi uchrashuvdan keyin qanday fikrlar paydo bo‘ldi?",
"*Nomzodning javobini tinglang.*",
"Avval Aleksning yakuniy uchrashuvini ko‘ramiz, 20 daqiqa: u yerda Aleks dolzarb savollarni beradi. Keyin boshlash shartlari bilan tanishasiz, 10 daqiqa. Qolgan vaqtni qolgan savollaringizga ajratamiz.",
"Boshlaymizmi?"]},
p4:{label:"Yakuniy uchrashuvdan keyin",body:[
"Qaysi savollaringizga allaqachon javob oldingiz?",
"*Nomzodni tinglang.*",
"Biznes qanday tuzilgani va daromad qayerdan kelishini endi bilasiz. Qayerdan boshlashni tushunish qoldi.",
"Boshlashning to‘rtta varianti bor. Shartlarni ko‘ramizmi?"]},
p5:{label:"Boshlash shartlaridan keyin",body:[
"{C}, endi siz mahsulotlar, biznes, Muvaffaqiyat akademiyasi tizimi va boshlash shartlarini bilasiz.",
"Savol yoki shubhalaringiz qoldimi?",
"*Tinglang va savollarga javob bering.*",
"Biz mahsulotlardan o‘zimiz foydalanamiz, bu biznesni quramiz va birga o‘sadigan insonlarni izlaymiz.",
"Sizga qaysi biri yaqinroq: o‘zingiz uchun mahsulotlarmi yoki biz bilan birga o‘z biznesingizmi?"],
branches:[
{t:"Agar hamkor bo‘lishga qaror qilsa",body:[
"Qaroringiz bilan tabriklayman! Jamoaga xush kelibsiz!",
"Boshlanishda sizni qo‘llab-quvvatlaymiz va o‘sishingizga yordam beramiz.",
"!Muvaffaqiyatli boshlanish — sizning tashrif qog‘ozingiz. U ikki omildan iborat: qaysi paketni tanlaysiz va qanchalik tez boshlaysiz.",
"Bu nega muhim: uchrashuvdan keyin odamlar ongsiz ravishda o‘zlaridan oldin boshlaganlarning yo‘lini takrorlaydi. «Uchinchi paketni tanladim va birinchi haftadayoq boshladim» degan gap «eng kichik paketni oldim va uch hafta qaror qila olmadim» degandan ancha kuchli eshitiladi.",
"!Birinchi omil — tezlik. Haftada bir marta, har dushanba yangi boshlovchilar uchun yangi o‘qish sikli boshlanadi — «Muvaffaqiyat akademiyasi tizimi».",
"!Eng yaqin birinchi o‘qish — a’lo natija. Ikkinchisi — yaxshi natija. Uchinchisi — so‘nggi imkoniyat.",
"Masalan, uchrashuv juma kuni bo‘lgan: shanba, yakshanba yoki dushanba kuni o‘qish boshlanishidan oldin mahsulotlarni tanlaysiz, paket sotib olasiz va birinchi o‘qishga tushasiz. Ulgurmasangiz, xaridni keyingi hafta qilasiz va keyingi dushanbaga tushasiz. Buni ham o‘tkazib yuborsangiz, uchinchi dushanba qoladi — so‘nggi imkoniyat.",
"!Ikkinchi omil — paket. To‘rtta paket bor: paket qanchalik katta bo‘lsa, boshlanishingiz shunchalik kuchli bo‘ladi.",
"Boshlanishingiz darhol sizning hikoyangizga aylanadi: uni hamma joyda aytib berasiz va bu haqiqat bo‘ladi. Boshlanish qanchalik kuchli bo‘lsa — paket katta, o‘qish erta, — shunchalik samarali bo‘lasiz: yangi hamkorlar sizning qadamlaringizni takrorlaydi. Bu o‘sishingizni tezlashtiradi.",
"Biznesda tezlik siz uchun muhim bo‘lsa — a’lo natijani tanlang. Tezlik unchalik muhim bo‘lmasa — yaxshi natijani. Agar «qanday bo‘lsa, shunday bo‘laversin» desangiz — so‘nggi imkoniyatga ham ulgurasiz: jo‘nab ketayotgan poyezdga ham sakrab chiqish mumkin.",
"Siz qaysi natijani tanlaysiz?",
"Boshlashning to‘rt variantidan qaysi birini tanlaysiz?",
"*Tanlov sababini aniqlang.*",
"Maqsadlaringiz va byudjetingizga mos variantni birga tanlaymiz.",
"Ro‘yxatdan o‘tishni boshlaymiz!"]},
{t:"Agar faqat mahsulotlar qiziqtirsa",body:[
"Ajoyib! Ko‘plab hamkorlarimiz mahsulotlardan boshlagan.",
"Hozir sizga mahsulotlar haqida video yuboraman: ko‘ring va sizni qiziqtirganlarini belgilang.",
"Keyin qo‘ng‘iroqlashamiz, buyurtmada yordam beraman.",
"*Nomzodga bosh sahifadagi «Mahsulotlar haqida video (4-modul)» blokidan havola yuboring. Uning tanlovi video ostidagi jadvalda paydo bo‘ladi.*"]},
{t:"Agar shubhalansa",body:[
"Tushunaman, shubhalar — bu normal holat.",
"Bugun qaror qabul qilishingizga nima xalaqit bermoqda: pul, vaqt, tajriba yoki boshqa narsa?",
"*Sababini aniqlang va muhokama qiling.*",
"Agar bu masalani hal qilsak, biz bilan boshlaysizmi?"]},
{t:"Agar o‘ylab ko‘rmoqchi bo‘lsa",body:[
"Albatta. Aynan nima haqida o‘ylab ko‘rmoqchisiz? Balki hoziroq aniqlab olarmiz.",
"*Agar vaqt kerak bo‘lsa, keyingi suhbat uchun sana va vaqtni kelishib oling.*"]}]}},
kk:{
intro:{label:"Танысу",body:[
"Сәлеметсіз бе, {C}! Табыс академиясының бизнес-сұхбатына қош келдіңіз.",
"Сізді {I} шақырды, біз оны қатты бағалаймыз.",
"Бүгін келуіңізге не себеп болды?",
"*Үміткердің жауабын тыңдаңыз.*",
"Кездесу бір сағаттан аз уақыт алады. Табыс академиясымен өз бизнесіңізді қалай құруға болатынын білесіз.",
"Сұхбаттың тәртібі мынадай. Алдымен сізді Алекспен таныстырамын: оның табыс тарихын, содан кейін бизнес мүмкіндіктері туралы білген таныстырылымын тыңдайсыз. Оның мысалында бүгін осында не үшін келсеңіз, сол ақпаратты аласыз.",
"Мұқият болыңыз: 30 минуттан кейін сізге осы бейнематериалдар бойынша сұрақтары бар қорытынды тест жібереміз. Осылайша зейініңіздің, ниетіңіздің және әлеуетіңіздің деңгейін түсінеміз, бұл сіз туралы шешім қабылдауымызға көмектеседі.",
"Жайғасып отырыңыз, бірінші материалды көреміз — 7 минут."]},
p2:{label:"Табыс тарихынан кейін",body:[
"Алекстің тарихы сізге қалай әсер етті?",
"*Қысқа жауапты тыңдаңыз.*",
"Енді оның жолы неден басталғанын көрейік.",
"Бұл кездесуде сізге қажетті ақпарат бар. Мұқият болыңыз."]},
p3:{label:"Таныстырылымнан кейін",body:[
"Назарыңызға рақмет! Сізді ең көп не қызықтырды?",
"*Үміткердің жауабын тыңдаңыз.*",
"Бірінші кезең аяқталды. Қазір шешім қабылдаудың қажеті жоқ.",
"Сізге қорытынды тесттің сілтемесін жіберемін, ол 10 минут алады. 19 және одан көп балл жинасаңыз, ертеңгі кездесуге екі уақыт ұсынамыз.",
"Сұрақтарыңызды жазып отырыңыз, ертең оларды және бастау шарттарын талқылаймыз. Сәттілік! Ертеңге дейін!"]},
b4:{label:"Қорытынды кездесуге дейін",body:[
"Сәлеметсіз бе, {C}! Сізді қайта көргенімізге қуаныштымыз. Тестпен құттықтаймыз! Бүгін екінші, қорытынды кезең.",
"Кешегі кездесуден кейін қандай ойлар пайда болды?",
"*Үміткердің жауабын тыңдаңыз.*",
"Алдымен Алекстің қорытынды кездесуін көреміз, 20 минут: онда Алекс өзекті сұрақтар қояды. Содан кейін бастау шарттарымен танысасыз, 10 минут. Қалған уақытты қалған сұрақтарыңызға арнаймыз.",
"Бастаймыз ба?"]},
p4:{label:"Қорытынды кездесуден кейін",body:[
"Қай сұрақтарыңызға жауап алып үлгердіңіз?",
"*Үміткерді тыңдаңыз.*",
"Бизнестің қалай құрылғанын және табыс қайдан келетінін енді білесіз. Неден бастау керегін түсіну қалды.",
"Бастаудың төрт нұсқасы бар. Шарттарды көреміз бе?"]},
p5:{label:"Бастау шарттарынан кейін",body:[
"{C}, енді сіз өнімдерді, бизнесті, Табыс академиясының жүйесін және бастау шарттарын білесіз.",
"Сұрақтар немесе күмәндар қалды ма?",
"*Тыңдаңыз және сұрақтарға жауап беріңіз.*",
"Біз өнімдерді өзіміз қолданамыз, осы бизнесті құрамыз және бірге өсетін адамдарды іздейміз.",
"Сізге қайсысы жақын: өзіңізге арналған өнімдер ме, әлде бізбен бірге өз бизнесіңіз бе?"],
branches:[
{t:"Серіктес болуға шешім қабылдаса",body:[
"Шешіміңізбен құттықтаймын! Командаға қош келдіңіз!",
"Бастауда сізге қолдау көрсетеміз және өсуіңізге көмектесеміз.",
"!Сәтті бастау — сіздің визит картаңыз. Ол екі фактордан тұрады: қай пакетті таңдайсыз және қаншалықты тез бастайсыз.",
"Бұл неге маңызды: кездесуден кейін адамдар санасыз түрде өздерінен бұрын бастағандардың жолын қайталайды. «Үшінші пакетті таңдадым және бірінші аптада-ақ бастадым» деген сөз «ең кіші пакетті алдым және үш апта шешім қабылдай алмадым» дегеннен әлдеқайда күшті естіледі.",
"!Бірінші фактор — жылдамдық. Аптасына бір рет, әр дүйсенбі сайын жаңадан бастаушыларға арналған жаңа оқу циклі басталады — «Табыс академиясының жүйесі».",
"!Ең жақын бірінші оқу — тамаша нәтиже. Екіншісі — жақсы нәтиже. Үшіншісі — соңғы мүмкіндік.",
"Мысалы, кездесу жұма күні болды: сенбі, жексенбі немесе дүйсенбі күні оқу басталғанға дейін өнімдерді таңдап, пакет сатып аласыз да, бірінші оқуға қатысасыз. Үлгермесеңіз, сатып алуды келесі аптада жасайсыз да, келесі дүйсенбіге қатысасыз. Оны да өткізіп алсаңыз, үшінші дүйсенбі қалады — соңғы мүмкіндік.",
"!Екінші фактор — пакет. Төрт пакет бар: пакет неғұрлым үлкен болса, бастауыңыз соғұрлым күшті болады.",
"Бастауыңыз бірден сіздің тарихыңызға айналады: оны барлық жерде айтып бересіз және бұл шындық болады. Бастау неғұрлым күшті болса — пакет үлкен, оқу ерте, — соғұрлым тиімді боласыз: жаңа серіктестер сіздің қадамдарыңызды қайталайды. Бұл өсуіңізді жеделдетеді.",
"Бизнесте жылдамдық сіз үшін маңызды болса — тамаша нәтижені таңдаңыз. Жылдамдық онша маңызды болмаса — жақсы нәтижені. Ал «қалай болса, солай болсын» десеңіз — соңғы мүмкіндікке де үлгересіз: кетіп бара жатқан пойызға да секіріп мінуге болады.",
"Сіз қай нәтижені таңдайсыз?",
"Бастаудың төрт нұсқасының қайсысын таңдайсыз?",
"*Таңдау себебін нақтылаңыз.*",
"Мақсаттарыңыз бен бюджетіңізге сай нұсқаны бірге таңдайық.",
"Тіркелуге кірісейік!"]},
{t:"Тек өнімдер қызықтырса",body:[
"Керемет! Көптеген серіктестеріміз өнімдерден бастаған.",
"Қазір сізге өнімдер туралы бейне жіберемін: көріп, қызықтырғанын белгілеңіз.",
"Содан кейін хабарласамыз, тапсырыс беруге көмектесемін.",
"*Үміткерге басты беттегі «Өнімдер туралы бейне (4-модуль)» блогынан сілтеме жіберіңіз. Оның таңдауы бейненің астындағы кестеде пайда болады.*"]},
{t:"Күмәнданса",body:[
"Түсінемін, күмән — қалыпты жағдай.",
"Бүгін шешім қабылдауға не кедергі: ақша, уақыт, тәжірибе әлде басқа нәрсе ме?",
"*Себебін анықтап, талқылаңыз.*",
"Егер осы мәселені шешсек, бізбен бірге бастайсыз ба?"]},
{t:"Ойланғысы келсе",body:[
"Әрине. Нақты не туралы ойланғыңыз келеді? Мүмкін, бірден анықтап аламыз.",
"*Уақыт қажет болса, келесі әңгіменің күні мен уақытын келісіңіз.*"]}]}},
mn:{
intro:{label:"Танилцах",body:[
"Сайн байна уу, {C}! Амжилтын академийн бизнес ярилцлагад тавтай морилно уу.",
"Таныг {I} урьсан, бид түүнийг маш их үнэлдэг.",
"Өнөөдөр ирэхэд тань юу түлхэц болсон бэ?",
"*Нэр дэвшигчийн хариултыг сонсоорой.*",
"Уулзалт нэг цагаас бага үргэлжилнэ. Амжилтын академитай хамт өөрийн бизнесийг хэрхэн байгуулахыг мэдэх болно.",
"Ярилцлагын дараалал ийм байна. Эхлээд би таныг Алекстай танилцуулна: та түүний амжилтын түүхийг, дараа нь бизнесийн боломжийн талаар мэдсэн танилцуулгыг нь сонсоно. Түүний жишээн дээр та өнөөдөр юуны төлөө ирсэн тэр мэдээллээ авна.",
"Анхааралтай байгаарай: 30 минутын дараа бид танд эдгээр видео материалын талаарх асуулт бүхий эцсийн тестийг илгээнэ. Ингэснээр бид таны анхаарал, хүсэл, чадавхийн түвшинг ойлгох бөгөөд энэ нь таны талаар шийдвэр гаргахад бидэнд тусална.",
"Тухтай суугаарай, эхний материалыг үзье — 7 минут."]},
p2:{label:"Амжилтын түүхийн дараа",body:[
"Алексийн түүх танд ямар санагдсан бэ?",
"*Богино хариултыг сонсоорой.*",
"Одоо түүний зам юунаас эхэлснийг үзье.",
"Энэ уулзалтад танд хэрэгтэй мэдээлэл бий. Анхааралтай байгаарай."]},
p3:{label:"Танилцуулгын дараа",body:[
"Анхаарал хандуулсанд баярлалаа! Танд юу хамгийн их сонирхолтой санагдсан бэ?",
"*Нэр дэвшигчийн хариултыг сонсоорой.*",
"Эхний шат дууслаа. Одоо шийдвэр гаргах шаардлагагүй.",
"Би танд эцсийн тестийн холбоосыг илгээнэ, 10 минут үргэлжилнэ. 19 ба түүнээс дээш оноо авбал маргаашийн уулзалтад хоёр цаг санал болгоно.",
"Асуултаа тэмдэглэж аваарай, маргааш тэдгээр болон эхлэх нөхцөлийг ярилцъя. Амжилт хүсье! Маргааш уулзъя!"]},
b4:{label:"Эцсийн уулзалтын өмнө",body:[
"Сайн байна уу, {C}! Таныг дахин харсандаа баяртай байна. Тестийн амжилтад баяр хүргэе! Өнөөдөр хоёр дахь, эцсийн шат.",
"Өчигдрийн уулзалтын дараа ямар бодол төрсөн бэ?",
"*Нэр дэвшигчийн хариултыг сонсоорой.*",
"Эхлээд Алексийн эцсийн уулзалтыг үзье, 20 минут: тэнд Алекс чухал асуултуудыг тавьдаг. Дараа нь эхлэх нөхцөлтэй танилцана, 10 минут. Үлдсэн хугацааг таны үлдсэн асуултад зориулна.",
"Эхлэх үү?"]},
p4:{label:"Эцсийн уулзалтын дараа",body:[
"Та аль асуултдаа хариулт авсан бэ?",
"*Нэр дэвшигчийг сонсоорой.*",
"Бизнес хэрхэн зохион байгуулагддаг, орлого хаанаас ирдгийг та мэдэж байна. Хаанаас эхлэхийг ойлгох л үлдлээ.",
"Эхлэх дөрвөн хувилбар бий. Нөхцөлийг үзэх үү?"]},
p5:{label:"Эхлэх нөхцөлийг үзүүлсний дараа",body:[
"{C}, та одоо бүтээгдэхүүн, бизнес, Амжилтын академийн систем болон эхлэх нөхцөлийг мэдэж байна.",
"Асуулт эсвэл эргэлзээ үлдсэн үү?",
"*Сонсоод асуултад хариулаарай.*",
"Бид бүтээгдэхүүнийг өөрсдөө хэрэглэж, энэ бизнесийг байгуулж, хамт өсөх хүмүүсийг хайж байна.",
"Танд аль нь илүү ойр вэ: өөртөө зориулсан бүтээгдэхүүн үү, эсвэл бидэнтэй хамт өөрийн бизнес үү?"],
branches:[
{t:"Түнш болохоор шийдсэн бол",body:[
"Шийдвэрт тань баяр хүргэе! Багт тавтай морил!",
"Эхлэхэд тань дэмжиж, өсөхөд тусална.",
"!Амжилттай эхлэл бол таны нэрийн хуудас. Энэ нь хоёр хүчин зүйлээс бүрдэнэ: ямар багц сонгох, хэр хурдан эхлэх.",
"Яагаад чухал вэ гэвэл: уулзалтын дараа хүмүүс өөрсдөөсөө өмнө эхэлсэн хүмүүсийн замыг далд ухамсартайгаар давтдаг. «Би гурав дахь багцыг сонгоод эхний долоо хоногт л эхэлсэн» гэдэг нь «хамгийн жижиг багц аваад гурван долоо хоног шийдэж чадаагүй» гэдгээс хамаагүй хүчтэй сонсогддог.",
"!Нэгдүгээр хүчин зүйл — хурд. Долоо хоногт нэг удаа, Даваа гараг бүр шинэ хүмүүст зориулсан сургалтын шинэ мөчлөг эхэлдэг — «Амжилтын академийн систем».",
"!Хамгийн ойрын эхний сургалт — маш сайн үр дүн. Хоёр дахь нь — сайн үр дүн. Гурав дахь нь — сүүлчийн боломж.",
"Жишээ нь, уулзалт Баасан гарагт болсон: Бямба, Ням эсвэл Даваа гарагт сургалт эхлэхээс өмнө бүтээгдэхүүнээ сонгож, багцаа худалдаж аваад эхний сургалтад хамрагдана. Амжихгүй бол дараагийн долоо хоногт худалдан авалтаа хийж, дараагийн Даваа гарагт хамрагдана. Үүнийг ч алдвал гурав дахь Даваа гараг үлдэнэ — сүүлчийн боломж.",
"!Хоёрдугаар хүчин зүйл — багц. Дөрвөн багц бий: багц хэдий чинээ том байна, таны эхлэл төдий чинээ хүчтэй байна.",
"Таны эхлэл шууд таны түүх болно: та үүнийг хаа сайгүй ярих бөгөөд энэ нь үнэн байх болно. Эхлэл хэдий чинээ хүчтэй — багц том, сургалт эрт — байна, та төдий чинээ үр дүнтэй байна: шинэ түншүүд таны алхмуудыг давтана. Энэ нь таны өсөлтийг хурдасгана.",
"Бизнест хурд танд чухал бол маш сайн үр дүнг сонгоорой. Хурд тийм ч чухал биш бол сайн үр дүнг. Харин «яаж ч болсон яахав» гэвэл сүүлчийн боломжид ч амжина: хөдөлж буй галт тэргэнд ч үсэрч сууж болно.",
"Та аль үр дүнг сонгох вэ?",
"Эхлэх дөрвөн хувилбараас алийг нь сонгох вэ?",
"*Сонголтын шалтгааныг тодруулаарай.*",
"Таны зорилго, төсөвт тохирох хувилбарыг хамт сонгоё.",
"Бүртгэлээ эхэлье!"]},
{t:"Зөвхөн бүтээгдэхүүн сонирхож байвал",body:[
"Гайхалтай! Манай олон түнш бүтээгдэхүүнээс эхэлсэн.",
"Одоо танд бүтээгдэхүүний тухай видео илгээнэ: үзээд сонирхсон зүйлээ тэмдэглээрэй.",
"Дараа нь холбогдож, захиалгад тань тусална.",
"*Нэр дэвшигчид нүүр хуудасны «Бүтээгдэхүүний видео (4-р модуль)» хэсгээс холбоос илгээнэ үү. Түүний сонголт видеоны доорх хүснэгтэд гарна.*"]},
{t:"Эргэлзэж байвал",body:[
"Ойлгож байна, эргэлзэх нь хэвийн зүйл.",
"Өнөөдөр шийдэхэд юу саад болж байна: мөнгө, цаг, туршлага эсвэл өөр зүйл үү?",
"*Шалтгааныг тодруулж, ярилцаарай.*",
"Энэ асуудлыг шийдвэл бидэнтэй хамт эхлэх үү?"]},
{t:"Бодож үзэхийг хүсвэл",body:[
"Мэдээж. Яг юуны талаар бодохыг хүсч байна вэ? Магадгүй шууд тодруулж болно.",
"*Хэрэв цаг хэрэгтэй бол дараагийн ярианы өдөр, цагийг тохиролцоорой.*"]}]}},
ky:{
intro:{label:"Таанышуу",body:[
"Саламатсызбы, {C}! Ийгилик академиясынын бизнес-маегине кош келиңиз.",
"Сизди {I} чакырды, биз аны абдан баалайбыз.",
"Бүгүн келүүгө эмне түрткү болду?",
"*Талапкердин жообун угуңуз.*",
"Жолугушуу бир сааттан аз убакытка созулат. Ийгилик академиясы менен өз бизнесиңизди кантип куруу керектигин билесиз.",
"Маектин тартиби мындай. Адегенде сизди Алекс менен тааныштырам: анын ийгилик баянын, андан кийин бизнес мүмкүнчүлүктөрү жөнүндө билген презентациясын угасыз. Анын мисалында бүгүн бул жакка эмне үчүн келсеңиз, ошол маалыматты аласыз.",
"Көңүл коюп угуңуз: 30 мүнөттөн кийин сизге ушул видеоматериалдар боюнча суроолору бар жыйынтыктоочу тестти жөнөтөбүз. Ошентип биз сиздин көңүл буруу, каалоо жана потенциал деңгээлиңизди түшүнөбүз, бул сиз тууралуу чечим кабыл алууга жардам берет.",
"Ыңгайлуу отуруңуз, биринчи материалды көрөбүз — 7 мүнөт."]},
p2:{label:"Ийгилик баянынан кийин",body:[
"Алекстин баяны сизге кандай таасир калтырды?",
"*Кыска жоопту угуңуз.*",
"Эми анын жолу эмнеден башталганын көрөлү.",
"Бул жолугушууда сизге керектүү маалымат бар. Көңүл коюңуз."]},
p3:{label:"Презентациядан кийин",body:[
"Көңүл бурганыңыз үчүн рахмат! Сизди эң көп эмне кызыктырды?",
"*Талапкердин жообун угуңуз.*",
"Биринчи этап аяктады. Азыр чечим кабыл алуунун кереги жок.",
"Сизге жыйынтыктоочу тесттин шилтемесин жөнөтөм, ал 10 мүнөткө созулат. 19 жана андан көп упай топтосоңуз, эртеңки жолугушууга эки убакыт сунуштайбыз.",
"Суроолоруңузду жазып туруңуз, эртең аларды жана баштоо шарттарын талкуулайбыз. Ийгилик! Эртеңкиге чейин!"]},
b4:{label:"Жыйынтыктоочу жолугушууга чейин",body:[
"Саламатсызбы, {C}! Сизди кайра көргөнүбүзгө кубанычтуубуз. Тест менен куттуктайбыз! Бүгүн экинчи, жыйынтыктоочу этап.",
"Кечээки жолугушуудан кийин кандай ойлор пайда болду?",
"*Талапкердин жообун угуңуз.*",
"Адегенде Алекстин жыйынтыктоочу жолугушуусун көрөбүз, 20 мүнөт: анда Алекс актуалдуу суроолорду берет. Андан кийин баштоо шарттары менен таанышасыз, 10 мүнөт. Калган убакытты калган суроолоруңузга арнайбыз.",
"Баштайлыбы?"]},
p4:{label:"Жыйынтыктоочу жолугушуудан кийин",body:[
"Кайсы суроолоруңузга жооп алдыңыз?",
"*Талапкерди угуңуз.*",
"Бизнес кандай түзүлгөнүн жана киреше кайдан келерин эми билесиз. Эмнеден баштоону түшүнүү калды.",
"Баштоонун төрт варианты бар. Шарттарды көрөлүбү?"]},
p5:{label:"Баштоо шарттарынан кийин",body:[
"{C}, эми сиз өнүмдөрдү, бизнести, Ийгилик академиясынын системасын жана баштоо шарттарын билесиз.",
"Суроолор же күмөндөр калдыбы?",
"*Угуп, суроолорго жооп бериңиз.*",
"Биз өнүмдөрдү өзүбүз колдонобуз, бул бизнести курабыз жана бирге өсө турган адамдарды издейбиз.",
"Сизге кайсынысы жакын: өзүңүз үчүн өнүмдөрбү же биз менен бирге өз бизнесиңизби?"],
branches:[
{t:"Өнөктөш болууну чечсе",body:[
"Чечимиңиз менен куттуктайм! Командага кош келиңиз!",
"Баштоодо сизди колдойбуз жана өсүүгө жардам беребиз.",
"!Ийгиликтүү баштоо — сиздин визиттик картаңыз. Ал эки фактордон турат: кайсы пакетти тандайсыз жана канчалык тез баштайсыз.",
"Бул эмне үчүн маанилүү: жолугушуудан кийин адамдар аң-сезимсиз түрдө өздөрүнөн мурун баштагандардын жолун кайталашат. «Үчүнчү пакетти тандадым жана биринчи эле жумада баштадым» деген сөз «эң кичине пакетти алдым жана үч жума чече албай жүрдүм» дегенден алда канча күчтүү угулат.",
"!Биринчи фактор — ылдамдык. Жумасына бир жолу, ар дүйшөмбүдө жаңы баштагандар үчүн окуунун жаңы цикли башталат — «Ийгилик академиясынын системасы».",
"!Эң жакынкы биринчи окуу — эң сонун натыйжа. Экинчиси — жакшы натыйжа. Үчүнчүсү — акыркы мүмкүнчүлүк.",
"Мисалы, жолугушуу жума күнү болду: ишемби, жекшемби же дүйшөмбү күнү окуу башталганга чейин продукцияны тандап, пакет сатып аласыз жана биринчи окууга катышасыз. Үлгүрбөсөңүз, сатып алууну кийинки жумада жасайсыз жана кийинки дүйшөмбүгө катышасыз. Аны да өткөрүп жиберсеңиз, үчүнчү дүйшөмбү калат — акыркы мүмкүнчүлүк.",
"!Экинчи фактор — пакет. Төрт пакет бар: пакет канчалык чоң болсо, башталышыңыз ошончолук күчтүү болот.",
"Башталышыңыз дароо сиздин тарыхыңызга айланат: аны бардык жерде айтып бересиз жана бул чындык болот. Баштоо канчалык күчтүү болсо — пакет чоң, окуу эрте, — ошончолук натыйжалуу болосуз: жаңы өнөктөштөр сиздин кадамдарыңызды кайталашат. Бул өсүшүңүздү тездетет.",
"Бизнесте ылдамдык сиз үчүн маанилүү болсо — эң сонун натыйжаны тандаңыз. Ылдамдык анча маанилүү болбосо — жакшы натыйжаны. Ал эми «кандай болсо, ошондой болсун» десеңиз — акыркы мүмкүнчүлүккө да үлгүрөсүз: жөнөп бараткан поездге да секирип чыгууга болот.",
"Сиз кайсы натыйжаны тандайсыз?",
"Баштоонун төрт вариантынын кайсынысын тандайсыз?",
"*Тандоонун себебин тактаңыз.*",
"Максаттарыңызга жана бюджетиңизге ылайык вариантты бирге тандайлы.",
"Каттоону баштайлы!"]},
{t:"Продукция гана кызыктырса",body:[
"Сонун! Көптөгөн өнөктөштөрүбүз өнүмдөрдөн башташкан.",
"Азыр сизге өнүмдөр тууралуу видео жөнөтөм: көрүп, кызыктырганын белгилеңиз.",
"Андан кийин чалышабыз, буйрутма берүүгө жардам берем.",
"*Талапкерге башкы барактагы «Өнүмдөр тууралуу видео (4-модуль)» блогунан шилтеме жөнөтүңүз. Анын тандоосу видеонун астындагы таблицада пайда болот.*"]},
{t:"Күмөн санаса",body:[
"Түшүнөм, күмөн саноо — кадимки нерсе.",
"Бүгүн чечим кабыл алууга эмне тоскоол: акча, убакыт, тажрыйба же башка нерсеби?",
"*Себебин аныктап, талкуулаңыз.*",
"Эгер бул маселени чечсек, биз менен баштайсызбы?"]},
{t:"Ойлонгусу келсе",body:[
"Албетте. Так эмне жөнүндө ойлонгуңуз келет? Балким, дароо эле тактап алабыз.",
"*Эгер убакыт керек болсо, кийинки сүйлөшүүнүн күнүн жана убактысын макулдашыңыз.*"]}]}}
};
const MT_SCRIPT_UI={
  ru:{only:'🔒 Видите только вы',empty:'Текст для этого этапа пока не добавлен.',close:'Закрыть',copy:'Скопировать',copied:'Скопировано',bar:'Тексты для организатора',pick:'Выберите ситуацию',lang:'Язык подсказок',cand:'Имя кандидата',inv:'Имя пригласившего',candPh:'«имя кандидата»',invPh:'«имя пригласившего»'},
  tr:{only:'🔒 Yalnızca siz görüyorsunuz',empty:'Bu aşama için henüz metin eklenmedi.',close:'Kapat',copy:'Kopyala',copied:'Kopyalandı',bar:'Düzenleyen için metinler',pick:'Durumu seçin',lang:'Metinlerin dili',cand:'Adayın adı',inv:'Davet edenin adı',candPh:'«adayın adı»',invPh:'«davet edenin adı»'},
  az:{only:'🔒 Yalnız siz görürsünüz',empty:'Bu mərhələ üçün mətn hələ əlavə edilməyib.',close:'Bağla',copy:'Kopyala',copied:'Kopyalandı',bar:'Təşkilatçı üçün mətnlər',pick:'Vəziyyəti seçin',lang:'Mətnlərin dili',cand:'Namizədin adı',inv:'Dəvət edənin adı',candPh:'«namizədin adı»',invPh:'«dəvət edənin adı»'},
  en:{only:'🔒 Only you can see this',empty:'No text for this step yet.',close:'Close',copy:'Copy',copied:'Copied',bar:'Texts for the organiser',pick:'Choose the situation',lang:'Language of the texts',cand:'Candidate’s name',inv:'Inviter’s name',candPh:'[candidate’s name]',invPh:'[inviter’s name]'},
  uk:{only:'🔒 Бачите тільки ви',empty:'Текст для цього етапу ще не додано.',close:'Закрити',copy:'Скопіювати',copied:'Скопійовано',bar:'Тексти для організатора',pick:'Оберіть ситуацію',lang:'Мова підказок',cand:'Ім’я кандидата',inv:'Ім’я того, хто запросив',candPh:'«ім’я кандидата»',invPh:'«ім’я того, хто запросив»'},
  ka:{only:'🔒 ხედავთ მხოლოდ თქვენ',empty:'ამ ეტაპის ტექსტი ჯერ არ დამატებულა.',close:'დახურვა',copy:'კოპირება',copied:'დაკოპირდა',bar:'ტექსტები ორგანიზატორისთვის',pick:'აირჩიეთ სიტუაცია',lang:'მინიშნებების ენა',cand:'კანდიდატის სახელი',inv:'მომწვევის სახელი',candPh:'«კანდიდატის სახელი»',invPh:'«მომწვევის სახელი»'},
  uz:{only:'🔒 Faqat siz ko‘rasiz',empty:'Bu bosqich uchun matn hali qo‘shilmagan.',close:'Yopish',copy:'Nusxalash',copied:'Nusxalandi',bar:'Tashkilotchi uchun matnlar',pick:'Vaziyatni tanlang',lang:'Matnlar tili',cand:'Nomzodning ismi',inv:'Taklif qilgan kishining ismi',candPh:'«nomzodning ismi»',invPh:'«taklif qilgan kishining ismi»'},
  kk:{only:'🔒 Тек сіз көресіз',empty:'Бұл кезеңге мәтін әлі қосылмаған.',close:'Жабу',copy:'Көшіру',copied:'Көшірілді',bar:'Ұйымдастырушыға арналған мәтіндер',pick:'Жағдайды таңдаңыз',lang:'Мәтіндер тілі',cand:'Үміткердің аты',inv:'Шақырған адамның аты',candPh:'«үміткердің аты»',invPh:'«шақырған адамның аты»'},
  mn:{only:'🔒 Зөвхөн та харна',empty:'Энэ шатны текст хараахан нэмэгдээгүй байна.',close:'Хаах',copy:'Хуулах',copied:'Хуулагдлаа',bar:'Зохион байгуулагчийн текстүүд',pick:'Нөхцөл байдлаа сонгоно уу',lang:'Текстийн хэл',cand:'Нэр дэвшигчийн нэр',inv:'Урьсан хүний нэр',candPh:'«нэр дэвшигчийн нэр»',invPh:'«урьсан хүний нэр»'},
  ky:{only:'🔒 Сиз гана көрөсүз',empty:'Бул баскычка текст азырынча кошула элек.',close:'Жабуу',copy:'Көчүрүү',copied:'Көчүрүлдү',bar:'Уюштуруучу үчүн тексттер',pick:'Абалды тандаңыз',lang:'Тексттердин тили',cand:'Талапкердин аты',inv:'Чакырган адамдын аты',candPh:'«талапкердин аты»',invPh:'«чакырган адамдын аты»'}
};
// The stage buttons speak the room's language; the open panel speaks the host's own choice (mt.scLang), the candidate's
// screen is never touched. Everything below builds DOM nodes with textContent: no text ends up as HTML.
function mtScUi(l){ return MT_SCRIPT_UI[l||state.lang]||MT_SCRIPT_UI.en; }
function mtScLang(){ const l=mt&&mt.scLang; return MT_SC[l]?l:(MT_SC[state.lang]?state.lang:'ru'); }
function mtScStep(k,l){ return (MT_SC[l]||MT_SC.en)[k]||null; }
function mtScLabel(k,l){ const s=mtScStep(k,l||state.lang); return s?s.label:k; }
function mtScNote(s){ return s.length>2&&s[0]==='*'&&s[s.length-1]==='*'; }
function mtScFill(s,l){
  const u=mtScUi(l), n=(mt&&mt.scNames)||{}, c=String(n.c||'').trim(), i=String(n.i||'').trim();
  return s.replace(/^!/,'').replace(/\{C\}/g,c||u.candPh).replace(/\{I\}/g,i||u.invPh);
}
function mtScEl(tag,cls,text){ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
function mtScParas(lines,l){ return lines.map(s=>mtScNote(s)?mtScEl('p','mt-script-note',s.slice(1,-1)):s[0]==='!'?mtScEl('p','mt-script-key',mtScFill(s.slice(1),l)):mtScEl('p',null,mtScFill(s,l))); }
// what «Copy» takes: the host's words only (no notes); on the last step the open situation, or the common part when all are closed
function mtScCopyText(key,l){
  const s=mtScStep(key,l); if(!s) return '';
  const b=s.branches&&mt.scBranch>=0?s.branches[mt.scBranch]:null;
  return (b?b.body:s.body).filter(x=>!mtScNote(x)).map(x=>mtScFill(x,l)).join('\n\n');
}
function mtScriptsHtml(){
  if(!mt||mt.guest) return '';
  const u=mtScUi();
  return `<span class="mt-scripts" role="group" aria-label="${esc(u.bar)}"${mtIsHost()?'':' hidden'} data-preserve>${MT_SC_KEYS.map(k=>
    `<button type="button" class="mt-ghost mt-script-btn${mt.scriptOpen===k?' on':''}" data-mt-script="${k}" aria-expanded="${mt.scriptOpen===k}" aria-controls="mt-script">${esc(mtScLabel(k))}</button>`).join('')}</span>`;
}
function mtScBody(box,key,l){
  const body=box.querySelector('.mt-script-body'), u=mtScUi(l), s=mtScStep(key,l);
  body.replaceChildren();
  if(!s){ body.append(mtScEl('p','mt-script-empty',u.empty)); return; }
  body.append(...mtScParas(s.body,l));
  if(!s.branches) return;
  body.append(mtScEl('h3','mt-script-pick',u.pick));
  const list=mtScEl('div','mt-script-branches');
  s.branches.forEach((b,i)=>{
    const open=mt.scBranch===i, wrap=mtScEl('div','mt-script-branch'+(i===s.branches.length-1?' last':''));
    const row=mtScEl('button','mt-script-row'); row.type='button'; row.id='mt-sc-row-'+i; row.dataset.mtScBranch=i;
    row.setAttribute('aria-expanded',String(open)); row.setAttribute('aria-controls','mt-sc-branch-'+i);
    row.append(mtScEl('span','mt-script-row-t',b.t),mtScEl('span','mt-script-chev','▸'));
    row.lastChild.setAttribute('aria-hidden','true');
    const panel=mtScEl('div','mt-script-branch-body'); panel.id='mt-sc-branch-'+i; panel.setAttribute('role','region'); panel.setAttribute('aria-labelledby',row.id);
    panel.hidden=!open; panel.append(...mtScParas(b.body,l));
    wrap.append(row,panel); list.append(wrap);
  });
  body.append(list);
}
function mtScReveal(el){
  const body=el&&el.closest('.mt-script-body'); if(!body) return;
  const b=body.getBoundingClientRect(), r=el.getBoundingClientRect();
  if(r.top<b.top||r.bottom>b.bottom) body.scrollTop+=r.top-b.top-8;
}
// on a narrow screen the panel sits between the step buttons and the call controls, covering neither
function mtScPlace(){
  const box=document.getElementById('mt-script'); if(!box) return;
  box.style.top=box.style.bottom=box.style.maxHeight='';
  if(innerWidth>640) return;
  const bar=document.querySelector('#mt-stage .mt-bar'), sc=document.querySelector('#mt-stage .mt-scripts:not([hidden])');
  const lo=bar?bar.getBoundingClientRect().top:innerHeight, hi=sc?sc.getBoundingClientRect().bottom:0;
  if(lo-hi<220) return;                                        // too little room: keep the default sheet
  box.style.top=Math.round(hi+6)+'px'; box.style.bottom=Math.round(innerHeight-lo+6)+'px'; box.style.maxHeight='none';
}
addEventListener('resize',()=>{ if(typeof mt!=='undefined'&&mt&&mt.scriptOpen) mtScPlace(); });
function mtScriptOpen(key){
  const old=document.getElementById('mt-script'), prev=mt&&mt.scriptOpen;
  const same=!!(old&&key&&prev===key), top=same?old.querySelector('.mt-script-body').scrollTop:0;
  const focus=old&&old.contains(document.activeElement)?document.activeElement.getAttribute('data-mt-sc-focus'):null;
  old?.remove();
  document.querySelectorAll('.mt-script-btn').forEach(b=>{ const on=b.dataset.mtScript===key; b.classList.toggle('on',on); b.setAttribute('aria-expanded',String(on)); });
  if(!key||!mt){ if(mt){ mt.scriptOpen=null; mt.scBranch=-1; } return; }
  if(!same) mt.scBranch=-1;                                     // another step opens from its start
  mt.scriptOpen=key; mt.scNames=mt.scNames||{c:'',i:''};
  const l=mtScLang(), u=mtScUi(l), s=mtScStep(key,l);
  const box=mtScEl('div','mt-script'); box.id='mt-script'; box.setAttribute('role','dialog'); box.setAttribute('aria-labelledby','mt-script-title'); box.setAttribute('data-preserve',''); box.lang=l;
  const head=mtScEl('div','mt-script-head'), title=mtScEl('b',null,s?s.label:key); title.id='mt-script-title';
  const close=mtScEl('button','mt-ghost','✕'); close.type='button'; close.setAttribute('data-mt-script-close',''); close.setAttribute('aria-label',u.close); close.setAttribute('data-mt-sc-focus','close');
  head.append(title,mtScEl('span','mt-script-only',u.only),close);
  const tools=mtScEl('div','mt-script-tools'), langs=mtScEl('span','mt-script-langs'); langs.setAttribute('role','group'); langs.setAttribute('aria-label',u.lang);
  for(const q of ['ru','tr','az']){ const b=mtScEl('button','mt-ghost'+(l===q?' on':''),q.toUpperCase()); b.type='button'; b.dataset.mtScLang=q; b.setAttribute('aria-pressed',String(l===q)); b.setAttribute('data-mt-sc-focus','q'+q); b.title=MT_SC_NAMES[q]; langs.append(b); }
  const sel=mtScEl('select','mt-script-lang'); sel.setAttribute('aria-label',u.lang); sel.setAttribute('data-mt-sc-focus','lang'); sel.setAttribute('data-mt-sc-lang-pick','');
  for(const q of MT_SC_LANGS){ const o=mtScEl('option',null,MT_SC_NAMES[q]); o.value=q; o.lang=q; o.selected=q===l; sel.append(o); }
  langs.append(sel); tools.append(langs);
  for(const [k,lab,ph] of [['c',u.cand,u.candPh],['i',u.inv,u.invPh]]){
    const f=mtScEl('label','mt-script-name'), inp=document.createElement('input');
    inp.type='text'; inp.maxLength=60; inp.autocomplete='off'; inp.value=mt.scNames[k]||''; inp.placeholder=ph; inp.dataset.mtScName=k; inp.setAttribute('data-mt-sc-focus','n'+k);
    f.append(mtScEl('span',null,lab),inp); tools.append(f);
  }
  const body=mtScEl('div','mt-script-body'); body.tabIndex=0; body.setAttribute('aria-live','polite');
  box.append(head,tools,body);
  if(s){ const foot=mtScEl('div','mt-script-foot'), cp=mtScEl('button','mt-ghost','📋 '+u.copy); cp.type='button'; cp.dataset.mtScriptCopy=key; cp.setAttribute('data-mt-sc-focus','copy'); foot.append(cp); box.append(foot); }
  mtScBody(box,key,l);
  (mtStage()||document.body).append(box);
  mtScPlace(); body.scrollTop=top;
  if(focus) box.querySelector(`[data-mt-sc-focus="${focus}"]`)?.focus();
}
function mtScCopy(btn){
  const l=mtScLang(), text=mtScCopyText(btn.dataset.mtScriptCopy,l), u=mtScUi(l); if(!text) return;
  const ok=()=>{ btn.textContent='✓ '+u.copied; setTimeout(()=>{ btn.textContent='📋 '+u.copy; },2000); };
  const old=()=>{ const t=document.createElement('textarea'); t.value=text; t.setAttribute('readonly',''); t.style.cssText='position:fixed;left:-9999px;top:0'; document.body.append(t); t.select(); let r=false; try{ r=document.execCommand('copy'); }catch(e){} t.remove(); if(r) ok(); };
  if(navigator.clipboard&&window.isSecureContext) navigator.clipboard.writeText(text).then(ok).catch(old); else old();
}
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('[data-mt-script],[data-mt-script-close],[data-mt-script-copy],[data-mt-sc-lang],[data-mt-sc-branch]');
  if(!t||!mt) return;
  if(t.hasAttribute('data-mt-script-close')) return mtScriptOpen(null);
  if(t.dataset.mtScriptCopy) return mtScCopy(t);
  if(t.dataset.mtScLang){ mt.scLang=t.dataset.mtScLang; return mtScriptOpen(mt.scriptOpen); }
  if(t.dataset.mtScBranch!=null){
    const i=+t.dataset.mtScBranch, box=document.getElementById('mt-script'); if(!box) return;
    mt.scBranch=mt.scBranch===i?-1:i;
    box.querySelectorAll('[data-mt-sc-branch]').forEach(r=>{ const on=+r.dataset.mtScBranch===mt.scBranch; r.setAttribute('aria-expanded',String(on)); const p=document.getElementById(r.getAttribute('aria-controls')); if(p) p.hidden=!on; });
    if(mt.scBranch>=0) mtScReveal(t);
    return;
  }
  const k=t.dataset.mtScript; mtScriptOpen(mt.scriptOpen===k?null:k);
});
document.addEventListener('change',e=>{
  const t=e.target; if(!mt||!t.hasAttribute||!t.hasAttribute('data-mt-sc-lang-pick')) return;
  if(MT_SC[t.value]){ mt.scLang=t.value; mtScriptOpen(mt.scriptOpen); }
});
document.addEventListener('input',e=>{
  const t=e.target; if(!mt||!t.dataset||!t.dataset.mtScName) return;
  mt.scNames=mt.scNames||{c:'',i:''}; mt.scNames[t.dataset.mtScName]=t.value;
  const box=document.getElementById('mt-script'); if(!box||!mt.scriptOpen) return;
  const body=box.querySelector('.mt-script-body'), top=body.scrollTop; mtScBody(box,mt.scriptOpen,mtScLang()); body.scrollTop=top;
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||!mt||!mt.scriptOpen) return;
  const box=document.getElementById('mt-script'); if(!box||!box.contains(document.activeElement)) return;
  e.stopPropagation(); const k=mt.scriptOpen; mtScriptOpen(null); document.querySelector(`.mt-script-btn[data-mt-script="${k}"]`)?.focus();
},true);
