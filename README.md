# TTS International · Uğur Akademiyası

Mənbə «Сайт Академии успеха.html» (`TTS · 0.11`) əsasında qurulub. Orijinal fayl `reference/` qovluğundadır və dəyişdirilmir.

## Mac-də başlatma

```sh
cd ~/Downloads/TTS_Akademiya
cp config.example.env config.env     # ilk dəfə: ACADEMY_ADMIN_PASSWORD dəyərini dəyişin
./run.sh
```

Brauzerdə bu ünvanı açın: <http://localhost:8080/academy> (`/academy.html` ünvanı da işləyir).
Admin girişi: login `owner`, parol `config.env` faylındakı `ACADEMY_ADMIN_PASSWORD` dəyəri.
Parol təyin edilməyibsə, server hər başlananda müvəqqəti parol yaradır və onu terminalda göstərir.

Python 3.9+ kifayətdir. Kənar kitabxana və ya quraşdırma lazım deyil.

Sayt 6 dildədir: RU · AZ · EN · TR · UK · KA (loqonun altındakı düymələr və ya `/academy#lang=ka`). Ukrayna və gürcü dilləri rus mətnindən tərcümə xəritələri ilə qurulur: `tools/patches/uk.json`, `tools/patches/ka.json` (rus mətn → tərcümə) və `tools/patches/extra_langs.js`. Mətn dəyişəndə tərcüməni hər iki fayla əlavə edib `python3 -I tools/build_frontend.py` işlədin. Gürcü tarixləri əl ilə formatlanır, çünki Chrome-da gürcü tarix formatı yoxdur. «Məhsullar» bölməsindəki TTS kataloqunun ukrayna və gürcü versiyaları yoxdur: server onları kataloqun rus səhifəsindən `server/catalog_i18n/uk.json` və `ka.json` tərcümə xəritələri ilə qurur (`/catalog/tr/uk`, `/catalog/tr/ka`). TTS kataloqa yeni məhsul əlavə etsə, onun mətni tərcümə xəritəsinə əlavə olunana qədər rusca qalacaq.

## Admin paneli

Ünvan: <http://localhost:8080/admin>. Panel yalnız admin girişi ilə açılır, girişsiz açanda giriş səhifəsinə yönləndirir.

| Bölmə | Nə edir |
|---|---|
| İcmal | Sayğaclar, son 30 günün qeydiyyat qrafiki, ən çox dəvət edənlər, son qoşulanlar |
| İstifadəçilər | Ad soyad, telefon, e-poçt, sosial şəbəkələr, dəvət edən, səviyyə, komanda. Axtarış, filtr, sıralama, CSV (Excel) ixracı |
| Dəvət ağacı | Birinci şəxsdən başlayan vizual ağac. Siçanı düyünün üzərinə gətirəndə məlumat və dəvət edən görünür. Klikləyəndə ətraflı kart açılır. Yaxınlaşdırma, sürüşdürmə, axtarış, budağı yığıb-açma var |
| Ətraflı kart | Dəvət zənciri, birbaşa dəvət etdikləri, dəvət keçidləri, admin qeydi, məlumatları redaktə etmə, bloklama, cihaz keçidi, əməliyyat jurnalı |
| Dəvət keçidləri | Kim keçid yaradıb, kim həmin keçidlə qoşulub. Açıq keçidi kopyalamaq və ləğv etmək olur |
| Dərslər və materiallar | Hər dərsə örtük (cover), video və ya keçid, PDF, təqdimat, sənəd və şəkil materialları. Örtük kabinetdə dərs kartında və video başlamazdan əvvəl görünür. Saytda bütün iştirakçılar görür |
| Dil | Panelin solunda RU · AZ · EN · TR · UK · KA seçimi. Seçim brauzerdə yadda qalır, `/admin?lang=ru` ilə də açmaq olar |

Bloklanmış iştirakçı yeni dəvət yarada bilmir, açıq keçidləri işləmir. Ağacdakı yeri və komandası saxlanılır.
Örtükləri qovluqdan birdəfəyə bağlamaq: `python3 -I tools/import_covers.py ~/Downloads/"видео обложки"`. Fayl adındakı ilk rəqəm dərs nömrəsidir, «Вводные обучения» qovluğundakı 01–04 mərhələ 2–5-ə, qalanları 01–27 modullara bağlanır. Sonra admin panelindən istənilən örtüyü dəyişmək olar.

**Virtual sponsor.** İştirakçı kabinetdə «Виртуальный спонсор» bölməsində sual yazır, cavab Akademiyanın mühazirələrindən (bilik bazası) seçilir və mənbə göstərilir. Hər şey serverdə, xarici xidmətsiz işləyir. Mühazirələr admin panelində «Virtual sponsor» bölməsindən (DOCX, PPTX, TXT, MD, JSONL) yüklənir və ya birdəfəyə: `python3 -I tools/import_kb.py <qovluq>`. Eyni adlı fayl yenidən yüklənəndə əvəz olunur. Hazır fraqmentlər JSONL faylı ilə də yüklənir (4 dil, sual dilinə görə axtarış). Admin panelində suallar axın kimi real vaxtda görünür; bazada cavabı olmayanlar qırmızıdır və iştirakçıya «Mütəxəssislərimiz tezliklə cavab verəcək» deyilir. Admin cavabı paneldən yazır, iştirakçı onu kabinetindəki çatda görür. Menyuda cavabsız sualların sayı göstərilir. Bilik bazası 6 dildədir (RU, AZ, EN, TR, UK, KA); cavab sualın dilində verilir. Cavab bazadakı konkret abzasdan götürülür: “neçə / сколько / how many” sualına cavabda rəqəm olmalıdır, sualda məhsul adı varsa cavab həmin məhsul haqqında olmalıdır; uyğun abzas yoxdursa sual adminə gedir. Saytda cavabın mənbəyi (mühazirə adı) göstərilmir, onu yalnız admin görür. Yeni mühazirələr yükləndikdən sonra keyfiyyəti yoxlamaq üçün: `python3 -I tools/check_sponsor.py`.

Yüklənən fayllar `data/media/` qovluğunda saxlanılır. Fayl ünvanları təsadüfi adlıdır, materiallar saytda giriş tələb etmədən açılır.

## Lokal demo

`public/academy.html` faylını birbaşa açmaq olar (`file://`), server tələb olunmur.
Testlər, nəticələr, 100 əlaqə, təqvim, dərs irəliləyişi və video ünvanları brauzerin `localStorage`-ında saxlanılır.

## Serverə qoşulan hissələr

| Hissə | Harada |
|---|---|
| `/academy`, `/academy.html` | `server/app.py`: səhifəni `window.ACADEMY_CONFIG` əlavə edərək verir |
| `/api/academy/*`: `session`, `owner-profile`, `invitations`, `sponsor`, `register`, `resume-registration`, `activate`, `registrations?view=list\|tree` | `server/store.py` |
| Verilənlər bazası | SQLite, `data/academy.sqlite3`. Dəvətin istifadəsi və qeydiyyat eyni `BEGIN IMMEDIATE` tranzaksiyasında yerinə yetirilir |
| Giriş | `/signin`, `/signout`: sessiya kukisi (HttpOnly, SameSite=Lax; https olanda Secure) |

Orijinaldan fərqlər `tools/build_frontend.py` faylında 8 yamaq kimi saxlanılır: ictimai ünvan, giriş yolları və giriş düyməsinin mətni («ChatGPT ilə daxil ol» → «Daxil ol»).
Ön hissəni yenidən yaratmaq üçün: `python3 -I tools/build_frontend.py`.

Qaydalar:
- Dəvət bir dəfə istifadə olunur.
- Eyni `requestKey` və ya `submissionKey` ilə təkrar sorğu ikinci əməliyyat yaratmır, eyni nəticəni qaytarır.
- Cihaz açarının (`issuerKey`) serverdə yalnız SHA-256 həşi saxlanılır.
- Telefon və WhatsApp nömrəsi 7–15 rəqəm olmalıdır.
- Eyni telefonla ikinci qeydiyyat `alreadyRegistered` xətası qaytarır.
- `needsInviteAccess` hesaba bağlı olmayan, yəni cihaz açarı ilə işləyən iştirakçılarda göstərilir.

## Sınaqlar

```sh
python3 -I -m unittest discover -s tests -v
```

- `tests/test_api.py`: 15 API sınağı.
- `tests/test_admin.py`: 10 admin paneli API sınağı.
- `tests/test_ui.py`: 6 sınaq headless Google Chrome-da işləyir, daxilində 113 brauzer yoxlaması var. Hər sınaq müvəqqəti profil və `--use-mock-keychain` ilə açılır. Chrome yoxdursa, bu sınaqlar avtomatik keçirilir (skip).
- Ekran görüntüləri: `tests/screenshots/`.

Son nəticə: **31/31 OK**.

## Real giriş provayderi

Hazırda giriş login və parol ilə öz serverimizdə yoxlanır. Bu hesablar `config.env` faylında saxlanılır: `ACADEMY_ADMIN_LOGIN` və `ACADEMY_ADMIN_PASSWORD`, adi hesablar üçün isə `ACADEMY_USERS`.
Xarici provayder (OAuth/OIDC) qoşmaq üçün:
1. `server/app.py` → `signin_post` metodunu provayderin geri dönüş (callback) ünvanı ilə əvəz edin.
2. Provayderin təsdiqlədiyi istifadəçi ID-sini `store.create_session(account, admin)` funksiyasına ötürün. Admin yalnız sahibin ID-si olmalıdır.
3. Lazım olacaq konfiqurasiya: client ID, client secret, redirect URI (`https://<domen>/signin/callback`), sahibin provayderdəki ID-si, `ACADEMY_PUBLIC_URL=https://<domen>`.

`ACADEMY_TEST_MODE=1` yalnız avtomatik sınaqlar üçündür. Bu rejimdə test sessiyası və `/__test/*` yolları açılır. Real yerləşdirmədə bu dəyər `0` olmalıdır, standart dəyər də elədir.
