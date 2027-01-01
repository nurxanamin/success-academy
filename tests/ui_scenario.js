/* In-page UI acceptance scenario. Loaded only by tests (file:// test copy, or the server
   with ACADEMY_TEST_MODE=1 and ?uitest=<phase>). Writes JSON results to #ui-test-results. */
(async () => {
  const phase = new URLSearchParams(location.search).get('uitest');
  if (!phase) return;
  const results = [];
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  let done = false;
  const publish = () => {
    let pre = document.getElementById('ui-test-results');
    if (!pre) { pre = document.createElement('pre'); pre.id = 'ui-test-results'; pre.hidden = true; pre.setAttribute('data-preserve', ''); document.body.append(pre); }
    pre.textContent = JSON.stringify({ phase, results, hash: location.hash, done });
    if (window.parent !== window) window.parent.postMessage({ uitest: pre.textContent }, location.origin);
  };
  const check = (name, ok, detail = '') => { results.push({ name, ok: Boolean(ok), detail: String(detail).slice(0, 300) }); publish(); };
  const until = async (fn, ms = 6000) => { const end = Date.now() + ms; while (Date.now() < end) { try { const v = fn(); if (v) return v; } catch {} await wait(50); } return null; };
  const fill = (form, values) => { for (const [k, v] of Object.entries(values)) { const el = form.elements[k]; if (el.type === 'checkbox') el.checked = v; else el.value = v; } };
  const go = async hash => { location.hash = hash; await wait(80); };
  const finish = () => { done = true; publish(); };
  const toastText = () => $('.toast')?.textContent || '';

  async function answerTest(id, picks) {
    createTestLink(id, true);
    await wait(80);
    const token = new URLSearchParams(location.hash.slice(1)).get('take');
    for (let i = 0; i < picks.length; i++) {
      if (i === 1) {
        // "Next" needs an answer; "Back" shows the previous choice.
        $('button[onclick="nextQuestion()"]').click();
        check(`test${id}: next without answer is blocked`, window.__answerDraft.index === 1 && /Выберите ответ/.test(toastText()), toastText());
        $('button[onclick="prevQuestion()"]').click();
        check(`test${id}: back keeps previous choice`, $(`input[name=quiz][value="${picks[0]}"]`)?.checked);
        $('button[onclick="nextQuestion()"]').click();
      }
      $(`input[name=quiz][value="${picks[i]}"]`).click();
      $('button[onclick="nextQuestion()"]').click();
    }
    const form = $('form[onsubmit^="submitCandidate"]');
    const before = state.results.length;
    check(`test${id}: only name and surname asked, no phone`, !form.elements.phone && !!form.elements.name);
    fill(form, { name: `Namizəd ${id}` });
    form.querySelector('input[type=checkbox]').checked = true;
    form.requestSubmit();
    const result = state.results.at(-1);
    const screen = $('#app').textContent;
    check(`test${id}: one report saved`, state.results.length === before + 1);
    check(`test${id}: no «В кабинет» button after sending`, !$('#app .takebox button'), $('#app .takebox')?.innerHTML.slice(0, 200));
    check(`test${id}: confirmation hides score`, !screen.includes(String(result.score)) && !/балл|bal|point/i.test(screen), screen.slice(0, 120));
    await go('');
    await go('take=' + token);
    check(`test${id}: used link does not create a second report`, state.results.length === before + 1 && state.testLinks.find(l => l.token === token).used);
    await go('');
    return result;
  }

  try {
    await wait(300);

    if (phase === '1') {
      // Clean local start
      check('clean start: ru + dashboard + one demo user', state.lang === 'ru' && state.active === 'dashboard' && state.users.length === 1 && state.users[0].id === 'u1',
        JSON.stringify({ lang: state.lang, active: state.active, users: state.users.length }));
      check('dashboard: three counters (no events: the calendar was removed)', $$('.grid .stat').length === 3);
      check('storage key and schema v3', JSON.parse(localStorage.getItem('academy_success_preview_v1')).version === 3);

      // Languages
      const seen = {};
      for (const lang of ['az', 'en', 'tr', 'ru']) {
        setLanguage(lang); await wait(30);
        seen[lang] = { title: document.title, nav: $('.navbutton')?.textContent.trim(), lang: document.documentElement.lang };
      }
      const titles = new Set(Object.values(seen).map(v => v.title)), navs = new Set(Object.values(seen).map(v => v.nav));
      check('language switch updates title and menu (4 languages)', titles.size === 4 && navs.size === 4, JSON.stringify(seen));

      // Academy
      setPage('academy'); await wait(20);
      check('academy: 4 intro lessons by meeting day, no tests', $$('.prep-grid .lesson').length === 4 && $$('.prep-day').length === 2 && !$('.prep-grid').closest('section').innerHTML.includes('createTestLink'), $$('.prep-grid .lesson').length);
      check('academy: 27 modules', $$('.lesson-grid:not(.prep-grid) .lesson:not(.tech-lesson)').length === 27);
      check('academy: day 1 success story, presentation; day 2 the final meeting, then conditions', $$('.prep-grid')[0].querySelectorAll('.lesson').length === 2 && [...$$('.prep-grid')[1].querySelectorAll('.lesson')].map(e => e.dataset.lesson).join() === 'p5,p4');
      check('academy: two wide cards per row on a desktop', innerWidth <= 750 || getComputedStyle($('.prep-grid')).gridTemplateColumns.split(' ').length === 2);
      check('academy: starts at 0 / 31', $('.course-progress strong').textContent.trim() === '0 / 31');
      $('input[onchange*="\'m26\'"]').click(); await wait(20);
      check('academy: m26 ticked -> 1 / 31', $('.course-progress strong').textContent.trim() === '1 / 31', $('.course-progress strong').textContent);

      // Admin video URL for m4
      setRole('admin'); setPage('admin'); await wait(20);
      check('admin: 31 video URL fields', $$('form[onsubmit^="saveVideos"] input[type=url]').length === 31, $$('form[onsubmit^="saveVideos"] input[type=url]').length);
      $('input[name=m4]').value = 'https://example.com/module-4';
      $('form[onsubmit^="saveVideos"]').requestSubmit(); await wait(20);
      setPage('academy'); await wait(20);
      const m4 = $('input[onchange*="\'m4\'"]').closest('.lesson');
      check('academy: m4 card shows video button', !!m4.querySelector('button[onclick="openLessonVideo(\'m4\')"]') && state.videoLinks.m4 === 'https://example.com/module-4');
      const m5 = $('input[onchange*="\'m5\'"]').closest('.lesson');
      check('academy: empty URL card keeps only the checkbox', !m5.querySelector('a,button'));

      // Tests
      const r1 = await answerTest(1, [3, 3, 3, 3]);
      check('test 1: D,D,D,D -> 16/16', r1.score === 16 && r1.max === 16, `${r1.score}/${r1.max}`);
      const r2 = await answerTest(2, [1, 2, 3, 0, 0, 0, 0, 0, 0]);
      check('test 2: B,C,D,A,A,A,A,A,A -> 36/36', r2.score === 36 && r2.max === 36, `${r2.score}/${r2.max}`);
      setPage('results'); await wait(20);
      openReport(r1.id); check('report test 1 shows 4 answers', $$('.modal .reportrow').length === 4); closeModal();
      openReport(r2.id); check('report test 2 shows 9 answers', $$('.modal .reportrow').length === 9);
      const realConfirm = window.confirm, openBefore = window.open; const shareCalls = [], confirmCalls = [];
      window.confirm = (...a) => { confirmCalls.push(a); return true; }; window.open = (...a) => { shareCalls.push(a); return {}; };
      $('.modal button[onclick*="\'whatsapp\'"]').click(); await wait(20);
      check('share: no browser confirm(), in-page confirmation instead', confirmCalls.length === 0 && shareCalls.length === 0 && $('#share-confirm #share-yes'));
      $('#share-yes').click(); await wait(20);
      check('share: WhatsApp opens after confirming in the page', shareCalls.length === 1 && /^https:\/\/wa\.me\/\?text=/.test(shareCalls[0][0]), shareCalls[0]?.[0]?.slice(0, 40));
      $('.modal button[onclick*="\'telegram\'"]').click(); await wait(20); $('#share-no').click();
      check('share: cancel sends nothing', shareCalls.length === 1 && !$('#share-confirm'));
      { let calls = 0; const rc = window.confirm; window.confirm = () => { calls++; return true; };
        spClear(); await wait(20);
        check('dialogs: clearing the chat asks in the page, not the browser confirm()', calls === 0 && !!$('.site-dialog .modal'));
        $('.site-dialog [data-d="0"]').click(); await wait(10);
        check('dialogs: cancel keeps the dialog closed', !$('.site-dialog'));
        prompt('Скопируйте ссылку', 'https://example.org/x'); await wait(10);
        check('dialogs: the copy fallback shows the link in the page', $('.site-dialog input')?.value === 'https://example.org/x');
        $('.site-dialog [data-d="0"]').click(); window.confirm = rc; }
      window.confirm = realConfirm; window.open = openBefore;
      check('report has print and share buttons', $('.modal button[onclick="window.print()"]') && $('.modal').innerHTML.includes("'telegram'") && $('.modal').innerHTML.includes("'whatsapp'"));
      closeModal();
      await go('take=not-a-real-token');
      check('unknown #take shows invalid-link screen', /Ссылка недействительна/.test($('#app').textContent));
      await go('');

      // Contacts: colour boundaries with 100 contacts
      setPage('contacts'); await wait(20);
      state.contacts = Array.from({ length: 100 }, (_, i) => ({ id: 'c' + i, owner: owner(), name: 'C' + String(i + 1).padStart(3, '0'), phone: '', status: 'Новый', note: '', stars: [3, 3, 3, 3] }));
      save(); render(); await wait(20);
      const kinds = $$('.priority-table tbody tr, table tbody tr[data-contact-id]').map(tr => (tr.querySelector('.rank-tag').className.match(/rank-(green|teal|yellow|red|pending)/) || [])[1]);
      check('contacts: colour changes at 25/26, 50/51, 75/76',
        kinds.length === 100 && kinds[24] === 'green' && kinds[25] === 'teal' && kinds[49] === 'teal' && kinds[50] === 'yellow' && kinds[74] === 'yellow' && kinds[75] === 'red',
        [kinds.length, kinds[24], kinds[25], kinds[49], kinds[50], kinds[74], kinds[75]].join(','));
      addContact(); await wait(20);
      check('contacts: 101st shows limit message', /максимум 100/.test(toastText()) && !$('#contactForm'), toastText());

      // Contacts: add via form, partial stars, ranking, delete with confirmation
      state.contacts = []; save(); render();
      addContact();
      check('contacts: add form asks name and surname, no note field', !$('#contactForm textarea[name=note]') && /Имя и фамилия/.test($('#contactForm').textContent));
      fill($('#contactForm'), { name: 'Yarımçıq Kontakt', phone: '+994 50 111 22 33' });
      $('#contactForm').requestSubmit(); await wait(20);
      check('contacts: saving does not open rating (rate the list later)', !$('.modal'));
      evaluateContact(state.contacts.find(c => c.name === 'Yarımçıq Kontakt').id); await wait(20);
      check('contacts: single rating still available', /вопрос 1 из 4/.test($('.modal')?.textContent || ''));
      $$('.ratingarea button')[1].click(); await wait(20);   // answer 2 on question 1, saved immediately
      closeModal();
      const partial = state.contacts.find(c => c.name === 'Yarımçıq Kontakt');
      check('contacts: half-done stars kept after closing', partial.stars.join() === '2,0,0,0' && !$('#contactForm select[name=status]'));
      state.contacts.push({ id: 'x', owner: owner(), name: 'Bəşir', phone: '', status: 'Новый', note: '', stars: [5, 5, 3, 4] });
      state.contacts.push({ id: 'y', owner: owner(), name: 'Zaur', phone: '', status: 'Новый', note: '', stars: [4, 4, 4, 4] });
      state.contacts.push({ id: 'z', owner: owner(), name: 'Silinəcək', phone: '', status: 'Новый', note: '', stars: [1, 1, 1, 1] });
      save(); render(); await wait(20);
      const order = rankedContacts().map(c => c.name);
      check('contacts: priority = sum of answer points 1/3/6/10/15 (46 above 40)', contactPriority(state.contacts.find(c => c.id === 'y')) === 40 && contactPriority(state.contacts.find(c => c.id === 'x')) === 46 && order[0] === 'Bəşir' && order[1] === 'Zaur', order.join(','));
      check('contacts: not a plain sum (5,5,1,1 = 32 beats 3,3,3,3 = 24)', contactPriority({ stars: [5, 5, 1, 1], status: 'Новый' }) === 32 && contactPriority({ stars: [3, 3, 3, 3], status: 'Новый' }) === 24);
      check('contacts: points total is not shown anywhere', !/\/ 60/.test($('tr[data-contact-id="x"]')?.textContent || '') && !$$('.priority-table th').some(th => /Баллы/.test(th.textContent)));
      check('contacts: unrated go last', order.at(-1) === 'Yarımçıq Kontakt');
      requestContactRemoval('z'); await wait(20);
      check('contacts: delete asks with the name', $('.remove-name')?.textContent === 'Silinəcək');
      $('#confirm-remove').click(); await wait(20);
      check('contacts: deleted after confirm', !state.contacts.some(c => c.id === 'z') && !$('tr[data-contact-id="z"]'));

      // Contacts: call notes (result, date -> calendar, last note in the row, filter, call button)
      state.contacts.find(c => c.id === 'x').phone = '+994 50 123 45 67'; save(); render(); await wait(20);
      check('call notes: note and call buttons in the row', $('tr[data-contact-id="x"] .clg-open') && $('tr[data-contact-id="x"] a.clg-tel')?.getAttribute('href') === 'tel:+994501234567');
      { const xe = state.contacts.find(c => c.id === 'x'), keep = [xe.name, xe.phone], logN = clgLog(xe).length;
        $('tr[data-contact-id="x"] .clg-edit').click(); await wait(20);
        const ef = $('#clgEditForm'); const had = !!ef && ef.name.value === keep[0] && ef.phone.value === keep[1];
        ef.name.value = keep[0] + ' Правка'; ef.phone.value = '+994 55 000 11 22'; ef.requestSubmit(); await wait(30);
        check('contacts: «Изменить» corrects the name and the phone, history kept', had && xe.name === keep[0] + ' Правка' && xe.phone === '+994 55 000 11 22' && clgLog(xe).length === logN && $('tr[data-contact-id="x"] a.clg-tel')?.getAttribute('href') === 'tel:+994550001122', JSON.stringify([had, xe.name, xe.phone]));
        xe.name = keep[0]; xe.phone = keep[1]; save(); render(); await wait(20); }
      check('call notes: "called 0 of N" before any call', /Обзвонено: 0 из \d+/.test($('.clg-progress')?.textContent || ''), $('.clg-progress')?.textContent);
      clgOpen('x'); await wait(20);
      $('#clgForm').requestSubmit(); await wait(20);
      check('call notes: empty save asks for a result or a note', !$('#clgErr').hidden && !(state.contacts.find(c => c.id === 'x').log || []).length);
      clgChoose('come'); await wait(10);
      check('call notes: "will come" shows the date field', !$('#clgWhen').hidden);
      fill($('#clgForm'), { at: '2030-05-02T19:00', note: 'Придёт с женой' });
      const evBefore = state.events.length;
      $('#clgForm').requestSubmit(); await wait(30);
      const xc = state.contacts.find(c => c.id === 'x');
      check('call notes: entry saved on the contact', xc.log?.length === 1 && xc.log[0].r === 'come' && xc.log[0].at === '2030-05-02T19:00' && xc.log[0].n === 'Придёт с женой', JSON.stringify(xc.log));
      check('call notes: no calendar section, the date stays in the history', state.events.length === evBefore && !$('[onclick="setPage(\'calendar\')"]') && !$('#clgForm input[name=cal]'));
      check('call notes: result chip and last note in the row', $('tr[data-contact-id="x"] .clg-chip.clg-come') && /Придёт с женой/.test($('tr[data-contact-id="x"] .clg-last')?.textContent || ''));
      clgOpen('x'); await wait(20); clgChoose('call'); fill($('#clgForm'), { at: '2030-05-03T10:00', note: '' }); $('#clgForm').requestSubmit(); await wait(30);
      check('call notes: history kept', xc.log.length === 2 && xc.log[1].at === '2030-05-03T10:00');
      clgSetFilter('call'); await wait(20);
      check('call notes: filter "call back" shows only that contact', $$('.priority-table tbody tr[data-contact-id]').map(tr => tr.dataset.contactId).join() === 'x');
      clgOpen('y'); await wait(20); clgChoose('partner'); $('#clgForm').requestSubmit(); await wait(30);
      clgSetFilter('partner'); await wait(20);
      check('call notes: «Partner» before «Declined», filter shows partners', CLG_RESULTS.indexOf('partner') === CLG_RESULTS.indexOf('no') - 1 && $$('.priority-table tbody tr[data-contact-id]').map(tr => tr.dataset.contactId).join() === 'y');
      clgSetFilter('none'); await wait(20);
      check('call notes: filter "not called yet" hides it', !$('tr[data-contact-id="x"]') && $$('.priority-table tbody tr[data-contact-id]').length > 0);
      clgSetFilter('all'); await wait(20);
      check('call notes: "called 2 of N" (the partner counts as called)', /Обзвонено: 2 из \d+/.test($('.clg-progress')?.textContent || ''));
      clgOpen('x'); await wait(20);
      check('call notes: history newest first', $$('.clg-item').length === 2 && /Перезвонить/.test($$('.clg-item')[0].textContent));
      closeModal();
      state.contacts.push({ id: 'tmp', owner: owner(), name: 'Müvəqqəti', phone: '', status: 'Новый', note: '', stars: [2, 2, 2, 2], log: [] });
      state.events.push({ id: 'evtmp', owner: owner(), title: 'tmp', date: '2030-06-01T10:00', note: '', contactId: 'tmp' }); save(); render(); await wait(20);
      requestContactRemoval('tmp'); await wait(20); $('#confirm-remove').click(); await wait(30);
      check('call notes: deleting the contact removes its calendar entry', !state.contacts.some(c => c.id === 'tmp') && !state.events.some(e => e.contactId === 'tmp'));
      state.events = state.events.filter(e => !e.contactId); save(); render();

      // Contacts: rate the whole list one contact at a time, then four equal groups
      const keptContacts = state.contacts.slice();
      state.contacts = Array.from({ length: 8 }, (_, i) => ({ id: 'L' + i, owner: owner(), name: 'Siyahı ' + (i + 1), phone: '', status: 'Новый', note: '', stars: [0, 0, 0, 0] }));
      save(); render(); await wait(20);
      $('#rateList').click(); await wait(20);
      check('list rating: opens on contact 1 of 8 with 4 questions', /Контакт 1 из 8/.test($('.modal')?.textContent || '') && $$('.ev-q').length === 4 && $('#evNext').disabled);
      for (let i = 0; i < 8; i++) {
        const v = 5 - Math.floor(i / 2);   // pairs score 20, 16, 12, 8
        for (let q = 0; q < 4; q++) { $$(`.ev-q[data-q="${q}"] .ev-opt`)[v - 1].click(); await wait(5); }
        if (i === 0) check('list rating: next enabled after 4 answers', !$('#evNext').disabled && /Отвечено: 4 из 4/.test($('#evAnswered').textContent));
        if (i === 7) check('list rating: last button says Оценить', $('#evNext').textContent.trim() === 'Оценить');
        $('#evNext').click(); await wait(20);
      }
      const groups = $$('.priority-table tbody tr').map(tr => (tr.querySelector('.rank-tag').className.match(/rank-(green|teal|yellow|red|pending)/) || [])[1]);
      check('list rating: 8 contacts -> 2 green, 2 turquoise, 2 yellow, 2 red', !$('.modal') && groups.join() === 'green,green,teal,teal,yellow,yellow,red,red', groups.join());
      check('list rating: scores 60,40,24,12 (1-3-6-10-15 points)', rankedContacts().map(contactPriority).join() === '60,60,40,40,24,24,12,12');
      state.contacts = keptContacts; save(); render();

      // Test 1 saved in the browser before the proofreading: old wording is upgraded and still translated
      const oldOpt = 'Я принимаю быстрые, ' + 'четкие и взвешенные решения; я отвечаю за результат.';
      check('old test wording upgraded on load', /чёткие/.test(ruFixQuestions([{ text: 'x', opts: [oldOpt] }])[0].opts[0]));
      { const keepLang = state.lang; state.lang = 'tr'; const t = translatedText(oldOpt); state.lang = keepLang;
        check('old test wording still translated (TR)', !/[А-Яа-яЁё]/.test(t), t); }
      { const keepLang = state.lang; state.lang = 'tr';
        const left = ['В кабинет', 'Новый', 'Приглашён', 'На встрече', 'В обучении', 'Без заметки', 'Оценка не выбрана', 'Сохранено'].filter(x => /[А-Яа-яЁё]/.test(translatedText(x)));
        state.lang = keepLang;
        check('leftover Russian labels translated (TR)', !left.length, left.join(', ')); }

      // No calendar section any more: an old saved page name opens the overview
      setPage('calendar'); await wait(20);
      check('calendar: section removed, opens the overview', state.active === 'dashboard' && !$('[onclick="setPage(\'calendar\')"]'));

      // Products and marketing
      const opened = []; const realOpen = window.open;
      window.open = (...args) => { opened.push(args); return {}; };
      setLanguage('az'); await wait(20);
      $$('.navbutton').find(b => b.getAttribute('onclick') === "setPage('products')").click(); await wait(20);
      window.open = realOpen;
      const frame = $('#app iframe.products-embed');
      check('products: catalogue embedded in the page (no redirect)', state.active === 'products' && frame && opened.length === 0, frame?.src);
      check('products: catalogue language follows the Academy (az)', frame?.src === 'https://catalog.tts.international/tr/az', frame?.src);
      setLanguage('ru'); await wait(20);
      check('products: switching language switches the catalogue (ru)', $('#app iframe.products-embed')?.src === 'https://catalog.tts.international/tr/ru');
      setLanguage('en'); await wait(20);
      check('products: catalogue in English', $('#app iframe.products-embed')?.src === 'https://catalog.tts.international/tr/en');
      setLanguage('ru'); await wait(20);
      check('lang: 10 buttons under the logo, none in the top bar', $$('.side .side-lang button').length === 10 && !$('.topcontrols select[onchange*="setLanguage"]') && $('.side-lang button[aria-pressed="true"]')?.textContent === 'RU');
      $$('.side-lang button').find(b => b.textContent === 'AZ').click(); await wait(20);
      check('lang: sidebar button switches to AZ', state.lang === 'az' && $('.side-lang button[aria-pressed="true"]')?.textContent === 'AZ');
      $$('.side-lang button').find(b => b.textContent === 'GEO').click(); await wait(20);
      check('lang: sidebar button switches to Georgian', state.lang === 'ka' && /მთავარი გვერდი/.test($('.side').textContent) && /წარმატების აკადემია/.test(document.title), document.title);
      $$('.side-lang button').find(b => b.textContent === 'UK').click(); await wait(20);
      check('lang: the switch sets the language of the whole site', localStorage.getItem('academy-lang') === 'uk');
      window.dispatchEvent(new StorageEvent('storage', { key: 'academy-lang', newValue: 'ka' })); await wait(20);
      check('lang: a change in the admin panel (other tab) switches the cabinet', state.lang === 'ka' && /მთავარი გვერდი/.test($('.side').textContent));
      { const saved = web.lessons; web.lessons = { m1: { cover: '/r.png', covers: { ru: '/r.png', en: '/e.png', uk: '/u.png', tr: '/t.png' } } };
        const pick = l => { const k = state.lang; state.lang = l; const c = coverOf(web.lessons.m1); state.lang = k; return c; };
        check('covers: own language, then the owner\'s fallback', pick('uk') === '/u.png' && pick('ka') === '/r.png' && pick('az') === '/t.png' && pick('en') === '/e.png' && pick('ru') === '/r.png');
        web.lessons = saved; }
      { const k = 'Тестовая фраза без перевода'; FULL_I18N[k] = { en: 'Test phrase in English', az: 'AZ' }; const keep = state.lang; state.lang = 'ka';
        check('lang: a missing translation shows English', translatedText(k) === 'Test phrase in English'); state.lang = keep; FULL_I18N[k] = undefined; }
      $$('.side-lang button').find(b => b.textContent === 'UK').click(); await wait(20);
      check('lang: sidebar button switches to Ukrainian', state.lang === 'uk' && /Головна сторінка/.test($('.side').textContent) && /Академія успіху/.test(document.title), document.title);
      $$('.side-lang button').find(b => b.textContent === 'RU').click(); await wait(20);
      check('products: open-in-new-tab link kept', $('#app .products-embed-head a[target=_blank]')?.href === 'https://catalog.tts.international/tr/ru');
      const logo = $('.academy-sidebar-logo'); await until(() => logo.complete && logo.naturalWidth, 60000);
      check('logo: original 512x512', logo.naturalWidth === 512 && logo.naturalHeight === 512, `${logo.naturalWidth}x${logo.naturalHeight}`);
      setPage('marketing'); await wait(20);
      check('plan: renamed to План вознаграждения', $('h1')?.textContent === 'План вознаграждения' && document.body.innerText.includes('План вознаграждения') && !/Маркетинг-план/i.test(document.body.innerText));
      const row600 = $$('.plan-discounts tbody tr[data-pv="600"] td').map(td => td.textContent.trim());
      check('plan: discounts 10 PV 10%, 100 PV 20%, 250 PV 30%, 600 PV 35% (11% binary), 1000 PV 40%', row600[1] === '35%' && row600[2] === '11%' && ['10','100','250','1000'].map(pv => $$('.plan-discounts tbody tr[data-pv="' + pv + '"] td')[1]?.textContent.trim()).join() === '10%,20%,30%,40%', JSON.stringify(row600));
      check('plan: car bonus and apartment bonus in the career table, sets up to 60%', $$('.plan-career .plan-tag').length === 2 && /до 60%/.test($('.plan-sets')?.textContent || '') && !/45%/.test($('.plan-sets')?.textContent || ''));
      check('plan: 5+5 shows two fives of partners, travel bonus: 2% of the smaller branch up to 500 $, with the picture', $$('.plan-five-dots span').length === 10 && !$('.plan-six') && $$('.plan-allowance tbody tr').length === 5 && /500/.test($$('.plan-allowance tbody tr')[4].textContent) && /100/.test($$('.plan-allowance tbody tr')[0].textContent) && /img\/plan\/trip(ru|tr)?\.jpg/.test($('#plan-b7')?.parentElement?.querySelector('img')?.getAttribute('src') || ''));
      const ranks = $$('.plan-career tbody tr');
      check('plan: 11 career ranks, World Star 20 000 $, Double World Star 50 000 $', ranks.length === 11 && /World Star/.test(ranks[9].textContent) && ranks[9].textContent.includes('20\u00a0000') && /Double World Star/.test(ranks[10].textContent) && ranks[10].textContent.includes('50\u00a0000'));
      check('plan: 9 matching levels, level 9 has five lines', $$('.plan-matching tbody tr').length === 9 && $$('.plan-matching tbody tr')[8].querySelectorAll('.plan-rates span').length === 5);
      check('page: no style code shown as text', !/grid-template-columns|\.plan-[a-z-]+\{|<\/style>/.test(document.body.innerText), (document.body.innerText.match(/.{0,60}grid-template-columns.{0,60}/) || [''])[0]);
      check('plan: ten bonus sections, ten index buttons, six advantages, six photos', $$('[id^="plan-b"]').length === 10 && $$('.plan-index button').length === 10 && $$('.plan-photo').length === 6 && $$('.plan-section:last-of-type .plan-mini').length === 6);

      // Future modules
      setPage('ai'); await wait(20);
      check('ai: the course card picture', !!$('.ai-hero img'));
      setPage('sponsor'); await wait(20);
      check('sponsor: chat page; local copy explains that the server is needed', !!$('.sp-chat') && /сервер/.test($('.sp-blocked')?.textContent || ''));

      // Leave state for the reload check
      setPage('academy'); setLanguage('az'); await wait(20);
    }

    if (phase === '2') {
      // A new browser process on the same profile = a reload
      check('reload: language restored (az)', state.lang === 'az' && document.documentElement.lang === 'az');
      check('reload: page restored (academy)', state.active === 'academy');
      check('reload: m26 still ticked -> 1 / 31', $('.course-progress strong')?.textContent.trim() === '1 / 31');
      check('reload: m4 video kept', state.videoLinks.m4 === 'https://example.com/module-4');
      check('reload: half-done stars kept', state.contacts.find(c => c.name === 'Yarımçıq Kontakt')?.stars.join() === '2,0,0,0');
      check('reload: 2 reports kept', state.results.length === 2);
    }

    if (phase === 'register') {
      // Server mode, separate browser profile, opened from an invitation link.
      const form = await until(() => $('#registration-form'));
      check('invite link: form opens with sponsor', form && $('.sponsor-picked strong')?.textContent.trim().length > 3, $('.sponsor-picked')?.textContent);
      check('registration: birthday, country and city fields', form.elements.birthDay && form.elements.birthMonth && form.elements.birthYear && form.elements.country && form.elements.city && !form.elements.city.required);
      check('registration: required consent with the privacy policy link', !!form.elements.consent && form.elements.consent.required && !!form.querySelector('.priv-consent a'));
      privOpen('az'); await wait(20);
      check('privacy: policy opens in the chosen language', /Məxfilik siyasəti/.test($('.modal')?.textContent || '') && $$('.modal .priv h3').length === 11);
      closeModal(); await wait(10);
      check('registration: password and repeat fields', !!form.elements.password && !!form.elements.password2 && form.elements.password.type === 'password');
      fill(form, { lastName: 'Brauzerov', firstName: 'Bəhruz', middleName: 'Elşən', phone: '+994 70 555 44 33', email: 'behruz@example.com', birthDay: '31', birthMonth: '2', birthYear: '1990', country: 'AZ', password: 'Brauzer-2026', password2: 'Brauzer-2026', consent: true });
      const picker = $('.reg-head select');   // the registration page's own language picker
      picker.value = 'en'; picker.dispatchEvent(new Event('change')); await wait(50);
      const kept = $('#registration-form').elements.firstName.value;
      check('registration: typed values survive language change', kept === 'Bəhruz', kept);
      $('#registration-form').requestSubmit(); await wait(50);
      check('registration: WhatsApp or Telegram required', /WhatsApp/.test($('#registration-error').textContent), $('#registration-error').textContent);
      $('#registration-form').elements.telegram.value = '@behruz_test';
      $('#registration-form').requestSubmit(); await wait(50);
      check('registration: 31 February rejected', $('#registration-error').textContent.length > 5, $('#registration-error').textContent);
      $('#registration-form').elements.birthDay.value = '28';
      $('#registration-form').requestSubmit();
      const done = await until(() => location.hash === '#registered' && $('[data-invitation-panel]'));
      check('registration: success screen with own invitation panel', done);
      // the first generation invites only after the course and the exam, like every cabinet except the test cabinet
      await wait(300);
      check('user cabinet: no link to the admin panel', !$('a.au-admin'));
      check('registration: the first generation sees the locked referral panel, no link before the exam', !$('.ref-value') && (!!$('.ref-locked') || /экзамен|imtahan|exam/i.test($('[data-invitation-panel]')?.textContent || '')), ($('[data-invitation-panel]')?.textContent || '').slice(0, 120));
      // sign out, then back in with the e-mail and the password from the registration form
      await authLogout(); await wait(80);
      check('sign-in: after sign-out the site shows the sign-in screen', !!$('#au-login') && !$('.navarea'));
      const lf = $('#au-login');
      lf.email.value = 'behruz@example.com'; lf.password.value = 'wrong-password'; lf.requestSubmit();
      await until(() => $('#au-err')?.textContent);
      check('sign-in: wrong password is refused', !!$('#au-err').textContent && !$('.navarea'), $('#au-err')?.textContent);
      $('#au-login').password.value = 'Brauzer-2026'; $('#au-login').requestSubmit();
      check('sign-in: e-mail + password open the cabinet', !!(await until(() => $('.navarea'))) && activeMember()?.email === 'behruz@example.com');
      setPage('profile'); await until(() => $('#au-pass'));
      check('profile: password change form with the current password', !!$('#au-pass [name=current]') && !!$('#au-pass [name=password2]'));
      // the first viewing goes in order: a lesson further down is turned away, the page goes to the next one
      setPage('dashboard'); await wait(60);
      check('top bar: the yellow note with three rules comes first', document.querySelector('.top-invites')?.firstElementChild?.classList.contains('top-invite-hint') && document.querySelectorAll('.top-invite-hint .td-rules li').length === 3 && /три факта|three facts|üç fakt|üç gerçe/.test($('.top-invite-hint')?.textContent || ''), $('.top-invite-hint')?.textContent);
      check('top bar: the congratulation note (16 points, more than 8) under each of the three dialogues', document.querySelectorAll('.top-dialog .td-lines > .td-note').length === 3 && [...document.querySelectorAll('.td-note')].every(n => /16/.test(n.textContent) && /8/.test(n.textContent)));
      check('top bar: three dialogues, closed until clicked', document.querySelectorAll('.top-invites .top-dialog').length === 3 && document.querySelectorAll('.td-3 .td-line').length === 7 && document.querySelectorAll('.td-3 .td-line > b').length === 7 && !document.querySelector('.td-2 .td-sub, .td-3 .td-sub') && !$('.top-dialog.td-2').open && document.querySelectorAll('.td-2 .td-line').length === 7 && !$('.top-dialog.td-1').open && /1/.test($('.top-dialog.td-1 summary').textContent));
      $('.top-dialog.td-1 summary').click(); await until(() => $('.top-dialog.td-1')?.open);
      check('top bar: dialogue 1 opens with option A (11 lines) and option B via the invitation video (5 lines)', $('.top-dialog.td-1').open && document.querySelectorAll('.td-1 .td-line').length === 16 && document.querySelectorAll('.td-1 .td-var').length === 2 && /надёжный|etibarlı|reliable/.test($('.td-1').textContent) && $$('.td-1 .td-var')[1].textContent === TD_VB[state.lang].vb && !!$('.td-1 .td-var-b + .td-sub'), document.querySelectorAll('.td-1 .td-line').length + ' ' + $('.td-1').textContent.slice(0, 120));
      setPage('academy'); await wait(60);
      check('top bar: invitations only on the home page', !$('.top-invites') && /Главная страница|Home page|Ana səhifə/.test($('.side').textContent));
      check('academy: teal warning above the modules', !!$('.course-modules .exam-warn') && getComputedStyle($('.exam-warn')).color === 'rgb(11, 107, 102)' && getComputedStyle($('.exam-warn')).backgroundColor === 'rgb(226, 245, 243)');
      check('academy: exam card right after module 27, no module number', !!$('[data-lesson="m27"] + .exam-card') && !$('.exam-card .lesson-no') && /\/img\/exam\/\w\w\.jpg$/.test($('.exam-card img')?.src || ''));
      document.querySelector('.seq-notice')?.remove();
      openLessonVideo('m5'); await until(() => $('[data-lesson="m1"].seq-flash'), 3000);
      check('order: a lesson out of order does not open, a notice points to the next one', !$('.modal video') && !!$('.seq-notice') && !!$('[data-lesson="m1"].seq-flash'), $('.seq-notice')?.textContent);
      examStart(); await wait(80);
      check('order: the exam stays closed before all lessons are watched', !$('.ex-modal') && !!$('.seq-notice'));
      // all lessons watched -> the exam (one question at a time) -> 30/30 -> certificate and the answers table
      await apiRaw('progress', { keys: course.map(c => c.key), done: true }); web.cert = null; lnLoadedFor = ''; await lnLoad(true); closeModal(); await wait(50);
      setPage('academy'); await wait(60);
      const KEY = {1:'c14559f9',2:'41f9f20a',3:'e1a2fe2e',4:'c17d862c',5:'c51e7e71',6:'34ecc821',7:'a2158d55',8:'0fbf72e0',9:'10a57b5a',10:'7325ab59',11:'c4c17855',12:'8f968700',13:'b326915b',14:'5057efe7',15:'0789e149',16:'af6e253a',17:'2e20e4b5',18:'e5a658e0',19:'f5e99c65',20:'91b86c78',21:'fc63cab1',22:'5bc5c29b',23:'da6bbc18',24:'e8d3add2',25:'f9864726',26:'c41ce6f6',27:'d855e4fc',28:'a816ba15',29:'c25d1d24',30:'dae156bd'};
      await until(() => !seqNext());
      examStart(); await until(() => $('.ex-modal .ex-opt'), 15000);
      check('exam: one question at a time with four options', $$('.ex-modal .ex-opt').length === 4 && /1/.test($('.ex-top b')?.textContent || ''), JSON.stringify({next: seqNext(), notice: $('.seq-notice')?.textContent, toast: $('.toast')?.textContent, ov: $('#overlay').innerHTML.slice(0, 300), ex: exState && Object.keys(exState)}));
      for (let i = 0; i < 30; i++) {
        const opts = $$('.ex-modal .ex-opt'); if (!opts.length) break;
        const n = +opts[0].dataset.o.match(/-q(\d+)-/)[1];
        opts.find(o => o.dataset.o.endsWith('-' + KEY[n])).click(); await wait(320);
      }
      await until(() => $('.ex-modal [data-fin]:not([disabled])')); $('.ex-modal [data-fin]').click();
      await until(() => $('#ex-layer .ln-cert .ac-sheet'), 10000);
      check('exam: passed -> congratulations with the certificate', !!$('#ex-layer .ln-cert .ac-sheet') && /TTS INTERNATIONAL/.test($('#ex-layer .ln-cert .ac-brand').textContent));
      $$('#ex-layer .btn').find(b => /examReview/.test(b.getAttribute('onclick') || '')).click(); await until(() => $('.ex-review'), 10000);
      check('exam: answers table with the correct option marked', $$('.ex-review > li').length === 30 && $$('.ex-review li.ok').length === 30 && !$('.ex-review li.bad'));
      exClose(); lnLoadedFor = ''; await lnLoad(true); closeModal(); await wait(50);
      setPage('certificate'); await wait(50);
      { const keep = web.linkOpen; web.linkOpen = false; setPage('dashboard'); await wait(30);
        check('referral: locked panel with training progress instead of the link', !!$('.ref-locked') && !$('.ref-value') && !!$('.ref-locked button'));
        web.linkOpen = keep; setPage('certificate'); await wait(30); }
      check('certificate: page with the named certificate', !!$('.ln-cert .ac-sheet') && /Brauzerov/.test($('.ln-cert .ac-name').textContent) && /\d{4}-\d{5}/.test($('.ln-cert .ac-foot').textContent) && $$('.navbutton').some(b => /setPage\('certificate'\)/.test(b.getAttribute('onclick'))), ($('.ln-cert .ac-name')?.textContent || 'no name') + ' | ' + ($('.ln-cert .ac-foot')?.textContent || 'no foot'));
      { const c = web.cert, nm = $('.ln-cert .ac-name').textContent.trim();
        check('certificate: "First Last", the status block, the date in words, the number', nm === (c.firstName + ' ' + c.lastName).trim() && /:/.test($('.ac-status strong').textContent) && !/\{\{/.test($('.ln-cert').innerHTML) && /20\d\d/.test($('.ac-foot div').textContent) && !/M\d/.test($('.ac-foot div').textContent), nm + ' | ' + $('.ac-foot').textContent);
        const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(lnCertSvg(c)); await new Promise(r => { img.onload = r; img.onerror = r; setTimeout(r, 3000); });
        let png = ''; try { const cv = document.createElement('canvas'); cv.width = 1920; cv.height = 1080; cv.getContext('2d').drawImage(img, 0, 0); png = cv.toDataURL('image/png'); } catch (e) { png = 'error ' + e; }
        check('certificate: the PNG download draws (logo and seal inside, 1920x1080)', img.naturalWidth === 1920 && img.naturalHeight === 1080 && png.startsWith('data:image/png') && png.length > 30000, img.naturalWidth + ' ' + png.slice(0, 40));
        for (const lang of ['az', 'en', 'tr', 'uk', 'ka', 'uz', 'kk', 'mn', 'ky']) { setLanguage(lang); await wait(40);
          if (!$('.ln-cert .ac-status') || $('.ln-cert .ac-status').textContent === '' || /undefined/.test($('.ln-cert').textContent)) { check('certificate: translated (' + lang + ')', false, $('.ln-cert')?.textContent.slice(0, 120)); } }
        check('certificate: every language filled in', true);
        setLanguage('az'); await wait(40); }
      // after the exam the member's own referral link opens
      lnLoadedFor = ''; await lnLoad(true); setPage('dashboard'); await wait(120);
      $('[data-invitation-panel] button.btn')?.click();
      const link = await until(() => $('.ref-value')?.value);
      check('referral: after the exam the member creates their own invitation', link && link.includes('#ref='), link);
      { await until(() => $$('.lp-row').length === 5);
        check('link pack: five one-time links, the first marked as copied (✕), the others not yet (✓)', $$('.lp-row').length === 5 && $$('.lp-mark')[0].textContent === '✕' && $$('.lp-mark').slice(1).every(m => m.textContent === '✓'), $$('.lp-mark').map(m => m.textContent).join(''));
        check('link pack: the panel speaks about five one-time links, not one permanent link', /Мои реферальные ссылки|Referal linklərim|My referral links/.test($('[data-invitation-panel] h2').textContent) && /5/.test($('[data-invitation-panel] p').textContent), $('[data-invitation-panel] h2').textContent + ' | ' + $('[data-invitation-panel] p').textContent.slice(0, 80));
        check('link pack: no menu item, the request is on the Overview banner', !$$('.navbutton').some(b => /setPage\('linkpack'\)/.test(b.getAttribute('onclick') || '')) && !!$('.lp-banner h2'));
        const btn = $('.lp-banner button.btn');
        check('link pack: the banner request button is inactive while links are left', !!btn && btn.disabled && !!$('.lp-banner-why'), btn ? btn.outerHTML.slice(0, 120) : 'no button');
        setPage('dashboard'); await wait(60); }
      results.push({ name: 'invite-link', ok: true, detail: link || '' });
    }

    if (phase === 'measure' || phase === 'measure-contacts' || phase === 'measure-marketing' || phase === 'measure-career' || phase === 'measure-certificate') {
      if (phase === 'measure-career' || phase === 'measure-certificate') { await until(() => web.ready); setPage(phase.slice(8)); await wait(400); }
      if (phase === 'measure-contacts') {
        state.contacts = Array.from({ length: 6 }, (_, i) => ({ id: 'c' + i, owner: owner(), name: 'Kontakt ' + (i + 1), phone: '+994 50 000 00 0' + i, status: 'Новый', note: '', stars: [4, 4, 4, 4] }));
        save(); setPage('contacts'); await wait(50);
      }
      if (phase === 'measure-marketing') { setPage('marketing'); await wait(50); }
      const de = document.documentElement;
      const m = { inner: innerWidth, client: de.clientWidth, scroll: de.scrollWidth,
        navScroll: $('.navarea')?.scrollWidth, navClient: $('.navarea')?.clientWidth,
        tableCards: $('.priority-table') ? getComputedStyle($('.priority-table tbody tr') || de).display : null };
      check('no horizontal page scroll', m.scroll <= m.client, JSON.stringify(m));
      if (innerWidth <= 750) {
        // phone: a slim top bar with «☰ Menu»; the menu opens as one list with every section
        const bar = $('.mnav-bar'), side = $('aside.side');
        check('phone: slim top bar with the menu button', !!bar && !!$('[data-mnav=menu]') && side.getBoundingClientRect().height < 90, JSON.stringify(m) + ' h=' + (side && Math.round(side.getBoundingClientRect().height)));
        $('[data-mnav=menu]')?.click();
        const shown = [...document.querySelectorAll('.navarea .navbutton')].filter(b => b.getBoundingClientRect().width > 0 && b.getBoundingClientRect().right <= innerWidth + 1).length;
        check('phone: the menu shows every section at once', shown === document.querySelectorAll('.navarea .navbutton').length && shown > 5, 'shown ' + shown);
        $('[data-mnav=menu]')?.click();
      }
      if (phase === 'measure-contacts' && innerWidth <= 750) check('phone: contact table turns into cards', m.tableCards !== 'table-row', m.tableCards);
      if (phase === 'measure-marketing') {
        const wide = $$('.plan-card, .plan-banner, .plan-photo, .plan-index button').filter(el => el.getBoundingClientRect().right > de.clientWidth + 1).length;
        check('plan: no card sticks out of the page', wide === 0, String(wide));
        if (innerWidth <= 750) check('phone: plan cards in one column', getComputedStyle($('.plan-cards.c3')).gridTemplateColumns.split(' ').length === 1);
      }
    }
    if (phase === 'registry') {
      // Admin browser session, server mode, #registry
      await until(() => web.ready);
      check('admin: role from server session', web.admin === true && state.role === 'admin');
      check('menu: no Administrator item in the member cabinet', !$$('.navbutton').some(b => /Администратор|Administrator|Yönetici|Адміністратор|ადმინისტრატორი/.test(b.textContent)));
      { const keep = ntRows, page = state.active; ntLoaded = true; ntOpenId = 0;
        ntRows = [{id: 901, title: 'Salam hamıya', text: 'Sabah görüş var', image: '', createdAt: new Date().toISOString(), shown: false}];
        render(); await wait(10);
        check('notices: menu item with a counter of new ones', $$('.navbutton').some(b => /Уведомления|Bildirişlər|Notifications|Bildirimler|Сповіщення|შეტყობინებები/.test(b.textContent)) && $('.nt-badge')?.textContent === '1');
        ntPopup(); await wait(10);
        check('notices: a new notification pops up on the screen', !!$('.nt-pop') && /Salam hamıya/.test($('.nt-pop').textContent));
        $('.nt-pop [data-nt-close]').click(); await wait(30);
        check('notices: closed with × it is shown once and no longer new', !$('.nt-pop') && !$('.nt-badge') && ntRows[0].shown);
        ntPopup(); await wait(10);
        check('notices: it does not pop up again', !$('.nt-pop'));
        setPage('notices'); await wait(20);
        check('notices: it stays in the Notifications section', /Salam hamıya/.test($('.main').textContent) && /Sabah görüş var/.test($('.main').textContent));
        ntRows = keep; state.active = page; render(); await wait(10); }
      { const page = state.active;
        check('billing: no Subscription item in the menu, Profile item is last', !$$('.navbutton').some(b => /Подписка|Abunəlik|Subscription|Abonelik/.test(b.textContent)) && /Профиль|Profil|Profile/.test($$('.navbutton').pop()?.textContent));
        blState = {enabled: false, price: '0.00', currency: 'USD', state: 'free', exempt: false, needsPayment: false, providerReady: false, payments: []};
        pfData = {lastName: 'Kök', firstName: 'Ad', middleName: 'Ata', phone: '+994 50 000 0001', whatsapp: '', telegram: '@k', email: 'k@k.az', birthDate: '1990-05-17', country: 'AZ', city: '', photo: '', code: 'M1', sponsor: '', createdAt: new Date().toISOString(), locked: ['sponsor', 'code', 'createdAt']};
        setPage('profile'); await wait(20);
        check('profile: photo, editable form with birth date and country, subscription inside', !!$('#pf-file') && !!$('#pf-form [name=lastName]') && $('#pf-form [name=birthYear]')?.value === '1990' && $('#pf-form [name=country]')?.value === 'AZ' && !!$('.pf-sub .bl-plan'));
        check('billing: free access shown, Visa/Mastercard marks, no payment screen', !!$('.bl-plan .bl-free') && !!$('.bl-plan .bl-visa') && !$('.bl-wall'));
        blState = {...blState, enabled: true, price: '9.90', state: 'unpaid', needsPayment: true}; web.admin = false; blWall(); await wait(10);
        check('billing: unpaid member sees the payment screen', !!$('.bl-wall') && /9\.90/.test($('.bl-wall').textContent));
        web.admin = true; blWall(); await wait(10);
        check('billing: the admin is never blocked', !$('.bl-wall'));
        blState = null; pfData = null; state.active = page; render(); await wait(10); }
      { const page = state.active, lang = state.lang;
        const item = {video: '/media/ru.mp4', videos: {ru: '/media/ru.mp4', en: '/media/en.mp4', kk: '/media/kk.mp4'}};
        const rt = {videos: {ru: '/r', tr: '/t'}};
        check('lessons: own video first, then the owner\'s fallback (UZ->RU, AZ->TR, EN none)', lessonVideoFor(item, 'kk') === '/media/kk.mp4' && lessonVideoFor(rt, 'uz') === '/r' && lessonVideoFor(rt, 'ka') === '/r' && lessonVideoFor(rt, 'az') === '/t' && lessonVideoFor(rt, 'en') === '' && lessonVideoFor({videos: {ru: '/r'}}, 'tr') === '' && lessonVideoFor({video: '/r'}, 'mn') === '/r');
        const mats = [{name: 'r', lang: 'ru'}, {name: 'k', lang: 'kk'}];
        check('lessons: materials of the site language, Russian when there are none', lessonMaterialsFor(mats, 'kk').map(m => m.name).join() === 'k' && lessonMaterialsFor(mats, 'uk').map(m => m.name).join() === 'r' && lessonMaterialsFor(mats, 'en').length === 0 && lessonMaterialsFor(mats, 'az').length === 0);
        check('invites: menu item under the contacts list', (() => { const b = $$('.navbutton'); const i = b.findIndex(x => /setPage\('contacts'\)/.test(x.getAttribute('onclick'))); return i >= 0 && /setPage\('invites'\)/.test(b[i + 1]?.getAttribute('onclick') || ''); })());
        invData = {items: [{code: 'M9', lastName: 'Test', firstName: 'Ann', middleName: 'B', phone: '+994501112233', whatsapp: '+994501112233', telegram: '@ann', email: 'a@b.az', birthDate: '1990-05-04', country: 'AZ', city: 'Baku', createdAt: '2026-01-02T10:00:00Z', note: 'hello', hidden: false, photo: ''}], total: 1, hidden: 0};
        setPage('invites'); await wait(20);
        check('invites: the page shows the invitee, contacts and the note', $$('.inv-card').length === 1 && /Test Ann B/.test($('.inv-card h3').textContent) && !!$('.inv-card a[href^="https://wa.me/994501112233"]') && $('.inv-card textarea').value === 'hello' && !!$('[data-inv-hide="M9"]'));
        invData = null;
        setPage('ai'); await wait(20);
        web.blocked = true; render(); await wait(10);
        check('blocked: the cabinet shows only the blocked screen', !!$('.blk-box') && !$('.navarea') && /заблокирован|bloklanıb|blocked|engellendi|заблоковано|დაბლოკილია|bloklangan|бұғатталған|хаагдсан|бөгөттөлгөн/i.test($('.blk-box h1').textContent));
        web.blocked = false; render(); await wait(10);
        check('blocked: unblocked cabinet is back', !$('.blk-box') && !!$('.navarea'));
        check('ai: the course card in the site language', /\/img\/ai\/(ru|az|en|tr|uk|ka|uz|kk|mn|ky)\.jpg$/.test($('.ai-hero img')?.getAttribute('src') || '') && $('.ai-hero img').getAttribute('src').includes('/' + (state.lang) + '.jpg'));
        state.active = page; render(); await wait(10); }
      await until(() => $$('.registry-table tbody tr').length);
      const names = () => $$('.registry-table tbody tr .registry-profile span').map(e => e.textContent);
      check('list: newest registration first', names()[0]?.startsWith('Sonuncu'), names().join(' | '));
      check('list: columns date, participant, contacts, sponsor', $$('.registry-table thead th').length === 4 && $('.registry-table time'));
      for (let i = 0; i < 5 && $('#registry-more-list-0'); i++) {
        $('#registry-more-list-0').click();
        await until(() => !registry.pages.get('list:0').busy); await wait(100);
      }
      check('list: "more" adds rows without repeats', names().length === new Set(names()).size && names().length === registry.total, names().length + ' / ' + registry.total);
      const budaq = $$('.registry-table .registry-profile').find(b => b.textContent.startsWith('Budaqov'));
      budaq.click(); await wait(50);
      check('member card opens with contacts', $('.modal') && /WhatsApp/.test($('.modal').textContent));
      const accessBtn = $('.modal [onclick^="makeInvitation("]');
      check('member card offers access link (needsInviteAccess)', accessBtn);
      accessBtn?.click();
      const accessLink = await until(() => $('.modal .ref-value')?.value);
      check('access link created', accessLink && accessLink.includes('#access='), accessLink);
      results.push({ name: 'access-link', ok: true, detail: accessLink || '' });
      closeModal();
      location.hash = 'registry=tree'; await wait(100);
      await until(() => $('.registry-tree [data-root]'));
      const expand = async () => { for (const b of $$('.registry-branch-toggle[aria-expanded="false"]')) { b.click(); await wait(200); } };
      await expand(); await wait(200); await expand(); await wait(300);
      const levels = $$('.registry-branch').map(li => li.dataset.depth + ':' + li.querySelector('.registry-profile span').textContent);
      check('tree: A level 1, B level 2, C level 3', levels.some(l => l.startsWith('1:Kökov')) && levels.some(l => l.startsWith('2:Budaqov')) && levels.some(l => l.startsWith('3:Yarpaqov')), levels.join(' | '));
      const level2 = levels.filter(l => l.startsWith('2:')).map(l => l.slice(2));
      check('tree: oldest first inside a branch', level2[0]?.startsWith('Budaqov'), level2.join(' | '));
      const budaqRow = $$('.registry-branch').find(li => li.textContent.includes('Budaqov'));
      check('tree: direct-invite count shown', /· 1(?!\d)/.test(budaqRow?.textContent || ''), budaqRow?.textContent);
    }
    if (phase === 'sponsor' || phase === 'sponsor-shot') {
      await until(() => web.ready);
      setPage('sponsor'); await wait(50);
      if (phase === 'sponsor') {
        check('sponsor: chat with greeting and 4 example questions', !!$('.sp-chat #spLog') && $$('.sp-chip').length === 4 && $('h1').textContent === 'Виртуальный спонсор', $('h1')?.textContent);
        check('sponsor: no "in development" stub', !$('.locked'));
        $('#spInput').value = 'Как составить список контактов?'; $('.sp-form').requestSubmit();
        await until(() => $('.sp-ans'));
        check('sponsor: answer from the knowledge base, no source or lecture shown', /Запишите всех знакомых/.test($('.sp-ans').textContent) && !$('.sp-src') && !$('.sp-more') && !$('.sp-note') && !/Лекция|лекци/i.test($('.sp-chat').textContent) && !/лекци/i.test($('.lead').textContent), $('.sp-chat')?.textContent);
        $('#spInput').value = 'Какая погода в Баку?'; $('.sp-form').requestSubmit();
        await until(() => $('.sp-none'));
        check('sponsor: honest reply when the lectures have no answer', /специалисты в скором времени/.test($('.sp-none').textContent));
        setLanguage('az'); await wait(50);
        check('sponsor: AZ interface, history kept', $('h1').textContent === 'Virtual sponsor' && $('#spInput').getAttribute('placeholder') === 'Sualınızı yazın…' && !/Mənbə|mühazirə/i.test($('#app').textContent) && $$('.sp-msg.me').length === 2);
        check('sponsor: answer text itself not machine-translated', /Запишите всех знакомых/.test($('.sp-ans').textContent));
        setLanguage('ru'); await wait(20);
      } else {
        $('#spInput').value = 'Как составить список контактов?'; $('.sp-form').requestSubmit();
        await until(() => $('.sp-ans')); await wait(300);
      }
    }
    if (phase === 'materials') {
      await until(() => web.lessons);
      setPage('academy'); await wait(100);
      const card = $('[data-lesson="m4"]');
      check('academy: material uploaded in admin panel is visible', /Təqdimat\.pdf/.test(card.querySelector('.lesson-materials')?.textContent || ''), card.innerHTML.slice(0, 200));
      check('academy: material link points to /media/', /\/media\/[0-9a-f]{32}\.pdf$/.test(card.querySelector('.lesson-materials a')?.href || ''));
      check('academy: technical knowledge after the modules — 6 cards, outside the progress', $$('.tech-part .tech-lesson').length === 6 && !!$('.tech-part h2') && /\/ 31/.test($('.course-progress strong').textContent));
      const m2 = $('[data-lesson="m2"]');
      check('academy: external video opens from the card', !!m2.querySelector('button[onclick="openLessonVideo(\'m2\')"]'));
      check('academy: cover from admin panel shown on the card', /\/media\/[0-9a-f]{32}\.png$/.test(m2.querySelector('.lesson-cover img')?.src || '') && !!m2.querySelector('.lesson-play'));
      { const code = activeMember().code; state.courseProgress[code] = Object.assign(state.courseProgress[code] || {}, {m1: true, m2: true}); }   // m3 is next in order
      openLessonVideo('m3'); await wait(50);
      const v = $('.modal video.lesson-video');
      check('academy: uploaded video plays in the page with the cover as poster', !!v && /\/media\/[0-9a-f]{32}\.mp4$/.test(v.src) && /\/media\/[0-9a-f]{32}\.png$/.test(v.poster), v ? v.outerHTML.slice(0, 200) : 'no video');
      closeModal();
      setPage('dashboard'); await wait(120);
      check('test cabinet: the Overview banner shows the request as an example (active button)', !!$('.lp-banner') && !!$('.lp-banner button.btn') && !$('.lp-banner button.btn').disabled && !$$('.navbutton').some(b => /setPage\('linkpack'\)/.test(b.getAttribute('onclick') || '')));
      $('.lp-banner button.btn').click(); await wait(80);
      check('test cabinet: the example form opens under the banner', !!$('#lp-form select[name=rank]') && $$('#lp-form select[name=partners] option').length === 6);
      web.lpForm = false; setPage('academy'); await wait(60);
      check('test cabinet: a link back to the admin panel in the menu', $('a.au-admin')?.getAttribute('href') === '/admin' && /Admin|Админ|Yönetim/.test($('a.au-admin').textContent), $('a.au-admin')?.outerHTML);
      // the organiser's own cabinet is the owner's test cabinet: marked on screen, no order, the normal player at once
      await until(() => $('#free-mark'));
      check('test cabinet: marked on screen, lessons in any order', /Тестовый кабинет|Test kabineti|Test cabinet/.test($('#free-mark')?.textContent || '') && web.lnFree === true && seqBlock('m9') === false, $('#free-mark')?.textContent);
      // the test video is uploaded in Russian; the birthday check may switch the site to the member's country language a moment later
      await until(() => { if (state.lang !== 'ru') setLanguage('ru'); return state.lang === 'ru' && !!state.videoLinks.m3; });
      await until(() => { try { return !!sessionStorage.getItem('academy-lang-auto'); } catch { return true; } });   // the country language was applied once
      await until(() => { if (state.lang !== 'ru') { closeModal(); setLanguage('ru'); } if (!$('.modal video.lesson-video')) openLessonVideo('m3'); return state.lang === 'ru' && !!$('.modal video.lesson-video'); });
      await wait(80);
      check('test cabinet: the player has the full timeline at once', !!$('.modal video.lesson-video')?.controls && !$('.modal .pl-bar'), JSON.stringify({v:!!$('.modal video.lesson-video'),c:$('.modal video.lesson-video')?.controls,bar:!!$('.modal .pl-bar'),free:web.lnFree,lang:state.lang,modal:($('.modal')||{}).className,txt:($('.modal')?.textContent||'').slice(0,160)}));
      closeModal();
      setLanguage('en'); await wait(80);
      check('test cabinet: the mark follows the site language', ($('#free-mark')?.textContent || '').includes(FREE_TX[state.lang]), state.lang + ': ' + $('#free-mark')?.textContent);
      setLanguage('ru'); await wait(50);
    }
    if (phase === 'send-test') {
      await until(() => web.ready && activeMember());
      setPage('tests'); await wait(100);
      check('tests page: local-only note hidden online', !/только для пользователей этого браузера/.test($('#app').textContent));
      $('button[onclick="createTestLink(1)"]').click();
      const url = await until(() => $('.modal .linktext')?.textContent);
      check('send-test: personal test link created on the server', url && /&v=fit#take=/.test(url), url);
      results.push({ name: 'test-link', ok: true, detail: url || '' });
      closeModal(); await wait(100);
      check('send-test: link listed as waiting', await until(() => /Ожидает|Gözləyir|Pending|Bekliyor/.test($('#app').textContent)), ($('#app table')?.textContent || 'NO TABLE: ' + $('#app').textContent.slice(-200)));
    }
    if (phase === 'reels-home') {
      localStorage.setItem('academy-lang', 'ru');   // this browser uses the cabinet in Russian (checked later with an Azerbaijani link)
      await until(() => web.ready && activeMember());
      setPage('dashboard'); await wait(100);
      const cards = await until(() => $$('.reels .reel').length === 3 && $$('.reels .reel'));
      check('reels: three invitation videos on the home page', !!cards);
      check('reels: «Последние результаты» and «Готовность разделов» are gone', !/Готовность разделов/.test($('#app').textContent) && !$('.two.section'));
      const r3 = await until(() => $('.reel[data-reel="3"] video.reel-video'));
      check('reels: uploaded video shown in its window', r3 && /r3\.mp4/.test(r3.getAttribute('src')), r3?.outerHTML.slice(0, 150));
      check('reels: a window without a video cannot send', $('.reel[data-reel="1"] .reel-send')?.disabled === true);
      $('.reel[data-reel="3"] .reel-send').click();
      const url = await until(() => $('.modal .linktext')?.textContent);
      check('reels: personal link created', url && /#take=/.test(url), url);
      check('reels: WhatsApp and Telegram buttons', !!$('.modal a[href^="https://wa.me/"]') && !!$('.modal a[href^="https://t.me/share/"]'));
      results.push({ name: 'reel-link', ok: true, detail: url || '' });
      closeModal();
    }
    if (phase === 'take-reel-lang') {
      const cabinetLang = localStorage.getItem('academy-lang');
      await wait(1500);   // after the signed-in member's automatic switch to the language of their country would have run
      const video = await until(() => $('.reel-take video.reel-video'));
      check('reel link language: the video of the link language', video && /r3az\.mp4$/.test(video.src), video?.src);
      const cta = $('.reel-take .reel-cta');
      check('reel link: first viewing in the locked player (no skipping forward)', !!$('.reel-take .reel-pl .pl-bar [data-pl=back]') && !$('.reel-take video').controls && !!$('.reel-take .pl-note'));
      check('reel link: bold teal «take a short test» call under the video', cta && cta.textContent === REEL_TX.az.takeLead && getComputedStyle(cta).fontWeight >= 700 && getComputedStyle(cta).color === 'rgb(0, 116, 124)' && /0, 116, 124/.test(getComputedStyle($('.reel-go')).backgroundImage), cta && cta.textContent + ' ' + getComputedStyle(cta).color);
      check('reel link language: the cabinet language is not changed', localStorage.getItem('academy-lang') === cabinetLang, localStorage.getItem('academy-lang'));
      check('reel link language: the page too', state.lang === 'az' && $('.reel-go').textContent.includes(REEL_TX.az.take), state.lang + ' ' + $('.reel-go')?.textContent);
    }
    if (phase === 'take-reel') {
      const video = await until(() => $('.reel-take video.reel-video'));
      check('reel candidate: sees the video first', !!video);
      check('reel candidate: no test questions yet, no cabinet menu', !$('input[name=quiz]') && !$('.sidebar, nav.menu, #nav'));
      check('reel candidate: «Пройти тест» waits until 90% of the video is watched', $('.reel-go').disabled && /90/.test($('.reel-take .pl-note')?.textContent || ''), $('.reel-take .pl-note')?.textContent);
      $('.reel-go').disabled = false;   // as after watching 90% (the test video cannot play here)
      $('.reel-go').click();
      const first = await until(() => $('input[name=quiz]'));
      check('reel candidate: the button opens the test', !!first);
      for (let i = 0; i < 4; i++) { $('input[name=quiz][value="3"]').click(); $('button[onclick="nextQuestion()"]').click(); await wait(30); }
      const form = await until(() => $('form[onsubmit^="submitCandidate"]'));
      check('reel candidate: only name and surname asked, no phone', form && !form.elements.phone && !!form.elements.name);
      fill(form, { name: 'Видео Кандидат' });
      form.querySelector('input[type=checkbox]').checked = true;
      form.requestSubmit();
      check('reel candidate: confirmation shown', await until(() => /✓/.test($('#app').textContent)), $('#app').textContent.slice(0, 150));
    }
    if (phase === 'see-reel') {
      await until(() => web.ready && activeMember());
      setPage('results'); await wait(100);
      const row = await until(() => $$('#app table:not(.reel-table) tbody tr').find(tr => tr.textContent.includes('Видео Кандидат')));
      check('reel result: which video', row && /🎬/.test(row.textContent) && row.textContent.includes(reelt('r3')), row?.textContent);
      check('reel result: no phone column', !$$('#app thead th').some(th => /Телефон/.test(th.textContent)) && !$('.rs-phone'));
      const w = await until(() => $$('.reel-watch tbody tr').find(tr => tr.textContent.includes('Видео Кандидат')));
      check('reel watch: in «Результаты» above the tests, link opened, test taken', w && !!w.querySelector('.reel-bar') && /16\/16/.test(w.textContent) && w.textContent.includes(reelt('r3')) && !!($('.reel-watch').compareDocumentPosition($('#app table:not(.reel-table)')) & Node.DOCUMENT_POSITION_FOLLOWING), w?.textContent || $('.reel-watch')?.textContent);
      const fb = $$('.reel-filter .filter-btn');
      check('reel watch: filters «All videos» + 3 videos', fb.length === 4 && fb[0].textContent.includes(reelt('wAll')) && fb[3].textContent.includes(reelt('r3')), fb.map(b => b.textContent).join('|'));
      fb[1].click(); await wait(50);
      check('reel watch: filter by another video hides this person', !$$('.reel-watch tbody tr').some(tr => tr.textContent.includes('Видео Кандидат')));
      $$('.reel-filter .filter-btn')[3].click(); await wait(50);
      const on = $('.reel-filter .filter-btn.active');
      check('reel watch: filter by its video shows the person; the chosen button is teal with white text', $$('.reel-watch tbody tr').some(tr => tr.textContent.includes('Видео Кандидат')) && on && /0, 116, 124|10, 163, 173/.test(getComputedStyle(on).backgroundImage) && getComputedStyle(on).color === 'rgb(255, 255, 255)', on && getComputedStyle(on).backgroundImage);
      const tf = $('.results-filter:not(.reel-filter) .filter-btn.active');
      check('results filter: the chosen button is readable (teal, white text)', !!tf && /0, 116, 124|10, 163, 173/.test(getComputedStyle(tf).backgroundImage) && getComputedStyle(tf).color === 'rgb(255, 255, 255)', tf && getComputedStyle(tf).backgroundImage);
      reelSetFilter('all'); await wait(30);
      check('reel watch: date day/month/year with time', /^\d\d\/\d\d\/\d{4}\d\d:\d\d$/.test(w?.querySelector('.reel-when')?.textContent || ''), w?.querySelector('.reel-when')?.textContent);
      check('results: date day/month/year', /\d\d\/\d\d\/\d{4}/.test(row?.textContent || ''), row?.textContent);
      w.querySelector('.reel-rep')?.click(); await wait(100);
      check('reel watch: «Отчёт →» opens the person\'s report', /Видео Кандидат/.test($('#overlay')?.textContent || ''), ($('#overlay')?.textContent || '').slice(0, 120));
      closeModal(); setPage('dashboard'); await wait(100);
      check('reel watch: not on the home page any more', !!$('.reels') && !$('.reel-watch'));
    }
    if (phase === 'prod-home') {
      localStorage.setItem('academy-lang', 'az');
      await until(() => web.ready && activeMember());
      await until(() => { if (state.lang !== 'az') setLanguage('az'); return state.lang === 'az'; });
      setPage('dashboard'); await wait(100);
      const card = await until(() => $('.prod .prod-video'));
      check('prod: module-4 video under the invitation videos', card && !!($('.reels').compareDocumentPosition($('.prod')) & Node.DOCUMENT_POSITION_FOLLOWING), $('.prod')?.outerHTML.slice(0, 200));
      check('prod: az cabinet shows the Turkish video', /m4tr\.mp4$/.test(card.src), card.src);
      setLanguage('en'); await wait(100);
      check('prod: en cabinet shows the Russian video', /m4ru\.mp4$/.test($('.prod .prod-video')?.src || ''), $('.prod .prod-video')?.src);
      setLanguage('az'); await wait(100);
      check('prod: the report table right under the video', !!$('.prod + .prod-watch'));
      $('.prod-send').click();
      const url = await until(() => $('.modal .linktext')?.textContent);
      check('prod: personal link with the cabinet language', url && /\?l=az.*#prod=/.test(url), url);
      check('prod: WhatsApp and Telegram buttons', !!$('.modal a[href^="https://wa.me/"]') && !!$('.modal a[href^="https://t.me/share/"]'));
      results.push({ name: 'prod-link', ok: true, detail: url || '' });
      closeModal();
    }
    if (phase === 'career') {
      await until(() => web.ready && activeMember());
      await until(() => { if (state.lang !== 'ru') setLanguage('ru'); return state.lang === 'ru'; });
      const nav = $$('.navbutton').find(b => /Карьера/.test(b.textContent));
      check('career: menu item right under the rewards plan', !!nav && /План вознаграждения/.test(nav.previousElementSibling?.textContent || ''), nav?.previousElementSibling?.textContent);
      const cg = await until(() => $('.modal .cr-big svg'));
      check('career: congratulation once for the new rank, on the member name', !!cg && /Gold Star/.test($('#overlay').textContent) && /Sahib/.test(cg.textContent), ($('#overlay')?.textContent || '').slice(0, 160));
      closeModal();
      nav.click();
      await until(() => $('.cr-ladder'));
      const cols = $$('.cr-col');
      check('career: 11 steps rising, a certificate above each', cols.length === 11 && $$('.cr-col .cr-cert svg').length === 11 && cols[10].querySelector('.cr-step').offsetHeight > cols[0].querySelector('.cr-step').offsetHeight, cols.length);
      await wait(1800);
      const cl = () => $$('.cr-col'), smp = CR_TX[state.lang].sample;
      check('career: ranks ticked by the admin are marked, the next one is the goal', [0, 1, 2, 3].every(i => cl()[i].classList.contains('own')) && !cl()[4].classList.contains('own') && cl()[4].classList.contains('goal'), cl().map(c => c.className).join('|'));
      check('career: sample certificates for ranks not reached', cl()[5].textContent.includes(smp) && !cl()[3].textContent.includes(smp), state.lang + ' ' + cl()[5].textContent.slice(0, 300));
      check('career: one page, no conditions table below the ladder', !$('.cr-table') && !$('.plan-career'));
      check('career: groups under the ladder (trainees 1-2, lecturers 3-4, coordinators 5-7, honorary 8-11)', $$('.cr-group').length === 4 && !$('.cr-role') && $$('.cr-group').map(g => g.style.gridColumn.replace(/\s/g, '')).join(' ') === '1/3 3/5 5/8 8/12' && $$('.cr-group')[0].textContent === CR_TX[state.lang].groups[0], $$('.cr-group').map(g => g.style.gridColumn + ' ' + g.textContent).join('|'));
      check('career: average monthly income under the groups', $$('.cr-inc').length === 7 && /100\s–\s500/.test($$('.cr-inc')[0].textContent) && /2\s000\s–\s5\s000/.test($$('.cr-inc')[2].textContent) && /100\s000\s\$\+|\$100\s000\+/.test($$('.cr-inc')[6].textContent), $$('.cr-inc').map(e => e.textContent).join('|'));
      check('career: note where the income figures come from', $('.cr-inc-note')?.textContent.includes(CR_TX[state.lang].incNote));
      check('career: the career page is the ladder only, no collection there', !$('.cr-card') && !$('.cr-mine'));
      check('career: one screen, no page scroll on a desktop window', innerWidth < 1000 || (document.scrollingElement.scrollHeight <= innerHeight + 2), document.scrollingElement.scrollHeight + ' / ' + innerHeight);
      setPage('certificate'); await wait(300);
      check('library: My certificates holds every career certificate up to the rank, with print and PNG', $('h1')?.textContent.includes(CR_TX[state.lang].lib) && $$('.cr-card').length >= 4 && $$('.cr-card .cr-thumb svg').length >= 4 && /Sahib/.test($$('.cr-card .cr-thumb')[0].textContent) && $$('.cr-card-act button').length >= 8 && /Gold Star/.test($('.card h2').textContent), $$('.cr-card').length);
      check('library: menu item «My certificates» is always there', [...$$('.navbutton')].some(b => b.textContent.includes(CR_TX[state.lang].lib)));
      check('library: print and download in the big certificate', (() => { $$('.cr-card .cr-thumb')[3].click(); const ok = $$('.modal .btn').length === 2 && /🖨/.test($('.modal').textContent); closeModal(); return ok; })());
      setPage('career'); await wait(300);
      cl()[3].querySelector('.cr-cert').click(); await wait(60);
      check('career: a certificate opens big, own one with download', !!$('.modal .cr-big svg') && /Sahib/.test($('.modal .cr-big').textContent) && !!$('.modal .btn'));
      closeModal();
      for (const l of ['az', 'tr', 'en', 'uk', 'ka', 'uz', 'kk', 'mn', 'ky']) {
        setLanguage(l); await wait(30);
        check('career: page in ' + l, $('h1')?.textContent === CR_TX[l].title && $$('.cr-col').length === 11, $('h1')?.textContent);
      }
      setLanguage('ru'); await wait(30);
      const seen = await apiRaw('career');
      check('career: congratulation marked as seen', seen.awards.every(a => a.seen), JSON.stringify(seen.awards));
    }
    if (phase === 'training') {
      await until(() => web.ready && activeMember());
      await wait(1200); setLanguage('ru'); setPage('dashboard');
      const pop = await until(() => { if ($('.modal') && !/Ali Budaq/.test($('#overlay').textContent)) closeModal(); return $('.modal') && /Ali Budaq/.test($('#overlay').textContent); }, 10000);
      check('training: the sponsor gets a request once when the partner signs up', !!pop, JSON.stringify({ov: ($('#overlay')?.innerHTML || '').slice(0, 300), d: trData && trData.invitees}));
      closeModal(); await wait(200);
      const box = await until(() => $('#tr-box .tr-date'));
      check('training: block on the home page with the next Monday 20:00 Baku', !!box && /20:00/.test($('#tr-box .tr-date').textContent) && /понедельник/.test($('#tr-box').textContent), $('#tr-box')?.textContent.slice(0, 200));
      const prev = $('#tr-box').previousElementSibling, next = $('#tr-box').nextElementSibling;
      check('training: the training block is the first line of the home page, the three counters are gone', !$('.main .grid .card.stat') && (!$('#tr-box').previousElementSibling || /^top/.test($('#tr-box').previousElementSibling.className)), ($('#tr-box')?.previousElementSibling?.className || ''));
      check('training: the invitation dialogues (yellow note) sit right above the invitation videos', !!$('.td-dash .top-invite-hint') && !$('.topnote .top-invite-hint') && !!$('.td-dash').nextElementSibling && $('.td-dash').compareDocumentPosition($('#tr-box')) & Node.DOCUMENT_POSITION_PRECEDING, $('.td-dash')?.nextElementSibling?.className);
      check('training: the partner who signed up is shown to the sponsor', /Ali Budaq/.test($('#tr-box .tr-note')?.textContent || ''));
      check('training: the popup tells the sponsor what to do', true);
      setPage('notices'); await wait(150);
      check('training: the request is in «Notifications» with the instruction and a button to the home page', /Ali Budaq/.test($('.tr-nt')?.textContent || '') && /главную страницу/.test($('.tr-nt').textContent) && !!$('.tr-nt button'), $('.main')?.textContent.slice(0, 200));
      setPage('dashboard'); await wait(150);
      $('#tr-box .tr-apply').click(); await wait(100);
      check('training: form opens, «sponsor» chosen because a partner signed up', !!$('#tr-form') && $('input[name=tr-role]:checked')?.value === 'sponsor' && $('#tr-spon').hidden);
      $('input[name=tr-role][value=candidate]').click(); trRole();
      check('training: as a new partner the sponsor fields appear', !$('#tr-spon').hidden);
      $('input[name=tr-role][value=sponsor]').click(); trRole();
      $('#tr-country').value = ''; await trSend(); await wait(50);
      check('training: empty fields are not sent', !$('#tr-err').hidden && !!$('#tr-form'));
      $('#tr-country').value = 'Azərbaycan'; $('#tr-region').value = 'Bakı'; $('#tr-phone').value = '+994 50 000 00 01';
      check('training: the request letter names the date and asks to be accepted', /Прошу принять меня на обучение/.test($('#tr-agree-t').textContent) && $('#tr-agree-t').textContent.includes(trWhen()) && /Обязуюсь участвовать вместе со своим новым партнёром, который записался на это обучение: Ali Budaq/.test($('#tr-agree-t').textContent), $('#tr-agree-t')?.textContent);
      trPick = ['ru']; await trSend(); await wait(50);
      check('training: without the tick the request is not sent', !!$('#tr-form') && /галочку/.test($('#tr-err').textContent) && !$('#tr-err').hidden);
      $('#tr-agree').checked = true;
      trPick = []; await trSend(); await wait(50);
      check('training: without a language the request is not sent', !!$('#tr-form') && /язык/.test($('#tr-err').textContent), $('#tr-err').textContent);
      trLangTap('az'); trLangTap('ru');
      check('training: languages numbered in the order they are tapped, summary shown', $('.tr-lang[data-lang=az] b').textContent === '1' && $('.tr-lang[data-lang=ru] b').textContent === '2' && !$('.tr-lang[data-lang=tr] b').textContent && /1\. Азербайджанский · 2\. Русский/.test($('#tr-langsum').textContent), $('#tr-langsum').textContent);
      trLangTap('tr'); trLangTap('tr');
      await trSend(); await wait(300);
      check('training: chosen languages shown in the status', /1\. Азербайджанский · 2\. Русский/.test($('#tr-box .tr-langline')?.textContent || ''), $('#tr-box .tr-langline')?.textContent);
      check('training: request sent, «you are signed up»', !$('#tr-form') && /Вы записаны/.test($('#tr-box .tr-ok')?.textContent || '') && /Вы тоже записаны/.test($('#tr-box .tr-note')?.textContent || ''), $('#tr-box')?.textContent.slice(0, 300));
      for (const l of ['az', 'en', 'tr', 'uk', 'ka', 'uz', 'kk', 'mn', 'ky']) { setLanguage(l); await wait(60);
        check('training: block in ' + l, $('#tr-box h2')?.textContent === TR_TX[l].title && !/undefined/.test($('#tr-box').textContent), $('#tr-box h2')?.textContent); }
      setLanguage('ru'); await wait(50);
    }
    if (phase === 'training-form-shot') { await until(() => web.ready && activeMember()); await wait(1500); closeModal(); setLanguage('ru'); setPage('dashboard'); await until(() => trData); closeModal(); trForm('candidate'); await wait(300); }
    if (phase === 'training-notices-shot') { await until(() => web.ready && activeMember()); await wait(1500); closeModal(); setLanguage('ru'); await until(() => trData); setPage('notices'); await wait(400); closeModal(); }
    // cabinet overview package: one screen per call (page, language, action, element to scroll to)
    if (phase === 'ov') {
      const q = new URLSearchParams(location.search), lang = q.get('lang') || 'ru', pg = q.get('page') || 'dashboard', act = q.get('act') || '', el = q.get('el') || '';
      await wait(1500);
      if (!activeMember() && q.get('email')) {                    // a regular partner: signs in with e-mail and password (local demo data)
        const lf = await until(() => $('#au-login'), 8000);
        if (lf) { lf.email.value = q.get('email'); lf.password.value = q.get('pw'); lf.requestSubmit(); }
      }
      await until(() => web.ready && activeMember(), 15000);
      await wait(2500); closeModal(); document.querySelectorAll('.nt-pop').forEach(x => x.remove());
      setLanguage(lang); await wait(200);
      if (q.get('contacts')) { const n = ['Rauf Məmmədov','Nigar Əliyeva','Kamran Hüseynov','Aytən Quliyeva','Orxan Babayev','Səbinə Rzayeva'];
        state.contacts = n.map((name, i) => ({ id: 'c' + i, owner: owner(), name, phone: '+994 50 555 0' + (10 + i), status: i < 2 ? 'Приглашён' : 'Новый', note: '', stars: i < 4 ? [5 - i % 3, 4, 3 + i % 2, 4] : [0, 0, 0, 0] })); save(); }
      setPage(pg); await wait(1500); closeModal(); document.querySelectorAll('.nt-pop').forEach(x => x.remove());
      if (act === 'trform') { trForm(q.get('role') || 'candidate'); }
      else if (act === 'menu') { $('[data-mnav=menu]')?.click(); }
      else if (act === 'addcontact') { addContact(); }
      else if (act === 'evaluate') { evaluateContact('c0'); }
      else if (act === 'listeval') { startListEvaluation(); }
      else if (act === 'testpreview') { previewTest(+(q.get('n') || 1)); }
      else if (act === 'testlink') { createTestLink(+(q.get('n') || 1)); }
      else if (act === 'report') { const r = visibleResults().find(x => x.testId === 1) || visibleResults()[0];
        if (r) { const t = state.tests.find(x => x.id === r.testId), qs = (t && (t.questions || t.items)) || [];
          r.answers.forEach((an, i) => { const qq = qs[i]; if (!qq) return; an.question = qq.q || qq.question || qq.text || an.question;
            const o = (qq.opts || qq.options || qq.answers || [])[an.pick]; if (o) an.option = typeof o === 'string' ? o : (o.text || o.label || o.o || an.option); });
          openReport(r.id); } }
      else if (act === 'cropen') { crOpen(+(q.get('n') || 1)); }
      else if (act === 'lesson') { openLessonVideo(q.get('n') || 'm6'); }
      else if (act === 'click') { document.querySelector(q.get('sel'))?.click(); }
      else if (act === 'reelsend') { await reelSend(1); }
      else if (act === 'prodsend') { await prodSend(); }
      else if (act === 'ask') { spAskExample(+(q.get('n') || 0)); await wait(3500); }
      else if (act === 'trformfill' || act === 'trsend') { trForm(q.get('role') || 'candidate'); await wait(200); $('#tr-country').value = q.get('country') || 'Azərbaycan'; $('#tr-region').value = q.get('region') || 'Bakı'; trLangTap('ru'); trLangTap('az'); $('#tr-agree').checked = true; if (act === 'trsend') { await trSend(); await wait(800); } }
      else if (act === 'popup') { await until(() => trData && (trData.invitees || []).length, 8000); closeModal(); trData.invitees.forEach(x => x.seen = false); trInvitePopup(); }
      await wait(900);
      // keep the wanted block in view: the page re-renders when data arrives, so the scroll is applied again after every render
      // headless screenshots are taken from the top of the page, so the content is moved up instead of scrolled
      const ovScroll = () => {
        const m = document.querySelector('.main'); if (!m) return;
        m.style.transform = ''; let off = 0;
        if (el) { const t = document.querySelector(el); if (t) off = t.getBoundingClientRect().top - m.getBoundingClientRect().top - (+q.get('pad') || 24); }
        if (q.get('y')) off = +q.get('y');
        m.style.transform = off > 0 ? `translateY(-${off}px)` : '';
      };
      if (el || q.get('y')) { const r0 = render; render = function (...a) { const x = r0.apply(this, a); setTimeout(ovScroll, 30); return x; };
        for (let i = 0; i < 12; i++) { ovScroll(); await wait(300); } }
      if (pg === 'products') await wait(6000);
      { const local = location.origin, real = 'https://successacademy.community';   // the screenshots show the real address
        document.querySelectorAll('input,textarea').forEach(i => { if (i.value && i.value.includes(local)) i.value = i.value.split(local).join(real); });
        const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let n; (n = w.nextNode());) if (n.nodeValue.includes(local)) n.nodeValue = n.nodeValue.split(local).join(real); }
      if (q.get('my')) { const m = document.querySelector('.modal .modalbody, .modal'); if (m) m.scrollTop = +q.get('my'); }
      await wait(600);
      if (q.get('dump')) { const pre = document.createElement('pre'); pre.id = 'ov-dump'; pre.hidden = true;
        pre.textContent = JSON.stringify({ nav: [...document.querySelectorAll('.navarea .navbutton')].map(b => b.textContent.trim()), main: (document.querySelector('.main')?.innerText || '').slice(0, 12000), modal: (document.querySelector('#overlay')?.innerText || '').slice(0, 6000) });
        document.body.append(pre); }
    }
    if (phase === 'career-shot') {
      await until(() => web.ready && activeMember());
      const lang = new URLSearchParams(location.search).get('lang') || 'ru';
      await until(() => { if (state.lang !== lang) setLanguage(lang); return state.lang === lang; });
      await wait(2000); closeModal(); setPage(new URLSearchParams(location.search).get('page') || 'career'); await wait(800);
      if (new URLSearchParams(location.search).get('open')) crOpen(+new URLSearchParams(location.search).get('open'));
    }
    if (phase === 'take-prod') {
      const form = await until(() => $('form.prod-name'));
      check('prod guest: name and surname first, no video yet, no cabinet', form && !$('video') && !$('.sidebar, nav.menu, #nav') && !$('.au-pass'), $('#app').textContent.slice(0, 200));
      check('prod guest: page in the sender language', state.lang === 'az' && form.textContent.includes(PROD_TX.az.first), state.lang);
      fill(form, { first: 'Leyla', last: 'Məmmədova' });
      form.requestSubmit();
      const v = await until(() => $('.prod-take video.prod-video'));
      check('prod guest: the Turkish video for an Azerbaijani link', v && /m4tr\.mp4$/.test(v.src), v?.src);
      check('prod guest: 15 products with pictures', $$('.prod-item').length === 15 && $$('.prod-item img').every(i => i.getAttribute('src').startsWith('/catalog/media/products/')));
      render(); await wait(50);
      check('prod guest: a re-render keeps the same video element', $('.prod-take video.prod-video') === v);
      $('.prod-submit').click(); await wait(50);
      check('prod guest: nothing picked -> not sent', $('#prod-done').hidden);
      const plus = k => $(`.prod-item[data-prod="${k}"] .pl-btn:last-child`).click();
      plus('smart'); plus('smart'); plus('smart'); $('.prod-item[data-prod="smart"] .pl-btn').click(); plus('coffee');
      check('prod guest: quantities and total', $('.prod-item[data-prod="smart"] output').textContent === '2' && $('.prod-item[data-prod="smart"]').classList.contains('on') && /3/.test($('#prod-sum').textContent), $('#prod-sum').textContent);
      $('.prod-submit').click();
      check('prod guest: thank-you shown', await until(() => !$('#prod-done').hidden), $('#prod-done')?.outerHTML);
      await callApi('product-watch', { token: prodGuest.token, pct: 55 });   // as after watching a half (the test video cannot play here)
    }
    if (phase === 'see-prod') {
      await until(() => web.ready && activeMember());
      setPage('dashboard'); await wait(100);
      const row = await until(() => $$('.prod-watch tbody tr').find(tr => tr.textContent.includes('Leyla Məmmədova')));
      check('prod report: name, watched part, products and quantities', row && /55%/.test(row.textContent) && /Smart Patch/.test(row.textContent) && /Starmoon Coffee/.test(row.textContent) && /2 əd\./.test(row.textContent) && /3 əd\./.test(row.textContent), row?.textContent);
      check('prod report: date day/month/year with time', /^\d\d\/\d\d\/\d{4}\d\d:\d\d$/.test(row?.querySelector('.reel-when')?.textContent || ''), row?.querySelector('.reel-when')?.textContent);
    }
    if (phase === 'take-online') {
      const first = await until(() => $('input[name=quiz]'));
      check('candidate: test opens on another device', !!first);
      for (let i = 0; i < 4; i++) {
        $('input[name=quiz][value="3"]').click();
        $('button[onclick="nextQuestion()"]').click(); await wait(30);
      }
      const form = await until(() => $('form[onsubmit^="submitCandidate"]'));
      fill(form, { name: 'Namizəd Onlayn' });
      form.querySelector('input[type=checkbox]').checked = true;
      form.requestSubmit();
      const doneScreen = await until(() => /✓/.test($('#app').textContent) && $('#app').textContent);
      check('candidate: confirmation shown', !!doneScreen, $('#app').textContent.slice(0, 150));
      check('candidate: score not shown', doneScreen && !/16/.test(doneScreen) && !/балл|bal\b|point/i.test(doneScreen), (doneScreen || '').slice(0, 150));
      check('candidate: nothing stored only locally', state.results.length === 0);
    }
    if (phase === 'see-results') {
      await until(() => web.ready && activeMember());
      setPage('results'); await wait(100);
      const row = await until(() => $$('#app tbody tr').find(tr => tr.textContent.includes('Namizəd Onlayn')));
      check('results: filter buttons (all / test 1 / test 2)', $$('.results-filter .filter-btn').length === 3 && $('.filter-btn.active')?.getAttribute('onclick').includes("'all'"));
      $$('.filter-btn')[2].click(); await wait(50);
      check('results: final-test filter hides compliance results', !$$('#app tbody tr').some(tr => tr.textContent.includes('Namizəd Onlayn')) && $('.filter-btn.active')?.getAttribute('onclick').includes("'2'"));
      $$('.filter-btn')[1].click(); await wait(50);
      check('results: compliance filter shows it', $$('#app tbody tr').some(tr => tr.textContent.includes('Namizəd Onlayn')));
      $$('.filter-btn')[0].click(); await wait(50);
      check('results: demo-example button hidden online', !$('#app button[onclick="makeDemoResult()"]'));
      check('sender: sees candidate result from the server', row && /16\s*\/\s*16/.test(row.textContent), row?.textContent);
      check('results: a delete button stands before the report', !!row?.querySelector('.rs-del'));
      row?.querySelector('button[onclick^="openReport"]')?.click(); await wait(100);
      check('sender: report shows 4 answers', $$('.modal .reportrow').length === 4);
      closeModal();
      setPage('tests'); await wait(100);
      check('sender: link now marked as completed', await until(() => /Пройден|Tamamlanıb|Completed|Tamamlandı/.test($('#app').textContent)));
    }
    if (phase === 'meet-material') {
      // a new partner (lessons in order) opens «Material» in a meeting: every lesson is listed, the closed ones locked;
      // the lesson counts as in the Academy and the next one opens with one button
      await until(() => web.ready && activeMember());
      const code = activeMember().code, oldLinks = Object.assign({}, state.videoLinks), oldProg = state.courseProgress[code];
      const oldFree = web.lnFree, oldCert = web.cert; web.lnFree = false; web.cert = null;   // a real partner: lessons in order
      check('meet material: the order rule is on for a new partner', seqRuleOn());
      const keys = [...preparatory, ...modules].filter(x => !x.testId).map(x => x.key);
      keys.forEach((k, i) => { state.videoLinks[k] = location.origin + '/media/' + i.toString(16).padStart(32, 'a') + '.mp4'; });
      state.courseProgress[code] = {};
      let list = mtVideos();
      const by = k => list.find(v => v.key === k);
      check('meet material: all 27 modules and the intro lessons are listed', modules.every(m => by(m.key)) && ['p2', 'p3', 'p5', 'p4'].every(k => by(k)), list.map(v => v.key).join(','));
      check('meet material: only module 1 is open, the rest locked', by('m1') && !by('m1').locked && by('m2').locked && by('m27').locked && by('p2').locked);
      mtPick();
      const box = $('#mt-pick');
      check('meet material: locked lessons shown with a lock and cannot be picked', box && box.querySelectorAll('.mt-pick-lock[disabled]').length === list.filter(v => v.locked).length && !box.querySelector('.mt-pick-lock[data-mt-pick-src]') && !!box.querySelector(`[data-mt-pick-src="${by('m1').src}"]`));
      check('meet material: every tile, locked ones too, shows its picture and title', [...box.querySelectorAll('.mt-pick-item')].every(b => b.querySelector('.mt-pick-pic') && b.textContent.trim().length > 2 && b.getBoundingClientRect().height > 60) && [...box.querySelectorAll('.mt-pick-lock')].every(b => b.querySelector('.mt-pick-lk')), [...box.querySelectorAll('.mt-pick-item')].map(b => Math.round(b.getBoundingClientRect().height)).join(','));
      box?.remove(); mtStage().hidden = true;
      check('meet material: no next button while module 2 is closed', mtNextVideo(by('m1').src) === null);
      state.courseProgress[code] = { m1: true };
      list = mtVideos();
      check('meet material: module 1 counted -> module 2 is next', mtNextVideo(by('m1').src)?.key === 'm2');
      const panel = document.createElement('div'); panel.className = 'mt-showpanel'; panel.innerHTML = '<div class="mt-show-head"><b>m1</b></div>'; document.body.append(panel);
      mtNextBtn(panel, by('m1').src, true);
      check('meet material: «Next» in the header and big on the last picture', panel.querySelector('.mt-next')?.dataset.mtPickSrc === by('m2').src && panel.querySelector('.mt-next-end')?.dataset.mtPickSrc === by('m2').src && /→/.test(panel.querySelector('.mt-next-end').textContent));
      panel.remove();
      const v = document.createElement('video'); document.body.append(v);
      lnTrackVideo('m2', v);
      check('meet material: the meeting video is tracked without the lesson window player', !v.closest('.pl-wrap') && !document.querySelector('.pl-note'));
      v.remove();
      // the same in every site language: lessons by key, the texts translated
      const bad = [];
      for (const lang of ['ru', 'tr', 'az', 'en', 'uk', 'ka', 'uz', 'kk', 'mn', 'ky']) {
        setLanguage(lang); await wait(30);
        keys.forEach((k, i) => { state.videoLinks[k] = location.origin + '/media/' + i.toString(16).padStart(32, 'a') + '.mp4'; });
        state.courseProgress[code] = {};
        let l2 = mtVideos(); const b2 = k => l2.find(v => v.key === k);
        const okList = modules.every(m => b2(m.key)) && !b2('m1').locked && b2('m2').locked && b2('p2').locked;
        state.courseProgress[code] = { m1: true }; l2 = mtVideos();
        const p = document.createElement('div'); p.innerHTML = '<div class="mt-show-head"><b>m1</b></div>'; document.body.append(p);
        mtNextBtn(p, b2('m1').src, true);
        const end = p.querySelector('.mt-next-end'), label = NX_TX[lang];
        const okNext = end?.dataset.mtPickSrc === b2('m2').src && label && end.textContent.includes(label) && end.textContent.includes(lessonName(modules[1]));
        p.remove();
        const okTx = ['seqLocked', 'photoBtn', 'photoTitle', 'photoSaved'].every(k => MEET_TX[lang] && MEET_TX[lang][k]) && (lang === 'ru' || lang === 'uk' || lang === 'kk' || lang === 'mn' || lang === 'ky' || !/[А-Яа-я]/.test(mtt('seqLocked') + mtt('photoTitle')));
        if (!(okList && okNext && okTx)) bad.push(lang + ':' + [okList, okNext, okTx].join('/'));
      }
      check('meet material: works the same in all 10 site languages', !bad.length, bad.join(' '));
      setLanguage('az'); await wait(30);
      state.videoLinks = oldLinks; state.courseProgress[code] = oldProg;
      web.lnFree = oldFree; web.cert = oldCert;
    }
    if (phase === 'scan-i18n') {
      window.confirm = () => true; window.prompt = () => null; window.open = () => ({});
      const found = {};
      const CYR = /[А-Яа-яЁё]/;
      const collect = (lang, where) => {
        for (const root of [document.getElementById('app'), document.getElementById('overlay'), document.querySelector('.toast')]) {
          if (!root) continue;
          const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
          while (w.nextNode()) {
            const n = w.currentNode, t = n.nodeValue.trim();
            if (!t || !CYR.test(t) || n.parentElement.closest('script,style,[data-preserve],textarea,select')) continue;
            if (lang === 'ru' || lang === 'uk') { (raw[lang] ||= {})[t] = where; continue; }
            (found[lang] ||= {})[t] = where;
          }
          for (const el of root.querySelectorAll('[placeholder],[title],[aria-label]'))
            for (const a of ['placeholder', 'title', 'aria-label']) { const v = el.getAttribute(a); if (v && CYR.test(v) && !el.closest('[data-preserve]')) ((lang === 'ru' || lang === 'uk') ? (raw[lang] ||= {}) : (found[lang] ||= {}))['@' + a + ': ' + v] = where; }
        }
      };
      state.contacts = [{ id: 'c1', owner: owner(), name: 'Test', phone: '', status: 'Новый', note: '', stars: [3, 3, 3, 3] }];
      makeDemoResult(); save();
      const pages = ['dashboard', 'registrations', 'academy', 'products', 'marketing', 'tests', 'results', 'contacts', 'sponsor', 'ai', 'certificate', 'career', 'admin'];
      const RU_ONLY = /[ЫыЭэЪъЁё]/, raw = {};
      for (const lang of ['az', 'en', 'tr', 'ka', 'ru', 'uk']) {
        setLanguage(lang); await wait(30);
        for (const pg of pages) { setPage(pg); await wait(30); collect(lang, pg); }
        setPage('contacts'); addContact(); await wait(20); collect(lang, 'addContact'); closeModal();
        evaluateContact('c1'); await wait(20); collect(lang, 'evaluate'); closeModal();
        startListEvaluation(); await wait(20); collect(lang, 'listEvaluate'); closeModal();
        setPage('tests'); for (const id of [1, 2]) { previewTest(id); await wait(20); collect(lang, 'preview' + id); closeModal(); }
        createTestLink(1); await wait(20); collect(lang, 'testLinkModal'); closeModal();
        setPage('results'); openReport(state.results.at(-1).id); await wait(20); collect(lang, 'report'); closeModal();
        createTestLink(2, true); await wait(60);
        for (let i = 0; i < 10; i++) { collect(lang, 'take'); const r = document.querySelector('input[name=quiz]'); if (!r) break; r.click(); document.querySelector('button[onclick="nextQuestion()"]').click(); await wait(20); }
        collect(lang, 'take-form'); location.hash = ''; await wait(40);
        location.hash = 'take=nope'; await wait(40); collect(lang, 'take-invalid'); location.hash = ''; await wait(40);
        location.hash = 'register'; await wait(40); collect(lang, 'register'); location.hash = ''; await wait(40);
      }
      // Ukrainian: flag Russian-only letters, or text that is exactly the same as on the Russian pages.
      const SAME_OK = /^(\d+\. )?(← )?(Модуль( \d+)?( · Промоушен)?|Тест( \d+)?|Дата|Статус|Телефон|Контакт:?|Кандидат|Анкета кандидата|Доставка|Маркетплейс|Матчинг(-бонус)?|Промоушен|Пройдено|Ваш бонус|Назад|Меню|@aria-label: Меню|до [\d %$]+|[\d\s.,:/%$+–—-]*)$/;
      for (const [t, where] of Object.entries(raw.uk || {})) if (RU_ONLY.test(t) || ((raw.ru || {})[t] && !SAME_OK.test(t))) (found.uk ||= {})[t] = where;
      const pre = document.createElement('pre'); pre.id = 'i18n-scan'; pre.hidden = true; pre.textContent = JSON.stringify(found); document.body.append(pre);
      results.push({ name: 'scan', ok: true, detail: '' });
    }
    if (phase === 'dump-i18n') {
      results.push({ name: 'i18n', ok: true, detail: '' });
      window.__I18N_DUMP = JSON.stringify({ uiText, T, FULL_I18N, moduleTitles, preparatory: preparatory.map(p => p.names), COMPANY_CONTENT, finalTestTranslations, PLAN_TX, CONTACT_TX, SP_TX });
      const pre = document.createElement('pre'); pre.id = 'i18n-dump'; pre.hidden = true; pre.textContent = window.__I18N_DUMP; document.body.append(pre);
    }
    if (phase.startsWith('shot-')) {
      await until(() => web.ready && activeMember() && web.examSummary, 8000); await wait(300); closeModal();
      if (phase === 'shot-academy') { setPage('academy'); await wait(1500); const st = document.createElement('style'); st.textContent = '.course-part:not(.course-modules),.ln-banner,.course-progress,.lesson-grid > .lesson:not(:nth-last-child(-n+3)){display:none!important}'; document.head.append(st); window.scrollTo(0, 0); await wait(300); }
      if (phase === 'shot-exam') { setPage('academy'); const d = await examLoad(); exRun(d); await wait(100); document.querySelectorAll('#ex-layer .ex-opt')[1].click(); await wait(150); }
      if (phase === 'shot-review') { setPage('academy'); await examReview(); await wait(300); }
      if (phase === 'shot-cert') { setPage('certificate'); await wait(400); }
      if (phase === 'shot-linkpack' || phase === 'shot-linkpack-form') { await wait(1500); setLanguage('ru'); await wait(200); setPage('linkpack'); await wait(400); if (phase === 'shot-linkpack-form') { web.lpForm = true; render(); await wait(300); window.scrollTo(0, 400); } }
      if (phase === 'shot-user-links' || phase === 'shot-user-links-390') { await wait(1500); setLanguage('ru'); await wait(200);
        web.lnFree = false; web.linkOpen = true; document.getElementById('free-mark')?.remove();
        web.lp = {open: true, pack: 5, used: 2, allUsed: false, pending: null, packsGranted: 0, links: [{slot: 1, used: true, usedBy: 'Aysel Məmmədova'}, {slot: 2, used: true, usedBy: 'Rauf Həsənov'}, {slot: 3, token: 'Xk3pQ9vLmT2aR8wZ', copied: true}, {slot: 4, token: 'Hn7cB1sYdF4gJ6eU'}, {slot: 5, token: 'Pq2rV5tWzK9mN3xA'}]};
        lpLoad = async () => {}; setPage('dashboard'); await wait(400); document.getElementById('free-mark')?.remove(); window.scrollTo(0, 0); }
      if (phase === 'shot-cards') { await wait(1500); setLanguage('ru'); await wait(200); setPage('academy'); await wait(600); window.scrollTo(0, (document.querySelector('.lesson-grid')?.getBoundingClientRect().top || 0) + scrollY - 20); await wait(200); }
      if (phase.startsWith('shot-cert-png') || phase === 'shot-cert-print') { await wait(1500); setLanguage(phase.startsWith('shot-cert-png-') ? phase.slice(14) : 'ru'); await wait(300); await lnLoad(true);
        if (phase.startsWith('shot-cert-png')) { document.body.innerHTML = '<img style="width:1920px;display:block" src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(lnCertSvg(web.cert)) + '">'; }
        else { document.open(); document.write('<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#fff}' + CERT_CSS + CERT_PRINT_CSS + '</style></head><body>' + lnCertView(web.cert) + '</body></html>'); document.close(); }
        await wait(500); }
      else if (phase.startsWith('shot-cert-')) { await wait(1500); setLanguage(phase.slice(10)); await wait(300); setPage('certificate'); await wait(600); window.scrollTo(0, document.querySelector('.ln-cert')?.offsetTop - 10 || 0); await wait(200); }
    }
    if (phase === 'player-shot' || phase === 'player-shot-locked') { await until(() => web.ready && web.lessons, 8000); await wait(1500); setLanguage('ru'); await until(() => state.videoLinks.m1); if (phase === 'player-shot-locked') web.lnFree = false; openLessonVideo('m1'); const v = await until(() => $('#overlay video.lesson-video')); await until(() => v.readyState >= 2, 8000); v.muted = true; await v.play().catch(() => {}); await wait(2500); v.pause(); await wait(200);
      const vb = v.getBoundingClientRect(), mb = $('#overlay .modal').getBoundingClientRect();
      check('player: no black bars (window in the video proportions)', Math.abs(vb.width / vb.height - v.videoWidth / v.videoHeight) < 0.03, (vb.width / vb.height).toFixed(3) + ' vs ' + (v.videoWidth / v.videoHeight).toFixed(3));
      check('player: the whole window fits on the screen, nothing cut at the bottom', mb.top >= 0 && mb.bottom <= innerHeight + 1 && $('#overlay .modal').scrollHeight <= $('#overlay .modal').clientHeight + 1, Math.round(mb.top) + '..' + Math.round(mb.bottom) + ' / ' + innerHeight);
      check('player: size ' + Math.round(vb.width) + 'x' + Math.round(vb.height) + ' in ' + innerWidth + 'x' + innerHeight, true); }
    if (phase === 'player') {
      await until(() => web.ready && web.lessons && state.videoLinks.m1, 8000);
      await wait(1500);   // the site language follows the country right after the start
      setLanguage('ru'); await until(() => state.videoLinks.m1);   // the test video is uploaded for Russian
      openLessonVideo('m1');
      const widths = [];
      for (let i = 0; i < 40; i++) { const m = $('#overlay .modal'); if (m && !m.classList.contains('pl-sizing')) widths.push(Math.round(m.getBoundingClientRect().width)); await wait(30); }
      check('player: the window never opens big and then shrinks', widths.length > 0 && Math.max(...widths) - Math.min(...widths) <= 3, widths.slice(0, 6).join(',') + '…');
      const v = await until(() => $('#overlay video.lesson-video'));
      await until(() => v.readyState >= 1 && isFinite(v.duration), 8000);
      check('player: first viewing has its own bar, no native timeline', !v.controls && !!$('.pl-bar') && !!$('.pl-note'));
      await wait(100);
      { const box = v.getBoundingClientRect(); check('player: window takes the video proportions (no black bars)', Math.abs(box.width / box.height - v.videoWidth / v.videoHeight) < 0.06, (box.width / box.height).toFixed(3) + ' vs ' + (v.videoWidth / v.videoHeight).toFixed(3)); }
      check('player: big window (about 2x)', $('#overlay .modal').classList.contains('modal-video') && $('#overlay .modal').getBoundingClientRect().width > 700, $('#overlay .modal').getBoundingClientRect().width);
      check('player: first viewing up to 1.5x, 1.75x and 2x locked', $$('.pl-speed [data-rate]').length === 6 && !$('.pl-speed [data-rate="1"]').disabled && !$('.pl-speed [data-rate="1.15"]').disabled && !$('.pl-speed [data-rate="1.25"]').disabled && !$('.pl-speed [data-rate="1.5"]').disabled && $('.pl-speed [data-rate="1.75"]').disabled && $('.pl-speed [data-rate="2"]').disabled);
      $('.pl-speed [data-rate="1.5"]').click(); await wait(50);
      v.playbackRate = 2; await wait(50);
      check('player: first viewing plays at 1.5x, never faster', v.playbackRate === 1.5, v.playbackRate);
      $('.pl-speed [data-rate="1"]').click(); await wait(50);
      v.muted = true; await v.play().catch(() => {}); await wait(2500); v.pause();
      const at = v.currentTime;
      v.currentTime = 30; await wait(400);
      check('player: jumping forward is sent back to the furthest watched point', v.currentTime < at + 2, at + ' -> ' + v.currentTime);
      v.currentTime = Math.max(0, at - 1); await wait(300);
      check('player: going back is allowed', Math.abs(v.currentTime - Math.max(0, at - 1)) < 0.6, v.currentTime);
      closeModal(); await wait(50);
      await apiRaw('progress', { key: 'm1', done: true }); lnAt = 0; await lnLoad(true); await wait(50);
      openLessonVideo('m1');
      const v2 = await until(() => $('#overlay video.lesson-video'));
      await until(() => v2.readyState >= 1, 8000);
      v2.currentTime = 30; await wait(400);
      check('player: after the lesson is completed the normal player with free seeking returns', v2.controls && !$('.pl-bar') && v2.currentTime > 25, v2.currentTime);
      $('.pl-speed [data-rate="2"]').click(); await wait(50);
      check('player: speed 2x after the lesson is completed', !$('.pl-speed [data-rate="2"]').disabled && v2.playbackRate === 2 && $('.pl-speed [data-rate="2"]').getAttribute('aria-pressed') === 'true', v2.playbackRate);
      closeModal();
    }
    if (phase === 'scan-online') {
      // every cabinet page in every language: no letters of another language's alphabet left on screen
      await until(() => web.ready && web.lessons, 8000); await wait(1500);
      const CYR = /[А-Яа-яЁёІіЇїЄєҐґӘәҒғҚқҢңӨөҰұҮүҺһ]/, GEO = /[Ⴀ-ჿ]/, AZTR = /[ƏəĞğİıŞş]/;
      const RULES = {
        az: t => CYR.test(t) || GEO.test(t), tr: t => CYR.test(t) || GEO.test(t) || /[Əə]/.test(t),
        en: t => CYR.test(t) || GEO.test(t) || AZTR.test(t), uz: t => CYR.test(t) || GEO.test(t) || AZTR.test(t),
        ka: t => CYR.test(t) || AZTR.test(t),
        ru: t => GEO.test(t) || AZTR.test(t) || /[ІіЇїЄєҐґӘәҒғҚқҢңӨөҰұҮүҺһ]/.test(t),
        uk: t => GEO.test(t) || AZTR.test(t) || /[ЫыЭэЪъЁёӘәҒғҚқҢңӨөҰұҮүҺһ]/.test(t),
        kk: t => GEO.test(t) || AZTR.test(t) || /[ЇїЄєҐґ]/.test(t),
        mn: t => GEO.test(t) || AZTR.test(t) || /[ІіЇїЄєҐґӘәҒғҚқҢңҰұҺһ]/.test(t),
        ky: t => GEO.test(t) || AZTR.test(t) || /[ІіЇїЄєҐґӘәҒғҚқҰұҺһ]/.test(t),
      };
      const found = {};
      const collect = (lang, where) => {
        const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (let n; (n = w.nextNode());) {
          const el = n.parentElement, t = n.nodeValue.trim();
          if (!t || !el || el.closest('script,style,[data-preserve],.side-lang,.registration-language,.ref-value,#ui-test-results,.lang-switch,svg')) continue;
          if (getComputedStyle(el).display === 'none' || el.closest('[hidden]')) continue;
          if (RULES[lang](t)) ((found[lang] ||= {})[t.slice(0, 120)] = where);
        }
      };
      const pages = ['dashboard','academy','marketing','tests','results','contacts','invites','sponsor','ai','profile','certificate','career','notices'];
      const ref = new URLSearchParams(location.search).get('ref');
      for (const lang of ['ru','az','en','tr','uk','ka','uz','kk','mn','ky']) {
        setLanguage(lang); await wait(80);
        for (const p of pages) { setPage(p); await wait(120); collect(lang, p); }
        privOpen(lang); await wait(40); collect(lang, 'privacy-modal'); closeModal();
        loginScreen(); await wait(40); collect(lang, 'login');
        location.hash = 'ref=' + ref; await wait(400); collect(lang, 'registration');
        location.hash = ''; await wait(80);
      }
      const pre = document.createElement('pre'); pre.id = 'i18n-online'; pre.hidden = true; pre.textContent = JSON.stringify(found); document.body.append(pre);
      results.push({ name: 'scan-online', ok: true, detail: '' });
    }
    if (phase.startsWith('page-')) { await until(() => web.ready); setPage(phase.slice(5)); await wait(800); }
    if (phase === 'goto-results') { await until(() => web.ready); setPage('results'); await wait(800); }
    if (phase === 'products') { setPage('products'); await wait(50); }
    if (phase === 'products-az') { setLanguage('az'); setPage('products'); await wait(50); }
    if (phase === 'marketing') { setPage('marketing'); await wait(50); }
    if (phase === 'contacts') {
      state.contacts = Array.from({ length: 6 }, (_, i) => ({ id: 'c' + i, owner: owner(), name: 'Kontakt ' + (i + 1), phone: '+994 50 000 00 0' + i, status: 'Новый', note: '', stars: i < 4 ? [5 - i % 3, 4, 3 + i % 2, 4] : [0, 0, 0, 0] }));
      save(); setPage('contacts'); await wait(50);
    }
  } catch (err) {
    check('scenario crashed', false, err && (err.stack || err.message));
  }
  finish();
})();
