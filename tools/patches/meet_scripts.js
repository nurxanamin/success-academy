// Host-only prompts of a meeting room: six steps, ten languages. Seen only by the organiser, never sent to the room.
// A line "*…*" is a note for the host (muted italics, never copied). {C} = candidate's name, {I} = inviter's name.
// Step p5 has a common part and five situations (branches); the first four are the candidate's possible answers.
const MT_SC_LANGS=['ru','tr','az','en','uk','ka','uz','kk','mn','ky'];
const MT_SC_KEYS=['intro','p2','p3','b4','p4','p5'];
const MT_SC_NAMES={ru:'Русский',tr:'Türkçe',az:'Azərbaycanca',en:'English',uk:'Українська',ka:'ქართული',uz:'O‘zbekcha',kk:'Қазақша',mn:'Монгол',ky:'Кыргызча'};
const MT_SC={
ru:{
intro:{label:"Знакомство",body:[
"Здравствуйте, {C}! Добро пожаловать на бизнес-собеседование Академии успеха!",
"Сегодня вы здесь по приглашению {I} — человека, которого мы очень ценим и уважаем.",
"Скажите, пожалуйста, что побудило вас принять приглашение на сегодняшнюю встречу?",
"*Выслушайте ответ кандидата.*",
"Надеюсь, сегодняшняя встреча поможет вам найти то, что вы ищете.",
"Наша встреча займёт около часа. Сегодня вы познакомитесь с возможностями построения собственного бизнеса при поддержке Академии успеха.",
"Но прежде я хочу познакомить вас с Алексом. Когда-то он, как и вы сегодня, пришёл на такое же собеседование.",
"Обратите внимание, с чего он начинал, какие трудности испытывал и благодаря чему смог изменить свою жизнь.",
"Готовы за шесть минут познакомиться с историей успеха Алекса?",
"*После согласия кандидата.*",
"Тогда устраивайтесь поудобнее. Приятного просмотра!"]},
p2:{label:"После истории успеха",body:[
"Как вам история Алекса?",
"*Выслушайте короткий ответ.*",
"Сейчас у вас есть возможность увидеть, с чего именно начался его путь. Попробуйте поставить себя на его место и оценить эти возможности применительно к своей жизни.",
"Готовы принять участие в бизнес-встрече Алекса?"]},
p3:{label:"После презентации",body:[
"Благодарю вас за внимание!",
"Скажите, пожалуйста, что из услышанного вас заинтересовало больше всего?",
"*Выслушайте ответ кандидата.*",
"А какую возможность вы увидели лично для себя?",
"*Выслушайте ответ.*",
"Сегодня мы завершаем первый этап нашего бизнес-собеседования. Принимать решение прямо сейчас не нужно. У вас будет время всё обдумать.",
"Сейчас я отправлю вам ссылку на итоговый тест. После завершения встречи внимательно ответьте на вопросы в течение десяти минут.",
"Если вы наберёте 19 баллов или больше, мы предложим вам два варианта времени для завтрашней встречи. Вы сможете выбрать наиболее удобный.",
"До завтра записывайте в телефоне все возникающие вопросы и сомнения. На следующей встрече мы подробно их разберём, познакомим вас с условиями старта и вместе определим, подходит ли вам эта возможность.",
"Желаю вам успешно пройти тест. До завтрашней встречи!"]},
b4:{label:"До итоговой встречи",body:[
"Здравствуйте, {C}! Приятно снова вас видеть!",
"Поздравляю с успешным прохождением итогового теста! Добро пожаловать на второй, завершающий этап нашего бизнес-собеседования.",
"Скажите, какие мысли у вас появились после вчерашней встречи?",
"*Выслушайте ответ кандидата.*",
"Сегодня мы постараемся дать вам всю необходимую информацию для принятия взвешенного решения.",
"Сначала вы посмотрите двадцатиминутную итоговую встречу Алекса. Обратите внимание на его вопросы и сомнения. Возможно, многие из них совпадают с вашими.",
"Затем за десять минут вы познакомитесь с условиями старта бизнеса. Оставшееся время мы посвятим лично вам и вашим вопросам.",
"Готовы продолжить?"]},
p4:{label:"После итоговой встречи",body:[
"Скажите, пожалуйста, на какие из своих вопросов вы уже получили ответы?",
"*Выслушайте кандидата.*",
"Теперь давайте перейдём к практической части.",
"Вы уже знаете, как устроен этот бизнес, откуда формируется доход и какую поддержку предоставляет Академия успеха.",
"Осталось разобраться, с чего можно начать, сколько это стоит и какой вариант подойдёт именно вам.",
"В компании предусмотрены четыре варианта старта. Во время просмотра обратите внимание на их преимущества и подумайте, какой из них соответствует вашим целям и финансовым возможностям.",
"Готовы познакомиться с условиями старта?"]},
p5:{label:"После условий старта бизнеса",body:[
"Итак, {C}, теперь вы знакомы с продукцией, возможностями бизнеса, системой Академии успеха и условиями старта.",
"Прежде чем мы подведём итоги, скажите, пожалуйста, остались ли у вас вопросы или сомнения?",
"*Внимательно выслушайте кандидата и ответьте на его вопросы.*",
"Мы сами пользуемся продукцией компании, развиваем этот бизнес и заинтересованы в людях, с которыми сможем расти вместе.",
"Скажите, как вы видите себя в этом проекте? Вам интересна продукция для личного пользования или вы также хотели бы развивать собственный бизнес вместе с нами?"],
branches:[
{t:"Если заинтересован в бизнесе",body:[
"Какой из четырёх вариантов старта вы рассматриваете для себя?",
"*Выслушайте ответ и уточните причину выбора.*",
"Давайте вместе определим наиболее подходящий для вас вариант с учётом ваших целей и бюджета.",
"Если вы готовы, предлагаю прямо сейчас пройти регистрацию. Я помогу вам на каждом этапе, а затем мы согласуем план ваших первых действий в Академии успеха.",
"Готовы начать?"]},
{t:"Если интересует только продукция",body:[
"Замечательно! Знакомство многих наших партнёров с компанией начиналось именно с продукции.",
"Какая продукция заинтересовала вас больше всего?",
"*Помогите определиться с выбором.*",
"Давайте выделим для этого отдельную встречу на один час. Мы вместе подробно познакомимся с каждой продукцией, и вы получите индивидуальную консультацию.",
"По ходу встречи я отвечу на все ваши вопросы, и вместе мы подберём продукцию, которая подходит именно вам.",
"В какой день и в какое время вам будет удобно?",
"*Согласуйте дату и время. На встрече откройте модуль 4 о продукции (около часа), смотрите его вместе с кандидатом и отвечайте на возникающие вопросы.*"]},
{t:"Если сомневается",body:[
"Я вас понимаю. Когда речь идёт о новом деле, вполне естественно испытывать сомнения.",
"Скажите откровенно, что именно мешает вам принять решение сегодня? Финансовые возможности, нехватка времени, отсутствие опыта или что-то другое?",
"*Выясните причину и обсудите её.*",
"Если мы найдём решение этого вопроса, вы готовы будете начать вместе с нами?"]},
{t:"Если хочет подумать",body:[
"Конечно. Скажите, над чем именно вы хотели бы ещё подумать? Возможно, я смогу помочь вам разобраться в этом вопросе уже сейчас.",
"*Если кандидату действительно необходимо время, согласуйте конкретную дату и время следующего разговора.*"]},
{t:"Если принял решение стать партнёром",body:[
"Поздравляю вас с принятым решением! Добро пожаловать в нашу команду!",
"Впереди у нас совместная работа. Мы заинтересованы в вашем развитии и окажем вам необходимую поддержку.",
"Давайте приступим к регистрации!"]}]}},
tr:{
intro:{label:"Tanışma",body:[
"Merhaba {C}! Başarı Akademisi iş görüşmesine hoş geldiniz!",
"Sizi bugün buraya {I} davet etti — çok değer verdiğimiz ve saygı duyduğumuz biri.",
"Lütfen söyler misiniz, bugünkü görüşmeye davetimizi kabul etmenizde ne etkili oldu?",
"*Adayın cevabını dinleyin.*",
"Umarım bugünkü görüşme aradığınızı bulmanıza yardımcı olur.",
"Görüşmemiz yaklaşık bir saat sürecek. Bugün Başarı Akademisinin desteğiyle kendi işinizi kurma imkânlarını tanıyacaksınız.",
"Ama önce sizi Aleks ile tanıştırmak istiyorum. Bir zamanlar o da tıpkı bugün sizin gibi böyle bir görüşmeye gelmişti.",
"Nereden başladığına, hangi zorluklarla karşılaştığına ve neyin sayesinde hayatını değiştirebildiğine dikkat edin.",
"Altı dakikada Aleks’in başarı hikâyesini tanımaya hazır mısınız?",
"*Aday kabul ettikten sonra.*",
"O hâlde rahatınıza bakın. İyi seyirler!"]},
p2:{label:"Başarı Hikâyesi Sonrası",body:[
"Aleks’in hikâyesini nasıl buldunuz?",
"*Kısa cevabı dinleyin.*",
"Şimdi onun yolculuğunun tam olarak nasıl başladığını görme fırsatınız var. Kendinizi onun yerine koymaya çalışın ve bu imkânları kendi hayatınız açısından değerlendirin.",
"Aleks’in iş toplantısına katılmaya hazır mısınız?"]},
p3:{label:"Sunum Sonrası",body:[
"İlginiz için teşekkür ederim!",
"Lütfen söyler misiniz, duyduklarınızdan en çok ne ilginizi çekti?",
"*Adayın cevabını dinleyin.*",
"Peki, kendiniz için nasıl bir fırsat gördünüz?",
"*Cevabı dinleyin.*",
"Bugün iş görüşmemizin ilk aşamasını tamamlıyoruz. Şu anda karar vermeniz gerekmiyor. Her şeyi düşünmek için zamanınız olacak.",
"Şimdi size son değerlendirme testinin bağlantısını göndereceğim. Görüşme bittikten sonra soruları on dakika içinde dikkatlice cevaplayın.",
"19 puan veya daha fazla alırsanız, yarınki görüşme için size iki saat seçeneği sunacağız. Size en uygun olanı seçebilirsiniz.",
"Yarına kadar aklınıza gelen tüm soru ve tereddütleri telefonunuza not edin. Bir sonraki görüşmede bunları ayrıntılı olarak ele alacak, sizi işe başlama koşullarıyla tanıştıracak ve bu fırsatın size uygun olup olmadığını birlikte belirleyeceğiz.",
"Testte başarılar dilerim. Yarınki görüşmede görüşmek üzere!"]},
b4:{label:"Karar Görüşmesi Öncesi",body:[
"Merhaba {C}! Sizi tekrar görmek çok güzel!",
"Son değerlendirme testini başarıyla geçtiğiniz için tebrikler! İş görüşmemizin ikinci ve son aşamasına hoş geldiniz.",
"Söyleyin, dünkü görüşmeden sonra aklınızda neler oluştu?",
"*Adayın cevabını dinleyin.*",
"Bugün bilinçli bir karar verebilmeniz için gereken tüm bilgileri size vermeye çalışacağız.",
"Önce Aleks’in yirmi dakikalık karar görüşmesini izleyeceksiniz. Onun sorularına ve tereddütlerine dikkat edin. Belki birçoğu sizinkilerle aynıdır.",
"Ardından on dakikada işe başlama koşullarını öğreneceksiniz. Kalan zamanı size ve sorularınıza ayıracağız.",
"Devam etmeye hazır mısınız?"]},
p4:{label:"Karar Görüşmesi Sonrası",body:[
"Lütfen söyler misiniz, sorularınızdan hangilerine artık cevap aldınız?",
"*Adayı dinleyin.*",
"Şimdi pratik kısma geçelim.",
"Bu işin nasıl işlediğini, gelirin nereden oluştuğunu ve Başarı Akademisinin nasıl bir destek sağladığını artık biliyorsunuz.",
"Geriye nereden başlayabileceğinizi, bunun maliyetini ve hangi seçeneğin tam size uygun olduğunu netleştirmek kaldı.",
"Şirkette dört başlangıç seçeneği var. İzlerken avantajlarına dikkat edin ve hangisinin hedeflerinize ve maddi imkânlarınıza uygun olduğunu düşünün.",
"İşe başlama koşullarını öğrenmeye hazır mısınız?"]},
p5:{label:"İşe Başlama Koşulları Sonrası",body:[
"Evet {C}, artık ürünleri, iş fırsatlarını, Başarı Akademisinin sistemini ve işe başlama koşullarını biliyorsunuz.",
"Özetlemeden önce lütfen söyler misiniz, aklınızda hâlâ soru veya tereddüt var mı?",
"*Adayı dikkatle dinleyin ve sorularını cevaplayın.*",
"Şirketin ürünlerini kendimiz kullanıyor, bu işi geliştiriyoruz ve birlikte büyüyebileceğimiz insanlarla çalışmak istiyoruz.",
"Söyleyin, kendinizi bu projede nasıl görüyorsunuz? Ürünlerle kişisel kullanım için mi ilgileniyorsunuz, yoksa bizimle birlikte kendi işinizi de geliştirmek ister misiniz?"],
branches:[
{t:"İşle ilgileniyorsa",body:[
"Dört başlangıç seçeneğinden hangisini kendiniz için düşünüyorsunuz?",
"*Cevabı dinleyin ve seçimin nedenini sorun.*",
"Hedeflerinizi ve bütçenizi dikkate alarak size en uygun seçeneği birlikte belirleyelim.",
"Hazırsanız, kaydı hemen şimdi yapmanızı öneriyorum. Her adımda size yardımcı olacağım, ardından Başarı Akademisindeki ilk adımlarınızın planını birlikte belirleyeceğiz.",
"Başlamaya hazır mısınız?"]},
{t:"Sadece ürünlerle ilgileniyorsa",body:[
"Harika! Ortaklarımızın birçoğu şirketi ilk olarak ürünler sayesinde tanıdı.",
"En çok hangi ürünler ilginizi çekti?",
"*Seçim yapmasına yardımcı olun.*",
"Gelin, bunun için bir saatlik ayrı bir görüşme planlayalım. Her ürünü birlikte ayrıntılı olarak inceleyelim, siz de kişisel danışmanlık alın.",
"Görüşme sırasında tüm sorularınızı cevaplayacağım ve size en uygun ürünleri birlikte seçeceğiz.",
"Hangi gün ve saat size uygun olur?",
"*Tarih ve saati kararlaştırın. Görüşmede ürünlerle ilgili 4. modülü açın (yaklaşık bir saat), adayla birlikte izleyin ve ortaya çıkan soruları cevaplayın.*"]},
{t:"Tereddüt ediyorsa",body:[
"Sizi anlıyorum. Yeni bir iş söz konusu olduğunda tereddüt etmek çok doğal.",
"Açıkça söyleyin, bugün karar vermenizi tam olarak ne engelliyor? Maddi imkânlar, zaman eksikliği, deneyim eksikliği ya da başka bir şey mi?",
"*Nedeni öğrenin ve konuşun.*",
"Bu konuya bir çözüm bulursak, bizimle birlikte başlamaya hazır olur musunuz?"]},
{t:"Düşünmek istiyorsa",body:[
"Elbette. Söyleyin, tam olarak neyi düşünmek istiyorsunuz? Belki bu konuyu şimdi netleştirmenize yardımcı olabilirim.",
"*Adayın gerçekten zamana ihtiyacı varsa, bir sonraki konuşma için belirli bir tarih ve saat belirleyin.*"]},
{t:"Ortak olmaya karar verdiyse",body:[
"Kararınız için tebrikler! Ekibimize hoş geldiniz!",
"Önümüzde birlikte çalışacağımız bir süreç var. Gelişiminizi önemsiyoruz ve size gereken desteği vereceğiz.",
"Hadi kayda başlayalım!"]}]}},
az:{
intro:{label:"Tanışlıq",body:[
"Salam, {C}! Uğur Akademiyasının biznes müsahibəsinə xoş gəlmisiniz!",
"Bu gün sizi buraya {I} dəvət edib — çox dəyər verdiyimiz və hörmət etdiyimiz insan.",
"Zəhmət olmasa, deyin, bugünkü görüşə dəvəti qəbul etməyinizə nə səbəb oldu?",
"*Namizədin cavabını dinləyin.*",
"Ümid edirəm ki, bugünkü görüş axtardığınızı tapmağa kömək edəcək.",
"Görüşümüz təxminən bir saat çəkəcək. Bu gün Uğur Akademiyasının dəstəyi ilə öz biznesinizi qurmaq imkanları ilə tanış olacaqsınız.",
"Amma əvvəlcə sizi Alekslə tanış etmək istəyirəm. Bir vaxtlar o da bu gün siz kimi belə bir müsahibəyə gəlmişdi.",
"Diqqət edin: o, haradan başlayıb, hansı çətinliklərlə üzləşib və nəyin sayəsində həyatını dəyişə bilib.",
"Altı dəqiqə ərzində Aleksin uğur hekayəsi ilə tanış olmağa hazırsınız?",
"*Namizəd razılaşdıqdan sonra.*",
"Elə isə rahat əyləşin. Xoş seyirlər!"]},
p2:{label:"Uğur hekayəsindən sonra",body:[
"Aleksin hekayəsi sizə necə gəldi?",
"*Qısa cavabı dinləyin.*",
"İndi onun yolunun məhz necə başladığını görmək imkanınız var. Özünüzü onun yerinə qoymağa çalışın və bu imkanları öz həyatınıza tətbiq edərək qiymətləndirin.",
"Aleksin biznes görüşündə iştirak etməyə hazırsınız?"]},
p3:{label:"Təqdimatdan sonra",body:[
"Diqqətiniz üçün təşəkkür edirəm!",
"Zəhmət olmasa, deyin, eşitdiklərinizdən ən çox nə marağınızı çəkdi?",
"*Namizədin cavabını dinləyin.*",
"Bəs şəxsən özünüz üçün hansı imkanı gördünüz?",
"*Cavabı dinləyin.*",
"Bu gün biznes müsahibəmizin birinci mərhələsini başa vururuq. İndi qərar vermək lazım deyil. Hər şeyi düşünmək üçün vaxtınız olacaq.",
"İndi sizə yekun testin linkini göndərəcəyəm. Görüş bitdikdən sonra sualları on dəqiqə ərzində diqqətlə cavablandırın.",
"19 və daha çox bal toplasanız, sabahkı görüş üçün sizə iki vaxt variantı təklif edəcəyik. Ən uyğun olanını seçə bilərsiniz.",
"Sabaha qədər yaranan bütün sual və şübhələrinizi telefonunuza qeyd edin. Növbəti görüşdə onları ətraflı araşdıracaq, sizi başlanğıc şərtləri ilə tanış edəcək və bu imkanın sizə uyğun olub-olmadığını birlikdə müəyyən edəcəyik.",
"Testdə uğurlar arzulayıram. Sabahkı görüşədək!"]},
b4:{label:"Yekun görüşdən əvvəl",body:[
"Salam, {C}! Sizi yenidən görməyə şadam!",
"Yekun testdən uğurla keçdiyiniz üçün təbrik edirəm! Biznes müsahibəmizin ikinci, yekun mərhələsinə xoş gəlmisiniz.",
"Deyin, dünənki görüşdən sonra hansı fikirləriniz yarandı?",
"*Namizədin cavabını dinləyin.*",
"Bu gün düşünülmüş qərar qəbul etməyiniz üçün lazım olan bütün məlumatı verməyə çalışacağıq.",
"Əvvəlcə Aleksin iyirmi dəqiqəlik yekun görüşünə baxacaqsınız. Onun suallarına və şübhələrinə diqqət edin. Ola bilsin ki, onların çoxu sizinkilərlə üst-üstə düşür.",
"Sonra on dəqiqə ərzində biznesə başlama şərtləri ilə tanış olacaqsınız. Qalan vaxtı şəxsən sizə və suallarınıza həsr edəcəyik.",
"Davam etməyə hazırsınız?"]},
p4:{label:"Yekun görüşdən sonra",body:[
"Zəhmət olmasa, deyin, suallarınızdan hansılarına artıq cavab aldınız?",
"*Namizədi dinləyin.*",
"İndi praktik hissəyə keçək.",
"Siz artıq bu biznesin necə qurulduğunu, gəlirin haradan formalaşdığını və Uğur Akademiyasının hansı dəstəyi göstərdiyini bilirsiniz.",
"Haradan başlamaq olar, bunun qiyməti nə qədərdir və hansı variant məhz sizə uyğundur — bunu aydınlaşdırmaq qalır.",
"Şirkətdə dörd başlanğıc variantı nəzərdə tutulub. Baxarkən onların üstünlüklərinə diqqət edin və hansının məqsədlərinizə və maliyyə imkanlarınıza uyğun olduğunu düşünün.",
"Başlanğıc şərtləri ilə tanış olmağa hazırsınız?"]},
p5:{label:"Başlanğıc şərtlərindən sonra",body:[
"Beləliklə, {C}, siz artıq məhsullarla, biznes imkanları ilə, Uğur Akademiyasının sistemi və başlanğıc şərtləri ilə tanışsınız.",
"Yekunlaşdırmazdan əvvəl, zəhmət olmasa, deyin, sualınız və ya şübhəniz qaldımı?",
"*Namizədi diqqətlə dinləyin və suallarını cavablandırın.*",
"Biz şirkətin məhsullarından özümüz istifadə edir, bu biznesi inkişaf etdirir və birlikdə böyüyə biləcəyimiz insanlarla maraqlanırıq.",
"Deyin, özünüzü bu layihədə necə görürsünüz? Sizi şəxsi istifadə üçün məhsullar maraqlandırır, yoxsa bizimlə birlikdə öz biznesinizi də inkişaf etdirmək istərdiniz?"],
branches:[
{t:"Biznesə maraq göstərirsə",body:[
"Dörd başlanğıc variantından hansını özünüz üçün nəzərdən keçirirsiniz?",
"*Cavabı dinləyin və seçimin səbəbini dəqiqləşdirin.*",
"Gəlin məqsədlərinizi və büdcənizi nəzərə alaraq sizə ən uyğun variantı birlikdə müəyyən edək.",
"Hazırsınızsa, elə indi qeydiyyatdan keçməyi təklif edirəm. Hər mərhələdə sizə kömək edəcəyəm, sonra isə Uğur Akademiyasında ilk addımlarınızın planını razılaşdıracağıq.",
"Başlamağa hazırsınız?"]},
{t:"Yalnız məhsullar maraqlandırırsa",body:[
"Əla! Tərəfdaşlarımızın çoxunun şirkətlə tanışlığı məhz məhsullardan başlayıb.",
"Hansı məhsullar sizi daha çox maraqlandırdı?",
"*Seçim etməyə kömək edin.*",
"Gəlin bunun üçün bir saatlıq ayrıca görüş təyin edək. Hər bir məhsulla birlikdə ətraflı tanış olarıq və siz fərdi məsləhət alarsınız.",
"Görüş zamanı bütün suallarınızı cavablandıracağam və məhz sizə uyğun məhsulları birlikdə seçəcəyik.",
"Hansı gün və saat sizə uyğundur?",
"*Tarix və saatı razılaşdırın. Görüşdə məhsullar haqqında 4-cü modulu açın (təxminən bir saat), namizədlə birlikdə izləyin və yaranan sualları cavablandırın.*"]},
{t:"Şübhə edirsə",body:[
"Sizi başa düşürəm. Yeni bir işdən söhbət gedəndə şübhə etmək tamamilə təbiidir.",
"Açıq deyin, bu gün qərar verməyinizə məhz nə mane olur? Maliyyə imkanları, vaxt çatışmazlığı, təcrübəsizlik, yoxsa başqa bir şey?",
"*Səbəbi aydınlaşdırın və onu müzakirə edin.*",
"Bu məsələnin həllini tapsaq, bizimlə birlikdə başlamağa hazır olarsınızmı?"]},
{t:"Düşünmək istəyirsə",body:[
"Əlbəttə. Deyin, məhz nə barədə düşünmək istərdiniz? Bəlkə bu məsələni elə indi aydınlaşdırmağa kömək edə bilərəm.",
"*Namizədin həqiqətən vaxta ehtiyacı varsa, növbəti söhbət üçün konkret tarix və saat razılaşdırın.*"]},
{t:"Tərəfdaş olmağa qərar veribsə",body:[
"Qərarınız münasibətilə təbrik edirəm! Komandamıza xoş gəlmisiniz!",
"Qarşıda birgə iş bizi gözləyir. İnkişafınızda maraqlıyıq və sizə lazımi dəstəyi göstərəcəyik.",
"Gəlin qeydiyyata başlayaq!"]}]}},
en:{
intro:{label:"Welcome",body:[
"Hello, {C}! Welcome to your Success Academy business interview!",
"You are here today at the invitation of {I}, someone we truly value and respect.",
"Could you tell me what made you accept the invitation to today’s meeting?",
"*Listen to the candidate’s answer.*",
"I hope today’s meeting will help you find what you are looking for.",
"Our meeting will take about an hour. Today you will learn about the opportunities to build your own business with the support of Success Academy.",
"But first I’d like to introduce you to Alex. Once, just like you today, he came to the same kind of interview.",
"Notice where he started, what difficulties he faced and what helped him change his life.",
"Are you ready to spend six minutes getting to know Alex’s success story?",
"*After the candidate agrees.*",
"Then make yourself comfortable. Enjoy the video!"]},
p2:{label:"After the success story",body:[
"What did you think of Alex’s story?",
"*Listen to a short answer.*",
"Now you have the chance to see exactly how his journey began. Try to put yourself in his place and consider these opportunities in the light of your own life.",
"Are you ready to take part in Alex’s business meeting?"]},
p3:{label:"After the presentation",body:[
"Thank you for your attention!",
"Could you tell me what interested you most in what you heard?",
"*Listen to the candidate’s answer.*",
"And what opportunity did you see for yourself personally?",
"*Listen to the answer.*",
"Today we are completing the first stage of our business interview. You don’t need to make a decision right now. You will have time to think everything over.",
"I’ll now send you a link to the final test. After the meeting, please answer the questions carefully within ten minutes.",
"If you score 19 points or more, we will offer you two time options for tomorrow’s meeting. You can choose the one that suits you best.",
"Until tomorrow, note down on your phone any questions and doubts that come up. At the next meeting we will go through them in detail, introduce you to the starting conditions and decide together whether this opportunity is right for you.",
"Good luck with the test. See you at tomorrow’s meeting!"]},
b4:{label:"Before the final meeting",body:[
"Hello, {C}! Nice to see you again!",
"Congratulations on passing the final test! Welcome to the second, final stage of our business interview.",
"Tell me, what thoughts have you had since yesterday’s meeting?",
"*Listen to the candidate’s answer.*",
"Today we will try to give you all the information you need to make a well-considered decision.",
"First you will watch Alex’s twenty-minute final meeting. Pay attention to his questions and doubts. Many of them may be the same as yours.",
"Then, in ten minutes, you will learn about the business starting conditions. We will devote the remaining time to you personally and to your questions.",
"Are you ready to continue?"]},
p4:{label:"After the final meeting",body:[
"Could you tell me which of your questions have already been answered?",
"*Listen to the candidate.*",
"Now let’s move on to the practical part.",
"You already know how this business works, where the income comes from and what support Success Academy provides.",
"What remains is to work out how you can start, how much it costs and which option suits you best.",
"The company offers four starting options. While watching, pay attention to their advantages and think about which one fits your goals and financial means.",
"Are you ready to learn about the starting conditions?"]},
p5:{label:"After the starting conditions",body:[
"So, {C}, you are now familiar with the products, the business opportunities, the Success Academy system and the starting conditions.",
"Before we sum up, could you tell me whether you have any questions or doubts left?",
"*Listen carefully to the candidate and answer their questions.*",
"We use the company’s products ourselves, we are building this business, and we are interested in people we can grow together with.",
"Tell me, how do you see yourself in this project? Are you interested in the products for personal use, or would you also like to build your own business together with us?"],
branches:[
{t:"If interested in the business",body:[
"Which of the four starting options are you considering for yourself?",
"*Listen to the answer and ask the reason for the choice.*",
"Let’s work out together the option that suits you best, taking into account your goals and budget.",
"If you are ready, I suggest we complete your registration right now. I will help you at every step, and then we will agree on a plan for your first actions in Success Academy.",
"Are you ready to start?"]},
{t:"If interested only in the products",body:[
"Wonderful! For many of our partners, getting to know the company started with the products.",
"Which products interested you the most?",
"*Help them make a choice.*",
"Let’s set aside a separate one-hour meeting for this. We will go through each product together in detail, and you will get a personal consultation.",
"I will answer all your questions along the way, and together we will choose the products that are right for you.",
"What day and time would suit you?",
"*Agree on the date and time. At the meeting, open Module 4 about the products (about an hour), watch it together with the candidate and answer questions as they come up.*"]},
{t:"If in doubt",body:[
"I understand. When it comes to something new, it is perfectly natural to have doubts.",
"Tell me honestly, what exactly is stopping you from making a decision today? Finances, lack of time, lack of experience or something else?",
"*Find out the reason and discuss it.*",
"If we find a solution to this, would you be ready to start together with us?"]},
{t:"If they want to think it over",body:[
"Of course. Tell me, what exactly would you like to think over? Perhaps I can help you sort it out right now.",
"*If the candidate really needs time, agree on a specific date and time for the next conversation.*"]},
{t:"If they decided to become a partner",body:[
"Congratulations on your decision! Welcome to our team!",
"We have work ahead of us together. We care about your development and will give you the support you need.",
"Let’s get started with the registration!"]}]}},
uk:{
intro:{label:"Знайомство",body:[
"Вітаю, {C}! Ласкаво просимо на бізнес-співбесіду Академії успіху!",
"Сьогодні ви тут на запрошення {I} — людини, яку ми дуже цінуємо та поважаємо.",
"Скажіть, будь ласка, що спонукало вас прийняти запрошення на сьогоднішню зустріч?",
"*Вислухайте відповідь кандидата.*",
"Сподіваюся, сьогоднішня зустріч допоможе вам знайти те, що ви шукаєте.",
"Наша зустріч триватиме близько години. Сьогодні ви познайомитеся з можливостями побудови власного бізнесу за підтримки Академії успіху.",
"Але спершу я хочу познайомити вас з Алексом. Колись він, як і ви сьогодні, прийшов на таку саму співбесіду.",
"Зверніть увагу, з чого він починав, яких труднощів зазнав і завдяки чому зміг змінити своє життя.",
"Готові за шість хвилин познайомитися з історією успіху Алекса?",
"*Після згоди кандидата.*",
"Тоді влаштовуйтеся зручніше. Приємного перегляду!"]},
p2:{label:"Після історії успіху",body:[
"Як вам історія Алекса?",
"*Вислухайте коротку відповідь.*",
"Зараз у вас є можливість побачити, з чого саме почався його шлях. Спробуйте поставити себе на його місце й оцінити ці можливості стосовно свого життя.",
"Готові взяти участь у бізнес-зустрічі Алекса?"]},
p3:{label:"Після презентації",body:[
"Дякую вам за увагу!",
"Скажіть, будь ласка, що з почутого зацікавило вас найбільше?",
"*Вислухайте відповідь кандидата.*",
"А яку можливість ви побачили особисто для себе?",
"*Вислухайте відповідь.*",
"Сьогодні ми завершуємо перший етап нашої бізнес-співбесіди. Ухвалювати рішення просто зараз не потрібно. У вас буде час усе обміркувати.",
"Зараз я надішлю вам посилання на підсумковий тест. Після завершення зустрічі уважно дайте відповіді на запитання протягом десяти хвилин.",
"Якщо ви наберете 19 балів або більше, ми запропонуємо вам два варіанти часу для завтрашньої зустрічі. Ви зможете обрати найзручніший.",
"До завтра записуйте в телефоні всі запитання та сумніви, що виникатимуть. На наступній зустрічі ми детально їх розберемо, познайомимо вас з умовами старту й разом визначимо, чи підходить вам ця можливість.",
"Бажаю вам успішно пройти тест. До завтрашньої зустрічі!"]},
b4:{label:"Перед підсумковою зустріччю",body:[
"Вітаю, {C}! Приємно знову вас бачити!",
"Вітаю з успішним проходженням підсумкового тесту! Ласкаво просимо на другий, завершальний етап нашої бізнес-співбесіди.",
"Скажіть, які думки з’явилися у вас після вчорашньої зустрічі?",
"*Вислухайте відповідь кандидата.*",
"Сьогодні ми постараємося дати вам усю необхідну інформацію для ухвалення виваженого рішення.",
"Спочатку ви подивитеся двадцятихвилинну підсумкову зустріч Алекса. Зверніть увагу на його запитання та сумніви. Можливо, багато з них збігаються з вашими.",
"Потім за десять хвилин ви ознайомитеся з умовами старту бізнесу. Решту часу ми присвятимо особисто вам і вашим запитанням.",
"Готові продовжити?"]},
p4:{label:"Після підсумкової зустрічі",body:[
"Скажіть, будь ласка, на які зі своїх запитань ви вже отримали відповіді?",
"*Вислухайте кандидата.*",
"Тепер перейдімо до практичної частини.",
"Ви вже знаєте, як влаштований цей бізнес, звідки формується дохід і яку підтримку надає Академія успіху.",
"Залишилося розібратися, з чого можна почати, скільки це коштує і який варіант підійде саме вам.",
"У компанії передбачено чотири варіанти старту. Під час перегляду зверніть увагу на їхні переваги й подумайте, який із них відповідає вашим цілям і фінансовим можливостям.",
"Готові ознайомитися з умовами старту?"]},
p5:{label:"Після умов старту",body:[
"Отже, {C}, тепер ви знайомі з продукцією, можливостями бізнесу, системою Академії успіху та умовами старту.",
"Перш ніж ми підіб’ємо підсумки, скажіть, будь ласка, чи залишилися у вас запитання або сумніви?",
"*Уважно вислухайте кандидата й дайте відповіді на його запитання.*",
"Ми самі користуємося продукцією компанії, розвиваємо цей бізнес і зацікавлені в людях, з якими зможемо зростати разом.",
"Скажіть, як ви бачите себе в цьому проєкті? Вас цікавить продукція для особистого користування чи ви також хотіли б розвивати власний бізнес разом із нами?"],
branches:[
{t:"Якщо зацікавлений у бізнесі",body:[
"Який із чотирьох варіантів старту ви розглядаєте для себе?",
"*Вислухайте відповідь і з’ясуйте причину вибору.*",
"Давайте разом визначимо найбільш відповідний для вас варіант з урахуванням ваших цілей і бюджету.",
"Якщо ви готові, пропоную просто зараз пройти реєстрацію. Я допоможу вам на кожному етапі, а потім ми узгодимо план ваших перших дій в Академії успіху.",
"Готові почати?"]},
{t:"Якщо цікавить лише продукція",body:[
"Чудово! Знайомство багатьох наших партнерів із компанією починалося саме з продукції.",
"Яка продукція зацікавила вас найбільше?",
"*Допоможіть визначитися з вибором.*",
"Давайте виділимо для цього окрему зустріч на одну годину. Ми разом докладно ознайомимося з кожною продукцією, і ви отримаєте індивідуальну консультацію.",
"Під час зустрічі я відповім на всі ваші запитання, і разом ми доберемо продукцію, яка підходить саме вам.",
"Який день і час будуть для вас зручними?",
"*Узгодьте дату й час. На зустрічі відкрийте модуль 4 про продукцію (близько години), дивіться його разом із кандидатом і відповідайте на запитання, що виникають.*"]},
{t:"Якщо сумнівається",body:[
"Я вас розумію. Коли йдеться про нову справу, цілком природно мати сумніви.",
"Скажіть відверто, що саме заважає вам ухвалити рішення сьогодні? Фінансові можливості, брак часу, відсутність досвіду чи щось інше?",
"*З’ясуйте причину й обговоріть її.*",
"Якщо ми знайдемо рішення цього питання, ви будете готові почати разом із нами?"]},
{t:"Якщо хоче подумати",body:[
"Звісно. Скажіть, над чим саме ви хотіли б ще подумати? Можливо, я зможу допомогти вам розібратися в цьому питанні вже зараз.",
"*Якщо кандидатові справді потрібен час, узгодьте конкретну дату й час наступної розмови.*"]},
{t:"Якщо вирішив стати партнером",body:[
"Вітаю вас з ухваленим рішенням! Ласкаво просимо до нашої команди!",
"Попереду в нас спільна робота. Ми зацікавлені у вашому розвитку й надамо вам необхідну підтримку.",
"Давайте розпочнемо реєстрацію!"]}]}},
ka:{
intro:{label:"გაცნობა",body:[
"გამარჯობა, {C}! კეთილი იყოს თქვენი მობრძანება წარმატების აკადემიის ბიზნეს-გასაუბრებაზე!",
"დღეს აქ ხართ ადამიანის მოწვევით, რომელსაც ძალიან ვაფასებთ და პატივს ვცემთ — {I}.",
"გთხოვთ, მითხარით, რამ გადაგაწყვეტინათ დღევანდელ შეხვედრაზე მოწვევის მიღება?",
"*მოუსმინეთ კანდიდატის პასუხს.*",
"იმედი მაქვს, დღევანდელი შეხვედრა დაგეხმარებათ იპოვოთ ის, რასაც ეძებთ.",
"ჩვენი შეხვედრა დაახლოებით ერთ საათს გაგრძელდება. დღეს გაეცნობით წარმატების აკადემიის მხარდაჭერით საკუთარი ბიზნესის აშენების შესაძლებლობებს.",
"მაგრამ მანამდე მინდა გაგაცნოთ ალექსი. ოდესღაც ისიც, ისევე როგორც თქვენ დღეს, ასეთივე გასაუბრებაზე მოვიდა.",
"ყურადღება მიაქციეთ, საიდან დაიწყო, რა სირთულეები გადაიტანა და რის წყალობით შეძლო ცხოვრების შეცვლა.",
"მზად ხართ, ექვს წუთში გაეცნოთ ალექსის წარმატების ისტორიას?",
"*კანდიდატის თანხმობის შემდეგ.*",
"მაშინ მოხერხებულად მოეწყვეთ. სასიამოვნო ნახვას გისურვებთ!"]},
p2:{label:"წარმატების ისტორიის შემდეგ",body:[
"როგორ მოგეწონათ ალექსის ისტორია?",
"*მოუსმინეთ მოკლე პასუხს.*",
"ახლა გაქვთ შესაძლებლობა, ნახოთ, საიდან დაიწყო მისი გზა. შეეცადეთ, თავი მის ადგილას წარმოიდგინოთ და ეს შესაძლებლობები საკუთარ ცხოვრებასთან მიმართებით შეაფასოთ.",
"მზად ხართ, მიიღოთ მონაწილეობა ალექსის ბიზნეს-შეხვედრაში?"]},
p3:{label:"პრეზენტაციის შემდეგ",body:[
"გმადლობთ ყურადღებისთვის!",
"გთხოვთ, მითხარით, მოსმენილიდან ყველაზე მეტად რა დაგაინტერესათ?",
"*მოუსმინეთ კანდიდატის პასუხს.*",
"და რა შესაძლებლობა დაინახეთ პირადად თქვენთვის?",
"*მოუსმინეთ პასუხს.*",
"დღეს ჩვენი ბიზნეს-გასაუბრების პირველ ეტაპს ვასრულებთ. გადაწყვეტილების მიღება ახლავე საჭირო არ არის. ყველაფრის მოსაფიქრებლად დრო გექნებათ.",
"ახლა გამოგიგზავნით შემაჯამებელი ტესტის ბმულს. შეხვედრის დასრულების შემდეგ ყურადღებით უპასუხეთ კითხვებს ათი წუთის განმავლობაში.",
"თუ 19 ან მეტ ქულას დააგროვებთ, ხვალინდელი შეხვედრისთვის დროის ორ ვარიანტს შემოგთავაზებთ. შეძლებთ, აირჩიოთ ყველაზე მოსახერხებელი.",
"ხვალამდე ჩაიწერეთ ტელეფონში ყველა კითხვა და ეჭვი, რომელიც გაგიჩნდებათ. შემდეგ შეხვედრაზე დაწვრილებით განვიხილავთ მათ, გაგაცნობთ დაწყების პირობებს და ერთად განვსაზღვრავთ, შეესაბამება თუ არა ეს შესაძლებლობა თქვენ.",
"გისურვებთ ტესტის წარმატებით ჩაბარებას. ხვალინდელ შეხვედრამდე!"]},
b4:{label:"შემაჯამებელ შეხვედრამდე",body:[
"გამარჯობა, {C}! სასიამოვნოა თქვენი კვლავ ნახვა!",
"გილოცავთ შემაჯამებელი ტესტის წარმატებით ჩაბარებას! კეთილი იყოს თქვენი მობრძანება ჩვენი ბიზნეს-გასაუბრების მეორე, დასკვნით ეტაპზე.",
"მითხარით, რა ფიქრები გაგიჩნდათ გუშინდელი შეხვედრის შემდეგ?",
"*მოუსმინეთ კანდიდატის პასუხს.*",
"დღეს შევეცდებით, მოგაწოდოთ ყველა საჭირო ინფორმაცია აწონ-დაწონილი გადაწყვეტილების მისაღებად.",
"ჯერ ნახავთ ალექსის ოცწუთიან შემაჯამებელ შეხვედრას. ყურადღება მიაქციეთ მის კითხვებსა და ეჭვებს. შესაძლოა, ბევრი მათგანი თქვენსას ემთხვევა.",
"შემდეგ ათ წუთში გაეცნობით ბიზნესის დაწყების პირობებს. დარჩენილ დროს პირადად თქვენ და თქვენს კითხვებს დავუთმობთ.",
"მზად ხართ, გავაგრძელოთ?"]},
p4:{label:"შემაჯამებელი შეხვედრის შემდეგ",body:[
"გთხოვთ, მითხარით, თქვენს რომელ კითხვებზე მიიღეთ უკვე პასუხი?",
"*მოუსმინეთ კანდიდატს.*",
"ახლა გადავიდეთ პრაქტიკულ ნაწილზე.",
"თქვენ უკვე იცით, როგორ არის მოწყობილი ეს ბიზნესი, საიდან ყალიბდება შემოსავალი და რა მხარდაჭერას გაძლევთ წარმატების აკადემია.",
"დარჩა გავარკვიოთ, საიდან შეიძლება დაწყება, რა ღირს ეს და რომელი ვარიანტი მოგერგებათ სწორედ თქვენ.",
"კომპანიაში დაწყების ოთხი ვარიანტია გათვალისწინებული. ყურებისას ყურადღება მიაქციეთ მათ უპირატესობებს და იფიქრეთ, რომელი შეესაბამება თქვენს მიზნებსა და ფინანსურ შესაძლებლობებს.",
"მზად ხართ, გაეცნოთ დაწყების პირობებს?"]},
p5:{label:"დაწყების პირობების ჩვენების შემდეგ",body:[
"ასე რომ, {C}, ახლა უკვე იცნობთ პროდუქციას, ბიზნესის შესაძლებლობებს, წარმატების აკადემიის სისტემას და დაწყების პირობებს.",
"სანამ შევაჯამებთ, გთხოვთ, მითხარით, ხომ არ დაგრჩათ კითხვები ან ეჭვები?",
"*ყურადღებით მოუსმინეთ კანდიდატს და უპასუხეთ მის კითხვებს.*",
"ჩვენ თავად ვიყენებთ კომპანიის პროდუქციას, ვავითარებთ ამ ბიზნესს და დაინტერესებული ვართ ადამიანებით, რომლებთან ერთადაც შევძლებთ ზრდას.",
"მითხარით, როგორ ხედავთ საკუთარ თავს ამ პროექტში? გაინტერესებთ პროდუქცია პირადი მოხმარებისთვის თუ ასევე ისურვებდით ჩვენთან ერთად საკუთარი ბიზნესის განვითარებას?"],
branches:[
{t:"თუ ბიზნესით არის დაინტერესებული",body:[
"დაწყების ოთხი ვარიანტიდან რომელს განიხილავთ თქვენთვის?",
"*მოუსმინეთ პასუხს და დააზუსტეთ არჩევანის მიზეზი.*",
"მოდით, ერთად განვსაზღვროთ თქვენთვის ყველაზე შესაფერისი ვარიანტი თქვენი მიზნებისა და ბიუჯეტის გათვალისწინებით.",
"თუ მზად ხართ, გთავაზობთ, ახლავე გაიაროთ რეგისტრაცია. ყოველ ეტაპზე დაგეხმარებით, შემდეგ კი შევათანხმებთ თქვენი პირველი ნაბიჯების გეგმას წარმატების აკადემიაში.",
"მზად ხართ დასაწყებად?"]},
{t:"თუ მხოლოდ პროდუქცია აინტერესებს",body:[
"შესანიშნავია! ჩვენი ბევრი პარტნიორის კომპანიასთან გაცნობა სწორედ პროდუქციით დაიწყო.",
"რომელმა პროდუქციამ დაგაინტერესათ ყველაზე მეტად?",
"*დაეხმარეთ არჩევანის გაკეთებაში.*",
"მოდით, ამისთვის ცალკე ერთსაათიანი შეხვედრა დავნიშნოთ. ერთად დეტალურად გავეცნობით თითოეულ პროდუქტს და თქვენ ინდივიდუალურ კონსულტაციას მიიღებთ.",
"შეხვედრისას ყველა თქვენს კითხვას ვუპასუხებ და ერთად შევარჩევთ სწორედ თქვენთვის შესაფერის პროდუქციას.",
"რომელი დღე და საათი იქნება თქვენთვის მოსახერხებელი?",
"*შეათანხმეთ თარიღი და დრო. შეხვედრაზე გახსენით მე-4 მოდული პროდუქციის შესახებ (დაახლოებით ერთი საათი), უყურეთ მას კანდიდატთან ერთად და უპასუხეთ წამოჭრილ კითხვებს.*"]},
{t:"თუ ეჭვი ეპარება",body:[
"მესმის თქვენი. როცა საქმე ახალ საქმიანობას ეხება, ეჭვები სრულიად ბუნებრივია.",
"გულწრფელად მითხარით, კონკრეტულად რა გიშლით ხელს, რომ დღეს მიიღოთ გადაწყვეტილება? ფინანსური შესაძლებლობები, დროის ნაკლებობა, გამოცდილების უქონლობა თუ სხვა რამ?",
"*გაარკვიეთ მიზეზი და განიხილეთ იგი.*",
"თუ ამ საკითხის გადაწყვეტას ვიპოვით, მზად იქნებით, ჩვენთან ერთად დაიწყოთ?"]},
{t:"თუ სურს დაფიქრება",body:[
"რა თქმა უნდა. მითხარით, კონკრეტულად რაზე გსურთ კიდევ დაფიქრება? შესაძლოა, ამ საკითხში გარკვევაში ახლავე დაგეხმაროთ.",
"*თუ კანდიდატს ნამდვილად სჭირდება დრო, შეათანხმეთ შემდეგი საუბრის კონკრეტული თარიღი და დრო.*"]},
{t:"თუ პარტნიორობა გადაწყვიტა",body:[
"გილოცავთ მიღებულ გადაწყვეტილებას! კეთილი იყოს თქვენი მობრძანება ჩვენს გუნდში!",
"წინ ერთობლივი მუშაობა გველის. დაინტერესებული ვართ თქვენი განვითარებით და საჭირო მხარდაჭერას გაგიწევთ.",
"მოდით, დავიწყოთ რეგისტრაცია!"]}]}},
uz:{
intro:{label:"Tanishuv",body:[
"Assalomu alaykum, {C}! Muvaffaqiyat akademiyasining biznes-suhbatiga xush kelibsiz!",
"Bugun sizni bu yerga {I} taklif qildi — biz juda qadrlaydigan va hurmat qiladigan inson.",
"Iltimos, ayting-chi, bugungi uchrashuvga taklifni qabul qilishingizga nima sabab bo‘ldi?",
"*Nomzodning javobini tinglang.*",
"Umid qilamanki, bugungi uchrashuv sizga izlayotgan narsangizni topishga yordam beradi.",
"Uchrashuvimiz taxminan bir soat davom etadi. Bugun siz Muvaffaqiyat akademiyasi ko‘magida o‘z biznesingizni qurish imkoniyatlari bilan tanishasiz.",
"Lekin avval sizni Aleks bilan tanishtirmoqchiman. Bir paytlar u ham xuddi bugun siz kabi shunday suhbatga kelgan edi.",
"E’tibor bering: u nimadan boshlagan, qanday qiyinchiliklarga duch kelgan va nima tufayli hayotini o‘zgartira olgan.",
"Olti daqiqada Aleksning muvaffaqiyat hikoyasi bilan tanishishga tayyormisiz?",
"*Nomzod rozi bo‘lgandan keyin.*",
"Unda qulayroq o‘tiring. Marhamat, tomosha qiling!"]},
p2:{label:"Muvaffaqiyat hikoyasidan keyin",body:[
"Aleksning hikoyasi sizga qanday tuyuldi?",
"*Qisqa javobni tinglang.*",
"Endi sizda uning yo‘li aynan nimadan boshlanganini ko‘rish imkoniyati bor. O‘zingizni uning o‘rniga qo‘yib ko‘ring va bu imkoniyatlarni o‘z hayotingizga nisbatan baholang.",
"Aleksning biznes-uchrashuvida ishtirok etishga tayyormisiz?"]},
p3:{label:"Taqdimotdan keyin",body:[
"E’tiboringiz uchun rahmat!",
"Iltimos, ayting-chi, eshitganlaringizdan sizni eng ko‘p nima qiziqtirdi?",
"*Nomzodning javobini tinglang.*",
"Shaxsan o‘zingiz uchun qanday imkoniyatni ko‘rdingiz?",
"*Javobni tinglang.*",
"Bugun biznes-suhbatimizning birinchi bosqichini yakunlaymiz. Hoziroq qaror qabul qilish shart emas. Hammasini o‘ylab ko‘rish uchun vaqtingiz bo‘ladi.",
"Hozir sizga yakuniy test havolasini yuboraman. Uchrashuv tugagach, savollarga o‘n daqiqa ichida diqqat bilan javob bering.",
"Agar 19 ball yoki undan ko‘p to‘plasangiz, ertangi uchrashuv uchun sizga ikkita vaqt variantini taklif qilamiz. Eng qulayini tanlashingiz mumkin.",
"Ertagacha paydo bo‘ladigan barcha savol va shubhalaringizni telefoningizga yozib boring. Keyingi uchrashuvda ularni batafsil ko‘rib chiqamiz, sizni boshlash shartlari bilan tanishtiramiz va bu imkoniyat sizga mos kelish-kelmasligini birgalikda aniqlaymiz.",
"Testdan muvaffaqiyatli o‘tishingizni tilayman. Ertangi uchrashuvgacha!"]},
b4:{label:"Yakuniy uchrashuvdan oldin",body:[
"Assalomu alaykum, {C}! Sizni yana ko‘rganimdan xursandman!",
"Yakuniy testdan muvaffaqiyatli o‘tganingiz bilan tabriklayman! Biznes-suhbatimizning ikkinchi, yakunlovchi bosqichiga xush kelibsiz.",
"Ayting-chi, kechagi uchrashuvdan keyin qanday fikrlar paydo bo‘ldi?",
"*Nomzodning javobini tinglang.*",
"Bugun puxta o‘ylangan qaror qabul qilishingiz uchun barcha kerakli ma’lumotlarni berishga harakat qilamiz.",
"Avval Aleksning yigirma daqiqalik yakuniy uchrashuvini tomosha qilasiz. Uning savollari va shubhalariga e’tibor bering. Ehtimol, ularning ko‘pchiligi siznikiga o‘xshaydi.",
"So‘ngra o‘n daqiqada biznesni boshlash shartlari bilan tanishasiz. Qolgan vaqtni shaxsan sizga va savollaringizga ajratamiz.",
"Davom etishga tayyormisiz?"]},
p4:{label:"Yakuniy uchrashuvdan keyin",body:[
"Iltimos, ayting-chi, savollaringizdan qaysilariga allaqachon javob oldingiz?",
"*Nomzodni tinglang.*",
"Endi amaliy qismga o‘tamiz.",
"Siz allaqachon bu biznes qanday tuzilganini, daromad qayerdan shakllanishini va Muvaffaqiyat akademiyasi qanday ko‘mak berishini bilasiz.",
"Nimadan boshlash mumkinligi, bu qancha turishi va aynan sizga qaysi variant mos kelishini aniqlab olish qoldi.",
"Kompaniyada boshlashning to‘rtta varianti ko‘zda tutilgan. Tomosha qilayotganda ularning afzalliklariga e’tibor bering va qaysi biri maqsadlaringiz hamda moliyaviy imkoniyatlaringizga mos kelishini o‘ylab ko‘ring.",
"Boshlash shartlari bilan tanishishga tayyormisiz?"]},
p5:{label:"Boshlash shartlaridan keyin",body:[
"Xullas, {C}, endi siz mahsulotlar, biznes imkoniyatlari, Muvaffaqiyat akademiyasi tizimi va boshlash shartlari bilan tanishsiz.",
"Xulosa qilishdan oldin, iltimos, ayting-chi, sizda savol yoki shubhalar qoldimi?",
"*Nomzodni diqqat bilan tinglang va savollariga javob bering.*",
"Biz kompaniya mahsulotlaridan o‘zimiz foydalanamiz, bu biznesni rivojlantiramiz va birga o‘sishimiz mumkin bo‘lgan insonlardan manfaatdormiz.",
"Ayting-chi, o‘zingizni bu loyihada qanday ko‘rasiz? Sizni shaxsiy foydalanish uchun mahsulotlar qiziqtiradimi yoki biz bilan birga o‘z biznesingizni ham rivojlantirishni xohlaysizmi?"],
branches:[
{t:"Agar biznesga qiziqsa",body:[
"Boshlashning to‘rtta variantidan qaysi birini o‘zingiz uchun ko‘rib chiqyapsiz?",
"*Javobni tinglang va tanlov sababini aniqlang.*",
"Keling, maqsadlaringiz va byudjetingizni hisobga olib, sizga eng mos variantni birgalikda aniqlaymiz.",
"Agar tayyor bo‘lsangiz, hoziroq ro‘yxatdan o‘tishni taklif qilaman. Har bir bosqichda sizga yordam beraman, so‘ngra Muvaffaqiyat akademiyasidagi dastlabki harakatlaringiz rejasini kelishib olamiz.",
"Boshlashga tayyormisiz?"]},
{t:"Agar faqat mahsulotlar qiziqtirsa",body:[
"Ajoyib! Ko‘plab hamkorlarimizning kompaniya bilan tanishuvi aynan mahsulotlardan boshlangan.",
"Sizni qaysi mahsulotlar ko‘proq qiziqtirdi?",
"*Tanlov qilishga yordam bering.*",
"Keling, buning uchun bir soatlik alohida uchrashuv belgilaymiz. Har bir mahsulot bilan birga batafsil tanishamiz va siz shaxsiy maslahat olasiz.",
"Uchrashuv davomida barcha savollaringizga javob beraman va aynan sizga mos mahsulotlarni birgalikda tanlaymiz.",
"Qaysi kun va soat sizga qulay bo‘ladi?",
"*Sana va vaqtni kelishib oling. Uchrashuvda mahsulotlar haqidagi 4-modulni oching (taxminan bir soat), uni nomzod bilan birga tomosha qiling va tug‘ilgan savollarga javob bering.*"]},
{t:"Agar shubhalansa",body:[
"Sizni tushunaman. Yangi ish haqida gap ketganda shubhalanish tabiiy hol.",
"Ochig‘ini ayting, bugun qaror qabul qilishingizga aynan nima xalaqit beryapti? Moliyaviy imkoniyatlar, vaqt yetishmasligi, tajriba yo‘qligi yoki boshqa narsa?",
"*Sababini aniqlang va uni muhokama qiling.*",
"Agar bu masalaning yechimini topsak, biz bilan birga boshlashga tayyor bo‘lasizmi?"]},
{t:"Agar o‘ylab ko‘rmoqchi bo‘lsa",body:[
"Albatta. Ayting-chi, aynan nima haqida yana o‘ylab ko‘rmoqchisiz? Balki bu masalani hoziroq aniqlashtirishga yordam bera olarman.",
"*Agar nomzodga haqiqatan vaqt kerak bo‘lsa, keyingi suhbatning aniq sanasi va vaqtini kelishib oling.*"]},
{t:"Agar hamkor bo‘lishga qaror qilsa",body:[
"Qaroringiz bilan tabriklayman! Jamoamizga xush kelibsiz!",
"Oldinda bizni birgalikdagi ish kutmoqda. Rivojlanishingizdan manfaatdormiz va sizga kerakli ko‘makni beramiz.",
"Keling, ro‘yxatdan o‘tishni boshlaymiz!"]}]}},
kk:{
intro:{label:"Танысу",body:[
"Сәлеметсіз бе, {C}! Табыс академиясының бизнес-сұхбатына қош келдіңіз!",
"Бүгін сізді мұнда {I} шақырды — біз қатты бағалайтын және құрметтейтін адам.",
"Айтыңызшы, бүгінгі кездесуге шақыруды қабылдауыңызға не себеп болды?",
"*Үміткердің жауабын тыңдаңыз.*",
"Бүгінгі кездесу сізге іздегеніңізді табуға көмектеседі деп үміттенемін.",
"Кездесуіміз шамамен бір сағатқа созылады. Бүгін сіз Табыс академиясының қолдауымен өз бизнесіңізді құру мүмкіндіктерімен танысасыз.",
"Бірақ алдымен сізді Алекспен таныстырғым келеді. Бір кездері ол да дәл бүгінгі сіз сияқты осындай сұхбатқа келген.",
"Назар аударыңыз: ол неден бастады, қандай қиындықтарды бастан өткерді және не арқасында өмірін өзгерте алды.",
"Алты минутта Алекстің табыс тарихымен танысуға дайынсыз ба?",
"*Үміткер келіскеннен кейін.*",
"Ендеше ыңғайланып отырыңыз. Тамашалаңыз!"]},
p2:{label:"Табыс тарихынан кейін",body:[
"Алекстің тарихы сізге қалай әсер етті?",
"*Қысқа жауапты тыңдаңыз.*",
"Енді сізде оның жолы нақты неден басталғанын көру мүмкіндігі бар. Өзіңізді оның орнына қойып көріңіз және осы мүмкіндіктерді өз өміріңізге қатысты бағалаңыз.",
"Алекстің бизнес-кездесуіне қатысуға дайынсыз ба?"]},
p3:{label:"Таныстырылымнан кейін",body:[
"Назар аударғаныңызға рахмет!",
"Айтыңызшы, естігеніңіздің ішінде сізді ең көп не қызықтырды?",
"*Үміткердің жауабын тыңдаңыз.*",
"Ал жеке өзіңіз үшін қандай мүмкіндік көрдіңіз?",
"*Жауапты тыңдаңыз.*",
"Бүгін біз бизнес-сұхбатымыздың бірінші кезеңін аяқтаймыз. Дәл қазір шешім қабылдаудың қажеті жоқ. Бәрін ойлануға уақытыңыз болады.",
"Қазір сізге қорытынды тесттің сілтемесін жіберемін. Кездесу аяқталған соң сұрақтарға он минут ішінде мұқият жауап беріңіз.",
"Егер 19 немесе одан көп ұпай жинасаңыз, ертеңгі кездесу үшін сізге екі уақыт нұсқасын ұсынамыз. Өзіңізге ең ыңғайлысын таңдай аласыз.",
"Ертеңге дейін туындаған барлық сұрақтар мен күмәндарыңызды телефоныңызға жазып отырыңыз. Келесі кездесуде оларды егжей-тегжейлі талдаймыз, сізді бастау шарттарымен таныстырамыз және бұл мүмкіндік сізге сай келетін-келмейтінін бірге анықтаймыз.",
"Тесттен сәтті өтуіңізге тілектеспін. Ертеңгі кездесуге дейін!"]},
b4:{label:"Қорытынды кездесуге дейін",body:[
"Сәлеметсіз бе, {C}! Сізді қайта көргеніме қуаныштымын!",
"Қорытынды тесттен сәтті өткеніңізбен құттықтаймын! Бизнес-сұхбатымыздың екінші, қорытынды кезеңіне қош келдіңіз.",
"Айтыңызшы, кешегі кездесуден кейін қандай ойлар пайда болды?",
"*Үміткердің жауабын тыңдаңыз.*",
"Бүгін біз сізге салмақты шешім қабылдау үшін қажетті барлық ақпаратты беруге тырысамыз.",
"Алдымен Алекстің жиырма минуттық қорытынды кездесуін көресіз. Оның сұрақтары мен күмәндарына назар аударыңыз. Мүмкін, олардың көбі сіздікімен сәйкес келетін шығар.",
"Содан кейін он минут ішінде бизнесті бастау шарттарымен танысасыз. Қалған уақытты жеке өзіңізге және сұрақтарыңызға арнаймыз.",
"Жалғастыруға дайынсыз ба?"]},
p4:{label:"Қорытынды кездесуден кейін",body:[
"Айтыңызшы, сұрақтарыңыздың қайсысына жауап алып үлгердіңіз?",
"*Үміткерді тыңдаңыз.*",
"Енді практикалық бөлімге көшейік.",
"Сіз бұл бизнестің қалай құрылғанын, табыс қайдан қалыптасатынын және Табыс академиясы қандай қолдау көрсететінін білесіз.",
"Неден бастауға болатынын, оның қанша тұратынын және дәл сізге қай нұсқа сай келетінін анықтау қалды.",
"Компанияда бастаудың төрт нұсқасы қарастырылған. Көру барысында олардың артықшылықтарына назар аударып, қайсысы мақсаттарыңыз бен қаржылық мүмкіндіктеріңізге сай келетінін ойланыңыз.",
"Бастау шарттарымен танысуға дайынсыз ба?"]},
p5:{label:"Бастау шарттарынан кейін",body:[
"Сонымен, {C}, енді сіз өнімдермен, бизнес мүмкіндіктерімен, Табыс академиясының жүйесімен және бастау шарттарымен таныссыз.",
"Қорытынды жасамас бұрын, айтыңызшы, сізде сұрақтар немесе күмәндар қалды ма?",
"*Үміткерді мұқият тыңдап, сұрақтарына жауап беріңіз.*",
"Біз компанияның өнімдерін өзіміз пайдаланамыз, осы бизнесті дамытамыз және бірге өсе алатын адамдарға мүдделіміз.",
"Айтыңызшы, өзіңізді бұл жобада қалай көресіз? Сізді жеке пайдалануға арналған өнімдер қызықтыра ма, әлде бізбен бірге өз бизнесіңізді де дамытқыңыз келе ме?"],
branches:[
{t:"Бизнеске қызығушылық танытса",body:[
"Бастаудың төрт нұсқасының қайсысын өзіңіз үшін қарастырып жүрсіз?",
"*Жауапты тыңдап, таңдаудың себебін нақтылаңыз.*",
"Мақсаттарыңыз бен бюджетіңізді ескере отырып, сізге ең қолайлы нұсқаны бірге анықтайық.",
"Егер дайын болсаңыз, дәл қазір тіркеуден өтуді ұсынамын. Әр кезеңде сізге көмектесемін, содан кейін Табыс академиясындағы алғашқы қадамдарыңыздың жоспарын келісеміз.",
"Бастауға дайынсыз ба?"]},
{t:"Тек өнімдер қызықтырса",body:[
"Тамаша! Көптеген серіктестеріміздің компаниямен танысуы дәл өнімдерден басталған.",
"Сізді қай өнімдер көбірек қызықтырды?",
"*Таңдау жасауға көмектесіңіз.*",
"Бұл үшін бір сағаттық бөлек кездесу белгілейік. Әр өніммен бірге егжей-тегжейлі танысамыз және сіз жеке кеңес аласыз.",
"Кездесу барысында барлық сұрақтарыңызға жауап беремін және дәл сізге сай келетін өнімдерді бірге таңдаймыз.",
"Қай күн мен уақыт сізге ыңғайлы болады?",
"*Күні мен уақытын келісіңіз. Кездесуде өнімдер туралы 4-модульді ашыңыз (шамамен бір сағат), оны үміткермен бірге көріп, туындаған сұрақтарға жауап беріңіз.*"]},
{t:"Күмәнданса",body:[
"Сізді түсінемін. Жаңа іс туралы сөз болғанда күмәндану әбден табиғи.",
"Ашығын айтыңызшы, бүгін шешім қабылдауыңызға нақты не кедергі? Қаржылық мүмкіндіктер, уақыттың жетіспеуі, тәжірибенің жоқтығы ма, әлде басқа нәрсе ме?",
"*Себебін анықтап, оны талқылаңыз.*",
"Егер осы мәселенің шешімін тапсақ, бізбен бірге бастауға дайын боласыз ба?"]},
{t:"Ойланғысы келсе",body:[
"Әрине. Айтыңызшы, нақты не туралы тағы ойланғыңыз келеді? Мүмкін, бұл мәселені дәл қазір анықтауға көмектесе аламын.",
"*Егер үміткерге шынымен уақыт қажет болса, келесі әңгіменің нақты күні мен уақытын келісіңіз.*"]},
{t:"Серіктес болуға шешім қабылдаса",body:[
"Қабылдаған шешіміңізбен құттықтаймын! Командамызға қош келдіңіз!",
"Алда бізді бірлескен жұмыс күтіп тұр. Біз сіздің дамуыңызға мүдделіміз және қажетті қолдау көрсетеміз.",
"Ендеше, тіркеуді бастайық!"]}]}},
mn:{
intro:{label:"Танилцах",body:[
"Сайн байна уу, {C}! Амжилтын академийн бизнес ярилцлагад тавтай морилно уу!",
"Өнөөдөр таныг энд урьсан хүн бол {I} — бидний маш их үнэлж, хүндэлдэг хүн.",
"Өнөөдрийн уулзалтад ирэх урилгыг хүлээн авахад юу нөлөөлсөн бэ, хэлж өгнө үү?",
"*Нэр дэвшигчийн хариултыг сонсоорой.*",
"Өнөөдрийн уулзалт таны хайж буй зүйлийг олоход тусална гэж найдаж байна.",
"Бидний уулзалт ойролцоогоор нэг цаг үргэлжилнэ. Өнөөдөр та Амжилтын академийн дэмжлэгтэйгээр өөрийн бизнесийг байгуулах боломжуудтай танилцана.",
"Гэхдээ эхлээд би таныг Алекстай танилцуулахыг хүсч байна. Нэгэн цагт тэр ч бас өнөөдрийн тан шиг ийм ярилцлагад ирж байсан юм.",
"Тэр юунаас эхэлсэн, ямар бэрхшээл туулсан, юуны ачаар амьдралаа өөрчилж чадсаныг анзаараарай.",
"Зургаан минутын дотор Алексийн амжилтын түүхтэй танилцахад бэлэн үү?",
"*Нэр дэвшигч зөвшөөрсний дараа.*",
"Тэгвэл тухтай суугаарай. Ингээд үзэцгээе!"]},
p2:{label:"Амжилтын түүхийн дараа",body:[
"Алексийн түүх танд ямар санагдсан бэ?",
"*Товч хариултыг сонсоорой.*",
"Одоо танд түүний зам яг юунаас эхэлснийг харах боломж байна. Өөрийгөө түүний оронд тавьж, эдгээр боломжийг өөрийн амьдралтай холбон үнэлж үзээрэй.",
"Алексийн бизнес уулзалтад оролцоход бэлэн үү?"]},
p3:{label:"Танилцуулгын дараа",body:[
"Анхаарал хандуулсанд баярлалаа!",
"Сонссон зүйлсээс юу таны сонирхлыг хамгийн их татсан бэ, хэлж өгнө үү?",
"*Нэр дэвшигчийн хариултыг сонсоорой.*",
"Харин та өөртөө ямар боломж олж харсан бэ?",
"*Хариултыг сонсоорой.*",
"Өнөөдөр бид бизнес ярилцлагынхаа эхний шатыг дуусгаж байна. Яг одоо шийдвэр гаргах шаардлагагүй. Бүх зүйлийг бодож үзэх цаг танд байна.",
"Одоо би танд эцсийн тестийн холбоосыг илгээнэ. Уулзалт дууссаны дараа асуултуудад арван минутын дотор анхааралтай хариулаарай.",
"Хэрэв та 19 ба түүнээс дээш оноо авбал маргаашийн уулзалтад зориулж хоёр цагийн сонголт санал болгоно. Та өөрт хамгийн тохиромжтойг нь сонгох боломжтой.",
"Маргааш хүртэл төрсөн бүх асуулт, эргэлзээгээ утсандаа тэмдэглэж аваарай. Дараагийн уулзалтаар бид тэдгээрийг нарийвчлан авч үзэж, таныг эхлэх нөхцөлтэй танилцуулж, энэ боломж танд тохирох эсэхийг хамтдаа тодорхойлно.",
"Тестээ амжилттай өгөхийг хүсье. Маргаашийн уулзалт хүртэл баяртай!"]},
b4:{label:"Эцсийн уулзалтын өмнө",body:[
"Сайн байна уу, {C}! Тантай дахин уулзаж байгаадаа баяртай байна!",
"Эцсийн тестийг амжилттай өгсөнд баяр хүргэе! Бизнес ярилцлагынхаа хоёр дахь, төгсгөлийн шатанд тавтай морилно уу.",
"Өчигдрийн уулзалтын дараа танд ямар бодол төрсөн бэ?",
"*Нэр дэвшигчийн хариултыг сонсоорой.*",
"Өнөөдөр бид танд ухаалаг шийдвэр гаргахад шаардлагатай бүх мэдээллийг өгөхийг хичээнэ.",
"Эхлээд та Алексийн хорин минутын эцсийн уулзалтыг үзнэ. Түүний асуулт, эргэлзээнд анхаарлаа хандуулаарай. Магадгүй тэдгээрийн олонх нь таныхтай давхцаж байж болох юм.",
"Дараа нь арван минутын дотор бизнес эхлэх нөхцөлтэй танилцана. Үлдсэн цагийг бид танд болон таны асуултуудад зориулна.",
"Үргэлжлүүлэхэд бэлэн үү?"]},
p4:{label:"Эцсийн уулзалтын дараа",body:[
"Та асуултуудынхаа алинд нь аль хэдийн хариулт авсан бэ, хэлж өгнө үү?",
"*Нэр дэвшигчийг сонсоорой.*",
"Одоо практик хэсэг рүү шилжье.",
"Энэ бизнес хэрхэн зохион байгуулагддаг, орлого хаанаас бүрддэг, Амжилтын академи ямар дэмжлэг үзүүлдгийг та аль хэдийн мэдэж байна.",
"Юунаас эхэлж болох, энэ нь хэр их зардалтай, аль хувилбар яг танд тохирохыг тодруулах л үлдлээ.",
"Компанид эхлэх дөрвөн хувилбар бий. Үзэх явцдаа тэдгээрийн давуу талд анхаарч, аль нь таны зорилго, санхүүгийн боломжид нийцэхийг бодоорой.",
"Эхлэх нөхцөлтэй танилцахад бэлэн үү?"]},
p5:{label:"Эхлэх нөхцөлийг үзүүлсний дараа",body:[
"Ингээд, {C}, та одоо бүтээгдэхүүн, бизнесийн боломж, Амжилтын академийн систем болон эхлэх нөхцөлтэй танилцлаа.",
"Дүгнэлт хийхийн өмнө танд асуулт эсвэл эргэлзээ үлдсэн үү, хэлж өгнө үү?",
"*Нэр дэвшигчийг анхааралтай сонсож, асуултад нь хариулаарай.*",
"Бид компанийн бүтээгдэхүүнийг өөрсдөө хэрэглэж, энэ бизнесийг хөгжүүлж байгаа бөгөөд хамтдаа өсөж чадах хүмүүсийг сонирхож байна.",
"Энэ төсөлд өөрийгөө хэрхэн харж байна вэ? Таныг хувийн хэрэглээний бүтээгдэхүүн сонирхож байна уу, эсвэл бидэнтэй хамт өөрийн бизнесийг хөгжүүлэхийг ч хүсч байна уу?"],
branches:[
{t:"Бизнес сонирхож байвал",body:[
"Эхлэх дөрвөн хувилбараас алийг нь өөртөө авч үзэж байна вэ?",
"*Хариултыг сонсож, сонголтын шалтгааныг тодруулаарай.*",
"Таны зорилго, төсвийг харгалзан танд хамгийн тохиромжтой хувилбарыг хамтдаа тодорхойлъё.",
"Хэрэв бэлэн бол яг одоо бүртгүүлэхийг санал болгож байна. Би алхам бүрт тань тусална, дараа нь Амжилтын академид хийх анхны алхмуудын төлөвлөгөөгөө тохиролцоно.",
"Эхлэхэд бэлэн үү?"]},
{t:"Зөвхөн бүтээгдэхүүн сонирхож байвал",body:[
"Гайхалтай! Манай олон түншийн компанитай танилцах явдал яг бүтээгдэхүүнээс эхэлсэн.",
"Аль бүтээгдэхүүн таны сонирхлыг хамгийн их татсан бэ?",
"*Сонголт хийхэд нь тусална уу.*",
"Үүнд зориулж нэг цагийн тусдаа уулзалт товлоё. Бид бүтээгдэхүүн бүртэй хамтдаа дэлгэрэнгүй танилцаж, та ганцаарчилсан зөвлөгөө авна.",
"Уулзалтын явцад би таны бүх асуултад хариулж, яг танд тохирох бүтээгдэхүүнийг хамтдаа сонгоно.",
"Аль өдөр, хэдэн цагт танд тохиромжтой вэ?",
"*Өдөр, цагаа тохиролцоорой. Уулзалтаар бүтээгдэхүүний тухай 4-р модулийг нээж (ойролцоогоор нэг цаг), нэр дэвшигчтэй хамт үзэж, гарсан асуултад нь хариулаарай.*"]},
{t:"Эргэлзэж байвал",body:[
"Би таныг ойлгож байна. Шинэ ажлын тухай яригдах үед эргэлзэх нь туйлын байгалийн зүйл.",
"Нээлттэй хэлээч, өнөөдөр шийдвэр гаргахад тань яг юу саад болж байна вэ? Санхүүгийн боломж, цаг завны хомсдол, туршлагагүй байдал уу, эсвэл өөр зүйл үү?",
"*Шалтгааныг тодруулж, хамтдаа ярилцаарай.*",
"Хэрэв бид энэ асуудлын шийдлийг олвол та бидэнтэй хамт эхлэхэд бэлэн байх уу?"]},
{t:"Бодож үзэхийг хүсвэл",body:[
"Мэдээж. Яг юуны талаар дахин бодож үзэхийг хүсч байна вэ? Магадгүй би энэ асуудлыг одоо тодруулахад тусалж чадах байх.",
"*Хэрэв нэр дэвшигчид үнэхээр хугацаа хэрэгтэй бол дараагийн ярианы тодорхой өдөр, цагийг тохиролцоорой.*"]},
{t:"Түнш болохоор шийдсэн бол",body:[
"Шийдвэр гаргасанд тань баяр хүргэе! Манай багт тавтай морил!",
"Бидний өмнө хамтын ажил хүлээж байна. Бид таны хөгжлийг чухалчилж, шаардлагатай дэмжлэгийг үзүүлнэ.",
"Ингээд бүртгэлээ эхлүүлцгээе!"]}]}},
ky:{
intro:{label:"Таанышуу",body:[
"Саламатсызбы, {C}! Ийгилик академиясынын бизнес-маегине кош келиңиз!",
"Бүгүн сизди бул жакка {I} чакырды — биз абдан баалаган жана урматтаган адам.",
"Айтыңызчы, бүгүнкү жолугушууга чакырууну кабыл алууга сизди эмне түрткү берди?",
"*Талапкердин жообун угуңуз.*",
"Бүгүнкү жолугушуу сизге издегениңизди табууга жардам берет деп үмүттөнөм.",
"Жолугушуубуз болжол менен бир саатка созулат. Бүгүн сиз Ийгилик академиясынын колдоосу менен өз бизнесиңизди куруу мүмкүнчүлүктөрү менен таанышасыз.",
"Бирок адегенде сизди Алекс менен тааныштыргым келет. Бир кезде ал да бүгүнкү сиз сыяктуу ушундай эле маекке келген.",
"Көңүл буруңуз: ал эмнеден баштаган, кандай кыйынчылыктарды башынан өткөргөн жана эмненин аркасында жашоосун өзгөртө алган.",
"Алты мүнөттө Алекстин ийгилик баяны менен таанышууга даярсызбы?",
"*Талапкер макул болгондон кийин.*",
"Анда ыңгайлуу отуруңуз. Анда эмесе, көрөлү!"]},
p2:{label:"Ийгилик баянынан кийин",body:[
"Алекстин баяны сизге кандай таасир калтырды?",
"*Кыска жоопту угуңуз.*",
"Эми сизде анын жолу так эмнеден башталганын көрүү мүмкүнчүлүгү бар. Өзүңүздү анын ордуна коюп, бул мүмкүнчүлүктөрдү өз жашооңузга карата баалап көрүңүз.",
"Алекстин бизнес-жолугушуусуна катышууга даярсызбы?"]},
p3:{label:"Презентациядан кийин",body:[
"Көңүл бурганыңыз үчүн рахмат!",
"Айтыңызчы, уккандарыңыздын ичинен сизди эң көп эмне кызыктырды?",
"*Талапкердин жообун угуңуз.*",
"Ал эми жеке өзүңүз үчүн кандай мүмкүнчүлүк көрдүңүз?",
"*Жоопту угуңуз.*",
"Бүгүн бизнес-маегибиздин биринчи баскычын аяктайбыз. Дал азыр чечим кабыл алуунун кереги жок. Баарын ойлонууга убактыңыз болот.",
"Азыр сизге жыйынтыктоочу тесттин шилтемесин жөнөтөм. Жолугушуу аяктагандан кийин суроолорго он мүнөттүн ичинде кунт коюп жооп бериңиз.",
"Эгер 19 же андан көп упай топтосоңуз, эртеңки жолугушуу үчүн сизге эки убакыт вариантын сунуштайбыз. Өзүңүзгө эң ыңгайлуусун тандай аласыз.",
"Эртеңге чейин пайда болгон бардык суроолоруңузду жана күмөндөрүңүздү телефонуңузга жазып туруңуз. Кийинки жолугушууда аларды кеңири талкуулап, сизди баштоо шарттары менен тааныштырабыз жана бул мүмкүнчүлүк сизге туура келер-келбесин чогуу аныктайбыз.",
"Тесттен ийгиликтүү өтүшүңүздү каалайм. Эртеңки жолугушууга чейин!"]},
b4:{label:"Жыйынтыктоочу жолугушууга чейин",body:[
"Саламатсызбы, {C}! Сизди кайра көргөнүмө кубанычтамын!",
"Жыйынтыктоочу тесттен ийгиликтүү өткөнүңүз менен куттуктайм! Бизнес-маегибиздин экинчи, жыйынтыктоочу баскычына кош келиңиз.",
"Айтыңызчы, кечээки жолугушуудан кийин кандай ойлор пайда болду?",
"*Талапкердин жообун угуңуз.*",
"Бүгүн биз сизге салмактуу чечим кабыл алуу үчүн керектүү бардык маалыматты берүүгө аракет кылабыз.",
"Адегенде Алекстин жыйырма мүнөттүк жыйынтыктоочу жолугушуусун көрөсүз. Анын суроолоруна жана күмөндөрүнө көңүл буруңуз. Балким, алардын көбү сиздикине дал келет.",
"Андан кийин он мүнөттө бизнести баштоо шарттары менен таанышасыз. Калган убакытты жеке өзүңүзгө жана суроолоруңузга арнайбыз.",
"Улантууга даярсызбы?"]},
p4:{label:"Жыйынтыктоочу жолугушуудан кийин",body:[
"Айтыңызчы, суроолоруңуздун кайсынысына жооп алдыңыз?",
"*Талапкерди угуңуз.*",
"Эми практикалык бөлүккө өтөлү.",
"Сиз бул бизнес кантип түзүлгөнүн, киреше кайдан калыптанарын жана Ийгилик академиясы кандай колдоо көрсөтөрүн билесиз.",
"Эмнеден баштоого болорун, ал канча турарын жана так сизге кайсы вариант ылайык келерин аныктоо калды.",
"Компанияда баштоонун төрт варианты каралган. Көрүп жатканда алардын артыкчылыктарына көңүл буруп, кайсынысы максаттарыңызга жана каржылык мүмкүнчүлүктөрүңүзгө ылайык келерин ойлонуңуз.",
"Баштоо шарттары менен таанышууга даярсызбы?"]},
p5:{label:"Баштоо шарттарынан кийин",body:[
"Ошентип, {C}, эми сиз продукция, бизнес мүмкүнчүлүктөрү, Ийгилик академиясынын системасы жана баштоо шарттары менен тааныштыңыз.",
"Жыйынтык чыгаруудан мурун айтыңызчы, сизде суроолор же күмөндөр калдыбы?",
"*Талапкерди кунт коюп угуп, суроолоруна жооп бериңиз.*",
"Биз компаниянын продукциясын өзүбүз колдонобуз, бул бизнести өнүктүрөбүз жана чогуу өсө ала турган адамдарга кызыкдарбыз.",
"Айтыңызчы, өзүңүздү бул долбоордо кандай көрөсүз? Сизди жеке колдонуу үчүн продукция кызыктырабы же биз менен бирге өз бизнесиңизди да өнүктүргүңүз келеби?"],
branches:[
{t:"Бизнеске кызыкса",body:[
"Баштоонун төрт вариантынын кайсынысын өзүңүз үчүн карап жатасыз?",
"*Жоопту угуп, тандоонун себебин тактаңыз.*",
"Максаттарыңызды жана бюджетиңизди эске алып, сизге эң ылайыктуу вариантты чогуу аныктайлы.",
"Эгер даяр болсоңуз, дал азыр катталууну сунуштайм. Ар бир баскычта сизге жардам берем, андан кийин Ийгилик академиясындагы алгачкы кадамдарыңыздын планын макулдашабыз.",
"Баштоого даярсызбы?"]},
{t:"Продукция гана кызыктырса",body:[
"Сонун! Көптөгөн өнөктөштөрүбүздүн компания менен таанышуусу дал продукциядан башталган.",
"Сизди кайсы продукция көбүрөөк кызыктырды?",
"*Тандоо жасоого жардам бериңиз.*",
"Келиңиз, бул үчүн бир сааттык өзүнчө жолугушуу белгилейли. Ар бир продукция менен чогуу кеңири таанышабыз жана сиз жеке кеңеш аласыз.",
"Жолугушуунун жүрүшүндө бардык суроолоруңузга жооп берем жана дал сизге ылайыктуу продукцияны чогуу тандайбыз.",
"Кайсы күн жана саат сизге ыңгайлуу болот?",
"*Күнүн жана убактысын макулдашыңыз. Жолугушууда продукция жөнүндөгү 4-модулду ачыңыз (болжол менен бир саат), аны талапкер менен чогуу көрүп, пайда болгон суроолорго жооп бериңиз.*"]},
{t:"Күмөн санаса",body:[
"Сизди түшүнөм. Жаңы иш тууралуу сөз болгондо күмөн саноо таптакыр табигый нерсе.",
"Ачыгын айтыңызчы, бүгүн чечим кабыл алууга так эмне тоскоол болуп жатат? Каржылык мүмкүнчүлүк, убакыттын жетишсиздиги, тажрыйбанын жоктугубу же башка нерсеби?",
"*Себебин аныктап, аны талкуулаңыз.*",
"Эгер бул маселенин чечимин тапсак, биз менен бирге баштоого даяр болосузбу?"]},
{t:"Ойлонгусу келсе",body:[
"Албетте. Айтыңызчы, так эмне жөнүндө дагы ойлонгуңуз келет? Балким, бул маселени азыр эле тактоого жардам бере алармын.",
"*Эгер талапкерге чындап эле убакыт керек болсо, кийинки сүйлөшүүнүн так күнүн жана убактысын макулдашыңыз.*"]},
{t:"Өнөктөш болууну чечсе",body:[
"Кабыл алган чечимиңиз менен куттуктайм! Командабызга кош келиңиз!",
"Алдыда бизди биргелешкен иш күтүп турат. Биз сиздин өнүгүүңүзгө кызыкдарбыз жана керектүү колдоо көрсөтөбүз.",
"Анда эмесе, каттоону баштайлы!"]}]}}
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
  return s.replace(/\{C\}/g,c||u.candPh).replace(/\{I\}/g,i||u.invPh);
}
function mtScEl(tag,cls,text){ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
function mtScParas(lines,l){ return lines.map(s=>mtScNote(s)?mtScEl('p','mt-script-note',s.slice(1,-1)):mtScEl('p',null,mtScFill(s,l))); }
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
