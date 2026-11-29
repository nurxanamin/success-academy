# TTS Uğur Akademiyası — ilkin plan

Mənbə: `TTS_Akademiya_Claude_Code.md`, çıxarılmış orijinal `reference/academy-dd196f0842c9.html`
(SHA-256 yoxlanıb, `~/Downloads/Сайт Академии успеха.html` ilə eynidir).

## Struktur

```
TTS_Akademiya/
  reference/academy-dd196f0842c9.html   # orijinal, toxunulmur
  public/academy.html                   # işlək ön hissə (orijinaldan, minimal dəyişikliklə)
  server/app.py                         # Python 3 stdlib HTTP server + SQLite
  server/db.py                          # sxem, tranzaksiyalar, idempotentlik
  server/auth.py                        # sessiya kukisi, admin/test girişi
  config.example.env                    # PUBLIC_BASE_URL, ADMIN_*, SIGNIN_PATH ...
  data/academy.sqlite3                  # işə salanda yaranır
  tests/                                # API (unittest) + brauzer (Playwright, istəyə bağlı)
  run.sh                                # Mac-də bir əmrlə başlatma
```

Asılılıq yoxdur: Mac-dəki Python 3.9 kifayətdir.

## Mərhələlər

1. **Ön hissə** — orijinal HTML-i `public/academy.html` kimi götür. Yalnız dəyiş:
   `academyOrigin` → konfiqdən / `location.origin`; giriş yolları → lokal `/signin`, `/signout`.
   `file://` ilə açılış (lokal demo) olduğu kimi qalır.
2. **Server** — `/academy`, `/academy.html` statik; `/api/academy/*`:
   `session`, `owner-profile`, `invitations` (registration/access), `sponsor`, `register`,
   `resume-registration`, `activate`, `registrations?view=list|tree`.
3. **Verilənlər bazası** — `members` (id, code, sponsor_id, sahələr, created_at),
   `invitations` (token, purpose, owner, target_member, used_at, request_key),
   `issuer_keys` (member_id, sha256 həş), `submissions` (submission_key → member).
   Dəvətin istifadəsi + qeydiyyat bir tranzaksiyada; `requestKey`/`submissionKey` unikal.
4. **İcazələr** — admin: bütün reyestr + access keçidi; iştirakçı (sessiya və ya Bearer issuerKey):
   yalnız öz dəvəti; qonaq: 401, adi hesab: 403. Xəta kodları: `inviteUsed`, `invalidReferral`,
   `badForm`, `badPhone` (7–15 rəqəm), `alreadyRegistered`, `restricted`, `accessUnavailable`.
5. **Reyestr** — siyahı: ən yeni əvvəl, `before` kursoru; ağac: budaq üzrə ən köhnə əvvəl,
   `after` kursoru, `childCount`, `needsInviteAccess`.
6. **Sınaqlar** — sənədin §8 cədvəli: API sınaqları avtomatik (unittest), UI sınaqları
   (testlər 16/16 və 36/36, kontakt sıralaması, 1/33, rəng sərhədləri, 390/1024/1440 px)
   Playwright ilə, quraşdırılması mümkün olarsa; olmasa əl ilə yoxlama siyahısı.
7. **Təhvil** — başlatma əmri, demo faylın yolu, server hissələri, sınaq nəticələri,
   real giriş provayderi konfiqurasiyası.

## Açıq suallar

- Real giriş: ChatGPT girişi yalnız orijinal hostda işləyir. Lokal üçün admin parolu
  (env-dən) + test sessiyası təklif olunur.
- Port: 8080 (dəyişdirilə bilər).
- Brauzer sınaqları üçün Playwright quraşdırılsın? (~150 MB)
