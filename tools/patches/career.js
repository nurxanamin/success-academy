// ---- «Карьера»: the career ladder of TTS International with a certificate above every rank.
// Everyone sees the ladder and sample certificates (the goal for a new partner); the admin ticks the ranks a member
// reached (admin panel → member) and the member gets the certificate on their name here, with a congratulation once.
// Server: server/career.py. Names, PV and awards are the same as in the rewards plan (section 08).
// [name, PV of the weaker branch (0 = two World Star partners), one-time award $, dark, light, pale]
const CR_RANKS=[
  ['Star',1000,0,'#0f6e6a','#7fd3c9','#e3f6f3'],
  ['Bronze Star',3000,0,'#6e4220','#d29a63','#f6e7d8'],
  ['Silver Star',6000,25,'#4d5862','#c3ccd4','#eef1f4'],
  ['Gold Star',15000,100,'#7d5a10','#e6c463','#fbf2d6'],
  ['Crown Star',35000,200,'#55267f','#b892e2','#f1e8fb'],
  ['Shining Star',75000,500,'#a64a0c','#ffb554','#fff1de'],
  ['Diamond Star',150000,1000,'#17607f','#a6e6f7','#e8f8fd'],
  ['Royal Star',350000,3000,'#1a2c72','#7b96e6','#e6ebfb'],
  ['King Star',750000,10000,'#741022','#e27d8f','#fbe5e9'],
  ['World Star',1500000,20000,'#0c5539','#62d3a3','#e0f7ed'],
  ['Double World Star',0,50000,'#161616','#d9b44a','#f7efd6']
];
const CR_TX={
  ru:{swipe:'Листайте лестницу вбок →',print:'Печать',lib:'Мои сертификаты',libLead:'Ваша библиотека сертификатов: за обучение и за каждый карьерный статус. Наведите курсор, чтобы увеличить, нажмите, чтобы открыть, напечатать или скачать.',eduT:'Обучение',libEmpty:'Здесь будут храниться все ваши сертификаты: за обучение и за каждый карьерный статус.',incNote:'Цифры дохода взяты из практики: это средний ежемесячный доход активных партнёров на международном рынке.',incL:'средний доход в месяц',groups:['Практиканты','Лекторы','Координаторы','Почётные звания'],nav:'Карьера',title:'Карьера',lead:'Карьерная лестница TTS International. Каждая ступень — новый статус, сертификат на ваше имя и признание в команде. Выберите свою ближайшую цель.',
    hint:'Наведите курсор на сертификат или нажмите на него, чтобы увеличить.',noBonus:'Сертификат',condTitle:'Условия карьерных статусов',mine:'Ваш карьерный статус',
    myCerts:'Ваши сертификаты',open:'Открыть',download:'Скачать PNG',sample:'ОБРАЗЕЦ',yourName:'Ваше имя и фамилия',certTitle:'СЕРТИФИКАТ',certSub:'карьерного статуса',
    holder:'ВЛАДЕЛЕЦ СЕРТИФИКАТА',body:'Статус достигнут по условиям плана вознаграждения TTS International: {pv} PV в меньшей ветке.',
    bodyD:'Статус достигнут по условиям плана вознаграждения TTS International: два лично приглашённых партнёра World Star — по одному в каждой ветке.',
    congratsT:'Поздравляем!',congrats:'Вам присвоен карьерный статус {r}. Сертификат на ваше имя — в разделе «Карьера».',got:'Получен',goal:'Ближайшая цель'},
  az:{swipe:'Nərdivanı yana sürüşdürün →',print:'Çap et',lib:'Sertifikatlarım',libLead:'Sertifikat kitabxananız: təhsil və hər karyera statusu üçün. Böyütmək üçün kursoru üzərinə gətirin, açmaq, çap etmək və ya yükləmək üçün toxunun.',eduT:'Təhsil',libEmpty:'Burada bütün sertifikatlarınız saxlanılacaq: təhsil və hər karyera statusu üçün.',incNote:'Gəlir rəqəmləri təcrübədən götürülüb: bu, beynəlxalq bazarda aktiv partnyorların aylıq orta gəliridir.',incL:'aylıq orta gəlir',groups:['Praktikantlar','Lektorlar','Koordinatorlar','Fəxri adlar'],nav:'Karyera',title:'Karyera',lead:'TTS International karyera nərdivanı. Hər pillə — yeni status, adınıza sertifikat və komandada tanınma. Özünüz üçün ən yaxın hədəfi seçin.',
    hint:'Böyütmək üçün kursoru sertifikatın üzərinə gətirin və ya ona toxunun.',noBonus:'Sertifikat',condTitle:'Karyera statuslarının şərtləri',mine:'Karyera statusunuz',
    myCerts:'Sertifikatlarınız',open:'Aç',download:'PNG yüklə',sample:'NÜMUNƏ',yourName:'Adınız və soyadınız',certTitle:'SERTİFİKAT',certSub:'karyera statusu',
    holder:'SERTİFİKATIN SAHİBİ',body:'Status TTS International mükafatlandırma planının şərtləri ilə qazanılıb: kiçik budaqda {pv} PV.',
    bodyD:'Status TTS International mükafatlandırma planının şərtləri ilə qazanılıb: World Star statuslu iki şəxsən dəvət olunmuş partnyor — hər budaqda bir.',
    congratsT:'Təbriklər!',congrats:'Sizə {r} karyera statusu verildi. Adınıza sertifikat «Karyera» bölməsindədir.',got:'Alınıb',goal:'Yaxın hədəf'},
  en:{swipe:'Swipe the ladder sideways →',print:'Print',lib:'My certificates',libLead:'Your certificate library: for the training and for every career rank. Hover to enlarge, click to open, print or download.',eduT:'Training',libEmpty:'All your certificates will be kept here: for the training and for every career rank.',incNote:'The income figures come from practice: they show the average monthly income of active partners on the international market.',incL:'average monthly income',groups:['Trainees','Lecturers','Coordinators','Honorary titles'],nav:'Career',title:'Career',lead:'The TTS International career ladder. Every step brings a new rank, a certificate in your name and recognition in the team. Choose your nearest goal.',
    hint:'Hover over a certificate or tap it to enlarge.',noBonus:'Certificate',condTitle:'Career rank conditions',mine:'Your career rank',
    myCerts:'Your certificates',open:'Open',download:'Download PNG',sample:'SAMPLE',yourName:'Your first and last name',certTitle:'CERTIFICATE',certSub:'of career rank',
    holder:'CERTIFICATE HOLDER',body:'The rank was achieved under the TTS International compensation plan: {pv} PV in the weaker branch.',
    bodyD:'The rank was achieved under the TTS International compensation plan: two personally invited World Star partners, one in each branch.',
    congratsT:'Congratulations!',congrats:'You have been awarded the career rank {r}. Your certificate is in the «Career» section.',got:'Received',goal:'Next goal'},
  tr:{swipe:'Merdiveni yana kaydırın →',print:'Yazdır',lib:'Sertifikalarım',libLead:'Sertifika kütüphaneniz: eğitim ve her kariyer statüsü için. Büyütmek için imleci üzerine getirin; açmak, yazdırmak veya indirmek için tıklayın.',eduT:'Eğitim',libEmpty:'Tüm sertifikalarınız burada saklanacak: eğitim ve her kariyer statüsü için.',incNote:'Gelir rakamları uygulamadan alınmıştır: uluslararası pazardaki aktif ortakların aylık ortalama gelirini gösterir.',incL:'aylık ortalama gelir',groups:['Stajyerler','Eğitmenler','Koordinatörler','Onur unvanları'],nav:'Kariyer',title:'Kariyer',lead:'TTS International kariyer basamakları. Her basamak yeni bir statü, adınıza bir sertifika ve ekipte takdir demektir. Kendinize en yakın hedefi seçin.',
    hint:'Büyütmek için imleci sertifikanın üzerine getirin veya sertifikaya dokunun.',noBonus:'Sertifika',condTitle:'Kariyer statülerinin şartları',mine:'Kariyer statünüz',
    myCerts:'Sertifikalarınız',open:'Aç',download:'PNG indir',sample:'ÖRNEK',yourName:'Adınız ve soyadınız',certTitle:'SERTİFİKA',certSub:'kariyer statüsü',
    holder:'SERTİFİKA SAHİBİ',body:'Statü, TTS International kazanç planı şartlarıyla kazanılmıştır: zayıf kolda {pv} PV.',
    bodyD:'Statü, TTS International kazanç planı şartlarıyla kazanılmıştır: her kolda bir tane olmak üzere, şahsen davet edilmiş iki World Star ortak.',
    congratsT:'Tebrikler!',congrats:'Size {r} kariyer statüsü verildi. Adınıza düzenlenen sertifika «Kariyer» bölümünde.',got:'Alındı',goal:'Yakın hedef'},
  uk:{swipe:'Гортайте драбину вбік →',print:'Друк',lib:'Мої сертифікати',libLead:'Ваша бібліотека сертифікатів: за навчання і за кожен кар’єрний статус. Наведіть курсор, щоб збільшити, натисніть, щоб відкрити, надрукувати або завантажити.',eduT:'Навчання',libEmpty:'Тут зберігатимуться всі ваші сертифікати: за навчання і за кожен кар’єрний статус.',incNote:'Цифри доходу взято з практики: це середній щомісячний дохід активних партнерів на міжнародному ринку.',incL:'середній дохід на місяць',groups:['Практиканти','Лектори','Координатори','Почесні звання'],nav:'Кар’єра',title:'Кар’єра',lead:'Кар’єрні сходи TTS International. Кожна сходинка — новий статус, сертифікат на ваше ім’я та визнання в команді. Оберіть свою найближчу ціль.',
    hint:'Наведіть курсор на сертифікат або натисніть на нього, щоб збільшити.',noBonus:'Сертифікат',condTitle:'Умови кар’єрних статусів',mine:'Ваш кар’єрний статус',
    myCerts:'Ваші сертифікати',open:'Відкрити',download:'Завантажити PNG',sample:'ЗРАЗОК',yourName:'Ваше ім’я та прізвище',certTitle:'СЕРТИФІКАТ',certSub:'кар’єрного статусу',
    holder:'ВЛАСНИК СЕРТИФІКАТА',body:'Статус досягнуто за умовами плану винагороди TTS International: {pv} PV у меншій гілці.',
    bodyD:'Статус досягнуто за умовами плану винагороди TTS International: два особисто запрошені партнери World Star — по одному в кожній гілці.',
    congratsT:'Вітаємо!',congrats:'Вам присвоєно кар’єрний статус {r}. Сертифікат на ваше ім’я — у розділі «Кар’єра».',got:'Отримано',goal:'Найближча ціль'},
  ka:{swipe:'გადაფურცლეთ კიბე გვერდზე →',print:'ბეჭდვა',lib:'ჩემი სერტიფიკატები',libLead:'თქვენი სერტიფიკატების ბიბლიოთეკა: სწავლისთვის და ყოველი კარიერული სტატუსისთვის. გასადიდებლად მიიტანეთ კურსორი, გასახსნელად, დასაბეჭდად ან ჩამოსატვირთად დააჭირეთ.',eduT:'სწავლა',libEmpty:'აქ შეინახება თქვენი ყველა სერტიფიკატი: სწავლისთვის და ყოველი კარიერული სტატუსისთვის.',incNote:'შემოსავლის ციფრები აღებულია პრაქტიკიდან: ეს არის აქტიური პარტნიორების საშუალო თვიური შემოსავალი საერთაშორისო ბაზარზე.',incL:'საშუალო თვიური შემოსავალი',groups:['პრაქტიკანტები','ლექტორები','კოორდინატორები','საპატიო წოდებები'],nav:'კარიერა',title:'კარიერა',lead:'TTS International-ის კარიერული კიბე. ყოველი საფეხური — ახალი სტატუსი, სერტიფიკატი თქვენს სახელზე და აღიარება გუნდში. აირჩიეთ თქვენი უახლოესი მიზანი.',
    hint:'სერტიფიკატის გასადიდებლად მიიტანეთ მასზე კურსორი ან შეეხეთ მას.',noBonus:'სერტიფიკატი',condTitle:'კარიერული სტატუსების პირობები',mine:'თქვენი კარიერული სტატუსი',
    myCerts:'თქვენი სერტიფიკატები',open:'გახსნა',download:'PNG-ის ჩამოტვირთვა',sample:'ნიმუში',yourName:'თქვენი სახელი და გვარი',certTitle:'სერტიფიკატი',certSub:'კარიერული სტატუსის',
    holder:'სერტიფიკატის მფლობელი',body:'სტატუსი მიღწეულია TTS International-ის ანაზღაურების გეგმის პირობებით: {pv} PV მცირე შტოში.',
    bodyD:'სტატუსი მიღწეულია TTS International-ის ანაზღაურების გეგმის პირობებით: ორი პირადად მოწვეული World Star პარტნიორი — თითო თითოეულ შტოში.',
    congratsT:'გილოცავთ!',congrats:'თქვენ მოგენიჭათ კარიერული სტატუსი {r}. სერტიფიკატი თქვენს სახელზე არის განყოფილებაში «კარიერა».',got:'მიღებულია',goal:'უახლოესი მიზანი'},
  uz:{swipe:'Narvonni yonga suring →',print:'Chop etish',lib:'Mening sertifikatlarim',libLead:'Sertifikatlar kutubxonangiz: o‘qish va har bir martaba maqomi uchun. Kattalashtirish uchun kursorni olib boring, ochish, chop etish yoki yuklab olish uchun bosing.',eduT:'O‘qish',libEmpty:'Bu yerda barcha sertifikatlaringiz saqlanadi: o‘qish va har bir martaba maqomi uchun.',incNote:'Daromad raqamlari amaliyotdan olingan: bu xalqaro bozordagi faol hamkorlarning oylik o‘rtacha daromadi.',incL:'oylik o‘rtacha daromad',groups:['Amaliyotchilar','Lektorlar','Koordinatorlar','Faxriy unvonlar'],nav:'Martaba',title:'Martaba',lead:'TTS International martaba zinapoyasi. Har bir pog‘ona — yangi maqom, nomingizga sertifikat va jamoada e’tirof. O‘zingiz uchun eng yaqin maqsadni tanlang.',
    hint:'Kattalashtirish uchun kursorni sertifikat ustiga olib boring yoki unga bosing.',noBonus:'Sertifikat',condTitle:'Martaba maqomlari shartlari',mine:'Martaba maqomingiz',
    myCerts:'Sertifikatlaringiz',open:'Ochish',download:'PNG yuklab olish',sample:'NAMUNA',yourName:'Ismingiz va familiyangiz',certTitle:'SERTIFIKAT',certSub:'martaba maqomi',
    holder:'SERTIFIKAT EGASI',body:'Maqomga TTS International mukofotlash rejasi shartlari bo‘yicha erishildi: kichik shoxda {pv} PV.',
    bodyD:'Maqomga TTS International mukofotlash rejasi shartlari bo‘yicha erishildi: shaxsan taklif qilingan ikki World Star hamkor — har bir shoxda bittadan.',
    congratsT:'Tabriklaymiz!',congrats:'Sizga {r} martaba maqomi berildi. Nomingizga sertifikat «Martaba» bo‘limida.',got:'Olingan',goal:'Yaqin maqsad'},
  kk:{swipe:'Баспалдақты жанына қарай жылжытыңыз →',print:'Басып шығару',lib:'Менің сертификаттарым',libLead:'Сертификаттар кітапханаңыз: оқу үшін және әр мансап мәртебесі үшін. Үлкейту үшін курсорды апарыңыз, ашу, басып шығару немесе жүктеп алу үшін басыңыз.',eduT:'Оқу',libEmpty:'Мұнда барлық сертификаттарыңыз сақталады: оқу үшін және әр мансап мәртебесі үшін.',incNote:'Табыс сандары тәжірибеден алынған: бұл халықаралық нарықтағы белсенді серіктестердің айлық орташа табысы.',incL:'айлық орташа табыс',groups:['Практиканттар','Лекторлар','Үйлестірушілер','Құрметті атақтар'],nav:'Мансап',title:'Мансап',lead:'TTS International мансап сатысы. Әр саты — жаңа мәртебе, атыңызға сертификат және командада мойындалу. Өзіңізге ең жақын мақсатты таңдаңыз.',
    hint:'Үлкейту үшін курсорды сертификаттың үстіне апарыңыз немесе оны басыңыз.',noBonus:'Сертификат',condTitle:'Мансап мәртебелерінің шарттары',mine:'Сіздің мансап мәртебеңіз',
    myCerts:'Сіздің сертификаттарыңыз',open:'Ашу',download:'PNG жүктеу',sample:'ҮЛГІ',yourName:'Атыңыз және тегіңіз',certTitle:'СЕРТИФИКАТ',certSub:'мансап мәртебесі',
    holder:'СЕРТИФИКАТ ИЕСІ',body:'Мәртебеге TTS International сыйақы жоспарының шарттары бойынша қол жеткізілді: кіші тармақта {pv} PV.',
    bodyD:'Мәртебеге TTS International сыйақы жоспарының шарттары бойынша қол жеткізілді: әр тармақта біреуден, жеке шақырылған екі World Star серіктесі.',
    congratsT:'Құттықтаймыз!',congrats:'Сізге {r} мансап мәртебесі берілді. Атыңызға сертификат «Мансап» бөлімінде.',got:'Алынды',goal:'Жақын мақсат'},
  mn:{swipe:'Шатыг хажуу тийш гүйлгэнэ үү →',print:'Хэвлэх',lib:'Миний гэрчилгээнүүд',libLead:'Таны гэрчилгээний сан: сургалт болон карьерийн статус бүрийн төлөө. Томруулахын тулд курсороо аваачиж, нээх, хэвлэх эсвэл татаж авахын тулд дарна уу.',eduT:'Сургалт',libEmpty:'Энд таны бүх гэрчилгээ хадгалагдана: сургалт болон карьерийн статус бүрийн төлөө.',incNote:'Орлогын тоог практикаас авсан: энэ нь олон улсын зах зээл дээрх идэвхтэй түншүүдийн сарын дундаж орлого юм.',incL:'сарын дундаж орлого',groups:['Дадлагажигчид','Лекторууд','Зохицуулагчид','Хүндэт цол'],nav:'Карьер',title:'Карьер',lead:'TTS International-ийн карьерийн шат. Шат бүр — шинэ статус, таны нэр дээрх гэрчилгээ, багийн хүлээн зөвшөөрөл. Өөрийн ойрын зорилгоо сонгоорой.',
    hint:'Томруулахын тулд гэрчилгээн дээр курсороо аваачих эсвэл дарна уу.',noBonus:'Гэрчилгээ',condTitle:'Карьерийн статусын нөхцөл',mine:'Таны карьерийн статус',
    myCerts:'Таны гэрчилгээнүүд',open:'Нээх',download:'PNG татах',sample:'ЖИШЭЭ',yourName:'Таны нэр, овог',certTitle:'ГЭРЧИЛГЭЭ',certSub:'карьерийн статусын',
    holder:'ГЭРЧИЛГЭЭ ЭЗЭМШИГЧ',body:'Статусыг TTS International-ийн урамшууллын төлөвлөгөөний нөхцлөөр авсан: бага салаанд {pv} PV.',
    bodyD:'Статусыг TTS International-ийн урамшууллын төлөвлөгөөний нөхцлөөр авсан: салаа тус бүрт нэг, биечлэн урьсан хоёр World Star түнш.',
    congratsT:'Баяр хүргэе!',congrats:'Танд {r} карьерийн статус олгогдлоо. Таны нэр дээрх гэрчилгээ «Карьер» хэсэгт байна.',got:'Авсан',goal:'Ойрын зорилго'},
  ky:{swipe:'Тепкичти капталга жылдырыңыз →',print:'Басып чыгаруу',lib:'Менин сертификаттарым',libLead:'Сертификаттар китепканаңыз: окуу үчүн жана ар бир карьералык статус үчүн. Чоңойтуу үчүн курсорду алып барыңыз, ачуу, басып чыгаруу же жүктөп алуу үчүн басыңыз.',eduT:'Окуу',libEmpty:'Бул жерде бардык сертификаттарыңыз сакталат: окуу үчүн жана ар бир карьералык статус үчүн.',incNote:'Киреше сандары тажрыйбадан алынган: бул эл аралык рыноктогу активдүү өнөктөштөрдүн айлык орточо кирешеси.',incL:'айлык орточо киреше',groups:['Практиканттар','Лекторлор','Координаторлор','Ардактуу наамдар'],nav:'Карьера',title:'Карьера',lead:'TTS International карьералык тепкичи. Ар бир тепкич — жаңы статус, атыңызга сертификат жана командада таанылуу. Өзүңүз үчүн эң жакын максатты тандаңыз.',
    hint:'Чоңойтуу үчүн курсорду сертификаттын үстүнө алып барыңыз же аны басыңыз.',noBonus:'Сертификат',condTitle:'Карьералык статустардын шарттары',mine:'Сиздин карьералык статусуңуз',
    myCerts:'Сиздин сертификаттарыңыз',open:'Ачуу',download:'PNG жүктөө',sample:'ҮЛГҮ',yourName:'Атыңыз жана фамилияңыз',certTitle:'СЕРТИФИКАТ',certSub:'карьералык статус',
    holder:'СЕРТИФИКАТТЫН ЭЭСИ',body:'Статус TTS International сый акы планынын шарттары боюнча алынды: кичине бутакта {pv} PV.',
    bodyD:'Статус TTS International сый акы планынын шарттары боюнча алынды: ар бир бутакта бирден, жеке чакырылган эки World Star өнөктөш.',
    congratsT:'Куттуктайбыз!',congrats:'Сизге {r} карьералык статусу ыйгарылды. Атыңызга сертификат «Карьера» бөлүмүндө.',got:'Алынды',goal:'Жакын максат'}
};
const crt=k=>(CR_TX[state.lang]||CR_TX.en)[k]??CR_TX.ru[k];
let crData=null, crAt=0, crBusy=false, crSeq=0;
function crNav(){ return `<button class="navbutton ${state.active==='career'?'active':''}" onclick="setPage('career')"><span class="ic">🏆</span>${esc(crt('nav'))}</button>`; }
// groups under the ladder: [first rank, last rank, label index]
const CR_GROUPS=[[0,1,0],[2,3,1],[4,6,2],[7,10,3]];
// average monthly income, $ [from, to] (to 0 = "and more"): per group, the honorary titles per rank
const CR_INCOME=[[0,1,100,500],[2,3,500,1500],[4,6,2000,5000],[7,7,5000,10000],[8,8,10000,30000],[9,9,30000,80000],[10,10,100000,0]];
function crRange(a,b){ return b?(state.lang==='en'?'$'+crNum(a)+' – $'+crNum(b):crNum(a)+' – '+crMoney(b)):crMoney(a)+'+'; }
function crOwned(){ const m={}; for(const a of (crData&&crData.awards)||[]) m[a.rank-1]=a; return m; }
function crName(){
  const f=String((crData&&crData.firstName)||'').trim(), l=String((crData&&crData.lastName)||'').trim();
  return (f||l)?(f+' '+l).trim():'';
}
function crNum(n){ return typeof planNum==='function'?planNum(n):String(n); }
function crMoney(n){ return typeof planMoney==='function'?planMoney(n):'$'+n; }
async function crLoad(force){
  if(!online||crBusy||(typeof authHasCabinet==='function'&&!authHasCabinet())) return;
  if(!force&&Date.now()-crAt<60000) return;
  crBusy=true; crAt=Date.now();
  try{
    const r=await apiRaw('career'), before=JSON.stringify(crData);
    crData=r;
    if(before!==JSON.stringify(crData)&&state.active==='career'&&!document.getElementById('overlay').innerHTML) render();
    crCongrats();
  }catch{}finally{crBusy=false;}
}
// once per new rank: a congratulation with the certificate (only when no other window is open)
function crCongrats(){
  const fresh=((crData&&crData.awards)||[]).filter(a=>!a.seen);
  if(!fresh.length||document.getElementById('overlay').innerHTML) return;
  const a=fresh[fresh.length-1], i=a.rank-1;
  showModal(crt('congratsT'),`<p>🏆 ${esc(crt('congrats').replace('{r}',CR_RANKS[i][0]))}</p><div class="cr-big">${crSvg(i,{name:crName(),number:a.number,issuedAt:a.issuedAt})}</div>`,
    `<button class="btn ghost" onclick="crDownload(${i})">${esc(crt('download'))}</button><button class="btn" onclick="closeModal();setPage('certificate')">${esc(crt('open'))}</button>`);
  apiRaw('career/seen',{}).catch(()=>{});
  for(const x of fresh) x.seen=true;
}
// the certificate: one SVG 600×840 in the colours of the rank (page, window and PNG)
function crSvg(i,o={}){
  const [nm,pv,,a,b,c]=CR_RANKS[i], id='cr'+(++crSeq), sample=!!o.sample, E=lnEsc;
  const star=(cx,cy,R,r)=>{ const p=[]; for(let k=0;k<10;k++){ const rr=k%2?r:R, t=Math.PI*k/5-Math.PI/2; p.push((cx+rr*Math.cos(t)).toFixed(1)+','+(cy+rr*Math.sin(t)).toFixed(1)); } return p.join(' '); };
  const medal=i===10?`<polygon points="${star(276,335,26,11)}" fill="${b}" stroke="#fff" stroke-width="1"/><polygon points="${star(324,335,26,11)}" fill="${b}" stroke="#fff" stroke-width="1"/>`:`<polygon points="${star(300,335,36,15)}" fill="${b}" stroke="#fff" stroke-width="1.2"/>`;
  const pips=CR_RANKS.map((_,k)=>`<polygon points="${star(300+(k-5)*20,412,7,3)}" fill="${k<=i?a:'#d8d8d8'}"/>`).join('');
  const fs=Math.min(48,Math.floor(500/(nm.length*.62)));
  const body=lnWrap(i===10?crt('bodyD'):crt('body').replace('{pv}',crNum(pv)),54);
  const name=sample?crt('yourName'):(o.name||'');
  const corner=(x,y)=>`<rect x="${x-7}" y="${y-7}" width="14" height="14" transform="rotate(45 ${x} ${y})" fill="url(#${id}m)"/>`;
  return `<svg class="cr-svg" viewBox="0 0 600 840" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" role="img" aria-label="${E(crt('certTitle')+' · '+nm)}">
<defs><linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b}"/><stop offset=".5" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
<linearGradient id="${id}t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${a}"/></linearGradient>
<radialGradient id="${id}p" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#fffdf8"/></radialGradient></defs>
<rect width="600" height="840" fill="url(#${id}p)"/>
<rect x="14" y="14" width="572" height="812" rx="10" fill="none" stroke="url(#${id}m)" stroke-width="12"/>
<rect x="32" y="32" width="536" height="776" rx="6" fill="none" stroke="${a}" stroke-opacity=".55" stroke-width="1.4"/>
${corner(32,32)}${corner(568,32)}${corner(32,808)}${corner(568,808)}
${typeof CERT_LOGO==='string'?`<image href="${CERT_LOGO}" xlink:href="${CERT_LOGO}" x="266" y="50" width="68" height="68" preserveAspectRatio="xMidYMid meet"/>`:''}
<text x="300" y="138" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="13" letter-spacing="2" fill="${a}">${E(typeof certBrand==='function'?certBrand():'')}</text>
<text x="300" y="155" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" letter-spacing="3" fill="#777">TTS INTERNATIONAL</text>
<text x="300" y="215" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="44" letter-spacing="5" fill="${a}">${E(crt('certTitle'))}</text>
<text x="300" y="244" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="18" fill="#555">${E(crt('certSub'))}</text>
<circle cx="300" cy="335" r="64" fill="url(#${id}m)"/><circle cx="300" cy="335" r="53" fill="${a}"/><circle cx="300" cy="335" r="47" fill="none" stroke="${b}" stroke-width="1.5"/>${medal}
${pips}
<text x="300" y="482" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="${fs}" fill="url(#${id}t)" stroke="${a}" stroke-width=".6">${E(nm)}</text>
<path d="M170 506h260" stroke="url(#${id}m)" stroke-width="2"/>
<text x="300" y="552" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" letter-spacing="2.5" fill="#888">${E(crt('holder'))}</text>
<text x="300" y="596" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-size="${name.length>26?26:32}" fill="${sample?'#aaa':'#222'}">${E(name)}</text>
<path d="M120 614h360" stroke="${a}" stroke-opacity=".35" stroke-width="1"/>
${body.map((t,k)=>`<text x="300" y="${652+k*21}" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#444">${E(t)}</text>`).join('')}
<text x="140" y="758" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="14" fill="#333">${E(sample?'—':certDate(o.issuedAt))}</text>
<text x="140" y="776" text-anchor="middle" font-family="Arial,sans-serif" font-size="9" letter-spacing="1.5" fill="#888">${E(certT('issuedL'))}</text>
<circle cx="300" cy="760" r="28" fill="url(#${id}m)"/><circle cx="300" cy="760" r="22" fill="${a}"/><polygon points="${star(300,760,13,5.5)}" fill="${b}"/>
<text x="460" y="758" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="14" fill="#333">${E(sample?'—':o.number||'')}</text>
<text x="460" y="776" text-anchor="middle" font-family="Arial,sans-serif" font-size="9" letter-spacing="1.5" fill="#888">${E(certT('numberL'))}</text>
${sample?`<text x="300" y="470" text-anchor="middle" transform="rotate(-32 300 470)" font-family="Arial,sans-serif" font-weight="700" font-size="96" letter-spacing="6" fill="${a}" fill-opacity=".07">${E(crt('sample'))}</text>`:''}
</svg>`;
}
function crCertFor(i){ const own=crOwned()[i]; return own?{name:crName(),number:own.number,issuedAt:own.issuedAt}:{sample:true}; }
function crOpen(i){
  const own=crOwned()[i], [nm,pv,bonus]=CR_RANKS[i], t=typeof planTx==='function'?planTx():{b8Cols:['','PV','']};
  const facts=`<p class="cr-modal-facts"><span>${esc(t.b8Cols[1])}: <b>${i===10?'World Star × 2':crNum(pv)}</b></span><span>${esc(t.b8Cols[2])}: <b>${bonus?crMoney(bonus):'—'}</b></span></p>`;
  showModal(nm,`${facts}<div class="cr-big">${crSvg(i,crCertFor(i))}</div>`,own?`<button class="btn ghost" onclick="crPrint(${i})">🖨 ${esc(crt('print'))}</button><button class="btn" onclick="crDownload(${i})">${esc(crt('download'))}</button>`:'');
}
function crDownload(i){
  const own=crOwned()[i]; if(!own) return;
  const img=new Image();
  img.onload=()=>{
    const cv=document.createElement('canvas'); cv.width=1500; cv.height=2100;
    cv.getContext('2d').drawImage(img,0,0,1500,2100);
    cv.toBlob(bl=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(bl); a.download=`career-${own.number}.png`; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1500); },'image/png');
  };
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(crSvg(i,crCertFor(i)));
}
function crPrint(i){
  const own=crOwned()[i]; if(!own) return;
  const w=window.open('','_blank'); if(!w) return;
  const E='<'+'/';
  w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>'+esc(CR_RANKS[i][0]+' · '+own.number)+E+'title><style>@page{size:A4 portrait;margin:0}html,body{margin:0;height:100%}body{display:flex;align-items:center;justify-content:center}svg{width:200mm;height:auto;max-height:285mm}'+E+'style>'+E+'head><body>'+crSvg(i,crCertFor(i))+E+'body>'+E+'html>');
  w.document.close(); w.focus(); setTimeout(()=>{ w.print(); },400);
}
function renderCareer(){
  crLoad();
  const own=crOwned(), top=Math.max(-1,...Object.keys(own).map(Number)), goal=Math.min(top+1,10);
  const col=(r,i)=>{
    const [nm,pv,bonus,a,b]=r, o=own[i];
    const ox=i<2?'left':i>8?'right':'center', oy=i<4?'bottom':i<7?'center':'top';
    return `<div class="cr-col${o?' own':''}${i===goal&&top<10?' goal':''}" style="--i:${i};--a:${a};--b:${b};--o:${ox} ${oy}">
      ${i===goal&&top<10?`<span class="cr-goal">🎯 ${esc(crt('goal'))}</span>`:''}
      <button type="button" class="cr-cert" onclick="crOpen(${i})" aria-label="${esc(crt('certTitle')+' · '+r[0])}">${crSvg(i,crCertFor(i))}</button>
      <div class="cr-step"><span class="cr-no">${i+1}</span><b>${esc(nm)}</b><small>${i===10?'World Star × 2':crNum(pv)+' PV'}</small><em>${bonus?crMoney(bonus):esc(crt('noBonus'))}</em>${o?`<span class="cr-got" title="${esc(crt('got'))}">✓</span>`:''}</div>
    </div>`;
  };
  return `<h1>${esc(crt('title'))}</h1><p class="lead">${esc(crt('lead'))}</p>
  <section class="card section cr-wrap"><p class="cr-swipe">${esc(crt('swipe'))}</p><div class="cr-scroll"><div class="cr-ladder">${CR_RANKS.map(col).join('')}</div><div class="cr-groups">${CR_GROUPS.map(([f,l,k],n)=>`<div class="cr-group g${n}" style="grid-column:${f+1}/${l+2}"><span>${esc(crt('groups')[k])}</span></div>`).join('')}${CR_INCOME.map(([f,l,a,b])=>`<div class="cr-inc" style="grid-column:${f+1}/${l+2}"><b>${esc(crRange(a,b))}</b><small>${esc(crt('incL'))}</small></div>`).join('')}</div></div><p class="cr-inc-note">ⓘ ${esc(crt('incNote'))}</p><p class="muted small cr-hint">🔍 ${esc(crt('hint'))}</p></section>`;
}

// one screen: the tallest step takes what is left of the window height (desktop only)
function crFit(){
  const lad=document.querySelector('.cr-ladder'); if(state.active!=='career'||!lad) return;
  if(innerWidth<1000){ lad.style.removeProperty('--smax'); const sc=lad.parentElement, g=lad.querySelector('.cr-col.goal')||lad.querySelector('.cr-col.own:last-of-type'); if(sc&&g&&!sc.dataset.pos){ sc.dataset.pos='1'; sc.scrollLeft=Math.max(0,g.offsetLeft-sc.clientWidth/2+g.offsetWidth/2); } return; }
  lad.style.setProperty('--smax','420px');
  const m=document.querySelector('.main'), last=(m&&m.lastElementChild)||lad.closest('.cr-wrap'), over=last.getBoundingClientRect().bottom+scrollY+(m?parseFloat(getComputedStyle(m).paddingBottom)||0:24)+2-innerHeight;
  lad.style.setProperty('--smax',Math.max(150,Math.min(560,420-over-2))+'px');
}
addEventListener('resize',()=>{ clearTimeout(crFit.t); crFit.t=setTimeout(crFit,120); });
// «My certificates»: the library of every certificate the member has — the training one and each career rank
function lnCertNav(){ return `<button class="navbutton ${state.active==='certificate'?'active':''}" onclick="setPage('certificate')"><span class="ic">🎓</span>${esc(crt('lib'))}</button>`; }
const crBaseCert=renderCertificate;
function crOpenEdu(){ if(!web.cert) return; showModal('🎓 '+crt('eduT'),`<div class="ln-cert ln-cert-modal">${lnCertView(web.cert)}</div>${lnCertButtons()}`); }
renderCertificate=function(){
  crLoad(); if(!web.cert&&typeof lnLoad==='function') lnLoad();
  const own=crOwned(), ranks=Object.keys(own).map(Number).sort((x,y)=>x-y);
  const edu=web.cert?`<div class="cr-card cr-card-edu" style="--a:#0f6e6a;--b:#7fd3c9"><button type="button" class="cr-thumb" onclick="crOpenEdu()" aria-label="${esc(crt('eduT'))}"><div class="ln-cert">${lnCertView(web.cert)}</div></button><b>🎓 ${esc(crt('eduT'))}</b><small>${esc(web.cert.number)}<br>${esc(certDate(web.cert.issuedAt))}</small><div class="cr-card-act"><button type="button" class="btn ghost sm" onclick="lnPrint()">🖨 ${esc(crt('print'))}</button><button type="button" class="btn ghost sm" onclick="lnDownload()">PNG</button></div></div>`:'';
  const car=ranks.map(i=>`<div class="cr-card" style="--a:${CR_RANKS[i][3]};--b:${CR_RANKS[i][4]}"><button type="button" class="cr-thumb" onclick="crOpen(${i})" aria-label="${esc(CR_RANKS[i][0])}">${crSvg(i,crCertFor(i))}</button><b>${esc(CR_RANKS[i][0])}</b><small>${esc(own[i].number)}<br>${esc(certDate(own[i].issuedAt))}</small><div class="cr-card-act"><button type="button" class="btn ghost sm" onclick="crPrint(${i})">🖨 ${esc(crt('print'))}</button><button type="button" class="btn ghost sm" onclick="crDownload(${i})">PNG</button></div></div>`).join('');
  const head=`<h1>🎓 ${esc(crt('lib'))}</h1>`;
  if(!edu&&!car) return head+`<div class="empty">${esc(crt('libEmpty'))}</div>`;
  return head+`<p class="lead">${esc(crt('libLead'))}</p>
    ${car?`<section class="card section"><h2>🏆 ${esc(crt('nav'))}${ranks.length?`: <span style="color:${CR_RANKS[ranks[ranks.length-1]][3]}">${esc(CR_RANKS[ranks[ranks.length-1]][0])}</span>`:''}</h2><div class="cr-coll">${car}</div></section>`:''}
    ${edu?`<section class="card section"><h2>🎓 ${esc(crt('eduT'))}</h2><div class="cr-coll cr-coll-edu">${edu}</div></section>`:''}`;
};
