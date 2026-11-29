
// ---- Extra interface languages built from the Russian base text: uk, ka, uz, kk, mn, ky (tools/patches/<code>.json). ----
function installLanguage(code, MAP){
  // a phrase without a translation is shown in English (index 2 in [ru, az, en, tr]), not in Russian
  const has = s => typeof s === 'string' && Object.prototype.hasOwnProperty.call(MAP, s);
  const of = (s, en) => has(s) ? MAP[s] : (en !== undefined ? en : s);
  const deep = (x, en) => typeof x === 'string' ? of(x, typeof en === 'string' ? en : undefined)
    : Array.isArray(x) ? x.map((v, i) => deep(v, Array.isArray(en) ? en[i] : undefined))
    : (x && typeof x === 'object') ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, deep(v, en && typeof en === 'object' ? en[k] : undefined)])) : x;
  if (uiLanguages.includes(code)) return;
  const i = uiLanguages.push(code) - 1;
  for (const k in uiText) if (Array.isArray(uiText[k]) && uiText[k][i] === undefined) uiText[k][i] = of(uiText[k][0], uiText[k][2]);
  T[code] = Object.assign(deep(T.ru, T.en), {marketing: of(PLAN_TX.ru.nav, PLAN_TX.en && PLAN_TX.en.nav)});
  moduleTitles.forEach(r => { if (r[i] === undefined) r[i] = of(r[0], r[2]); });
  preparatory.forEach(p => { if (p.names[i] === undefined) p.names[i] = of(p.names[0], p.names[2]); });
  COMPANY_CONTENT[code] = deep(COMPANY_CONTENT.ru, COMPANY_CONTENT.en);
  for (const k in finalTestTranslations) finalTestTranslations[k][code] = of(k, finalTestTranslations[k].en);
  for (const k in FULL_I18N) if (FULL_I18N[k] && typeof FULL_I18N[k] === 'object' && MAP[k] !== undefined) FULL_I18N[k][code] = MAP[k];
  PLAN_TX[code] = deep(PLAN_TX.ru, PLAN_TX.en);
  CONTACT_TX[code] = deep(CONTACT_TX.ru, CONTACT_TX.en);
  SP_TX[code] = deep(SP_TX.ru, SP_TX.en);
}
installLanguage('uk', __UK_JSON__);
installLanguage('ka', __KA_JSON__);

// Ukrainian plural for "question": 1 запитання, 2–4 запитання, 5+ запитань.
function ukQ(n){n=Math.abs(+n)%100;const d=n%10;return (n>10&&n<20)||d===0||d>4?"запитань":"запитання"}

// Dates by hand for the languages Chrome ships no date data for (it would show "2026 M11 28" or Russian).
const HAND_DATE = {
  ka: ['იან','თებ','მარ','აპრ','მაი','ივნ','ივლ','აგვ','სექ','ოქტ','ნოე','დეკ'],
  uz: ['yan','fev','mar','apr','may','iyn','iyl','avg','sen','okt','noy','dek'],
  kk: ['қаң','ақп','нау','сәу','мам','мау','шіл','там','қыр','қаз','қар','жел'],
  ky: ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'],
  mn: null,                                   // Mongolian: 2026.11.28
};
function handDate(d, withTime, lang){
  const x = new Date(d); if (isNaN(x)) return String(d ?? '');
  const p = n => String(n).padStart(2, '0'), l = lang || state.lang, months = HAND_DATE[l];
  const day = months ? `${p(x.getDate())} ${months[x.getMonth()]} ${x.getFullYear()}` : `${x.getFullYear()}.${p(x.getMonth() + 1)}.${p(x.getDate())}`;
  return day + (withTime ? `, ${p(x.getHours())}:${p(x.getMinutes())}` : '');
}
const kaDate = (d, withTime) => handDate(d, withTime, 'ka');

// One language for the whole site: the switch under the logo sets it for the cabinet and the admin panel alike
// (the same key is read by admin.html; other open tabs follow at once).
(function syncSiteLanguage(){
  const KEY = 'academy-lang';
  const apply = setLanguage;
  setLanguage = function(v){ apply(v); try{ localStorage.setItem(KEY, v); }catch{} };
  window.setLanguage = setLanguage;
  try{ const v = localStorage.getItem(KEY); if (uiLanguages.includes(v) && v !== state.lang) state.lang = v; }catch{}
  window.addEventListener('storage', e => {
    if (e.key === KEY && uiLanguages.includes(e.newValue) && e.newValue !== state.lang) apply(e.newValue);
  });
})();

// the cabinet has no Administrator page any more: a page saved earlier opens the overview
if (state.active === 'admin') state.active = 'dashboard';
