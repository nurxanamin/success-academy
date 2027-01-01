/* In-page scenario for the admin panel (served only with ACADEMY_TEST_MODE=1 and ?uitest=...). */
(async () => {
  const phase = new URLSearchParams(location.search).get('uitest');
  if (!phase) return;
  const results = [];
  let done = false;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const until = async (fn, ms = 8000) => { const end = Date.now() + ms; while (Date.now() < end) { try { const v = fn(); if (v) return v; } catch {} await wait(50); } return null; };
  const publish = () => {
    let pre = document.getElementById('ui-test-results');
    if (!pre) { pre = document.createElement('pre'); pre.id = 'ui-test-results'; pre.hidden = true; document.body.append(pre); }
    pre.textContent = JSON.stringify({ phase, results, done });
    if (window.parent !== window) window.parent.postMessage({ uitest: pre.textContent }, location.origin);
  };
  const check = (name, ok, detail = '') => { results.push({ name, ok: Boolean(ok), detail: String(detail).slice(0, 300) }); publish(); };
  window.confirm = () => true;
  const node = last => $$('#tree-g .node').find(g => g.querySelector('text').textContent.startsWith(last));
  const centre = el => { const r = el.getBoundingClientRect(); return { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, bubbles: true }; };

  try {
    if (phase === 'admin') {
      await until(() => $$('.stat').length === 4);
      check('overview: 4 stat cards', $$('.stat').filter(x => !x.closest('.ln-stats')).length === 4);
      check('overview: recent registrations list', await until(() => $$('#ov-body tr[data-member]').length >= 3));

      go('users');
      await until(() => $$('#u-body tbody tr').length);
      const head = $$('#u-body thead th').map(th => th.textContent).join('|');
      check('users: columns name, phone, e-mail, socials, inviter', /Ad soyad/.test(head) && /Telefon/.test(head) && /E-poçt/.test(head) && /Sosial/.test(head) && /Dəvət edən/.test(head), head);
      const yarpaq = $$('#u-body tbody tr').find(tr => tr.textContent.includes('Yarpaqov'));
      check('users: row shows email and inviter name', yarpaq && yarpaq.textContent.includes('yarpaqov@mail.az') && yarpaq.textContent.includes('Budaqov'), yarpaq?.textContent);
      $('#u-q').value = 'yarpaqov@mail'; $('#u-q').dispatchEvent(new Event('input'));
      check('users: search by e-mail', await until(() => $$('#u-body tbody tr').length === 1));

      go('tree');
      const total = await until(() => $$('#tree-g .node').length >= 5 && $$('#tree-g .node').length);
      check('tree: every participant drawn as a node', total === 5, total);
      check('tree: one edge per invitation', $$('#tree-g .edge').length === total - 1, $$('#tree-g .edge').length);
      const ty = el => +el.getAttribute('transform').match(/translate\(([-\d.]+),([-\d.]+)\)/)[2];
      const tx = el => +el.getAttribute('transform').match(/translate\(([-\d.]+),/)[1];
      check('tree: first person is the root (left, level 1)', node('Kökov').classList.contains('root') && tx(node('Kökov')) < tx(node('Budaqov')));
      check('tree: each level is its own column', tx(node('Budaqov')) < tx(node('Yarpaqov')) && tx(node('Budaqov')) === tx(node('İkinciov')));
      check('tree: level labels shown', $$('#tree-g .band-label').map(t => t.textContent).join(',') === 'Səviyyə 1,Səviyyə 2,Səviyyə 3', $$('#tree-g .band-label').map(t => t.textContent).join(','));
      node('Yarpaqov').dispatchEvent(new PointerEvent('pointermove', centre(node('Yarpaqov'))));
      check('hover: path from root is highlighted', $('#tree-g').classList.contains('focus') && ['Kökov','Budaqov','Yarpaqov'].every(n => node(n).classList.contains('on')) && !node('İkinciov').classList.contains('on')
        && $$('#tree-g .edge.on').length === 2);
      $('#t-v').click(); await wait(50);
      check('tree: top-down view: levels go down', ty(node('Kökov')) < ty(node('Budaqov')) && ty(node('Budaqov')) < ty(node('Yarpaqov')));
      $('#t-h').click(); await wait(50);
      check('tree: nodes do not overlap', new Set($$('#tree-g .node').map(g => tx(g) + ',' + ty(g))).size === total);

      // hover -> tooltip with info and who invited
      node('Yarpaqov').dispatchEvent(new PointerEvent('pointermove', centre(node('Yarpaqov'))));
      const tip = $('#tip');
      check('hover: tooltip visible', tip.style.display === 'block');
      check('hover: name, phone, e-mail, socials', /Yarpaqov/.test(tip.textContent) && /yarpaqov@mail\.az/.test(tip.textContent) && /TikTok/.test(tip.textContent) && /\+994/.test(tip.textContent), tip.textContent);
      check('hover: who invited (name + surname)', /Dəvət edən:\s*Budaqov Ad\d+/.test(tip.textContent), tip.textContent);

      // click -> detailed drawer
      node('Yarpaqov').dispatchEvent(new MouseEvent('click', centre(node('Yarpaqov'))));
      await until(() => $('#drawer.open') && !/Yüklənir/.test($('#drawer-title').textContent));
      const dr = $('#drawer').textContent;
      check('click: drawer opens with full details', /Yarpaqov/.test($('#drawer-title').textContent) && /yarpaqov@mail\.az/.test(dr) && /WhatsApp/.test(dr) && /Telegram/.test(dr), $('#drawer-title').textContent);
      check('click: invitation chain shown', $$('.crumbs').length && /Kökov.*›.*Budaqov.*›.*Yarpaqov/s.test($('.crumbs').textContent), $('.crumbs')?.textContent);
      $('#m-note').value = 'Brauzer sınağı qeydi'; $('#m-note-save').click(); await wait(300);
      $("#m-block").click(); check("dialogs: blocking asks in the panel window", await until(() => $(".ask-box"))); $(".ask-box [data-a=\"1\"]").click();
      check('drawer: block from panel', await until(() => $('#m-unblock')));
      $('#m-unblock').click();
      check('drawer: unblock', await until(() => $('#m-block')));
      closeDrawer();

      // collapse / expand a branch
      const budaqToggle = node('Budaqov').querySelector('[data-toggle]');
      budaqToggle.dispatchEvent(new MouseEvent('click', centre(budaqToggle)));
      await wait(50);
      check('tree: branch collapses', !node('Yarpaqov') && $$('#tree-g .node').length === total - 1);
      check('tree: collapsed branch shows team size (+1)', node('Budaqov').querySelector('[data-toggle] text').textContent === '+1');
      const t2 = node('Budaqov').querySelector('[data-toggle]');
      t2.dispatchEvent(new MouseEvent('click', centre(t2)));
      await wait(50);
      check('tree: branch expands again', !!node('Yarpaqov'));

      // search
      $('#t-q').value = 'İkinci'; $('#t-q').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
      await wait(50);
      check('tree: search selects the node', node('İkinciov').classList.contains('sel'));

      go('users'); await until(() => $('[data-quick-block]'));
      check('users: one-button block in the list (not for the owner)', $$('[data-quick-block]').length >= 1 && $$('.users-table tbody tr').filter(r => /təşkilatçı|организатор|organizer/i.test(r.textContent)).every(r => !r.querySelector('[data-quick-block]')));
      go('overview'); 
      check('overview: learning, countries and top-sponsor charts', !!(await until(() => $('#ov-charts .hb'))) && /Sertifikat|Сертификат|Certified/.test($('#ov-charts').textContent));
      go('newregs'); await until(() => $('#nr-body .nr-item'));
      check('new registrations: list with country, sponsor and contacts', $$('#nr-body .nr-item').length >= 3 && !!$('#nr-body .nr-item [data-member]'));
      check('new registrations: the bell badge clears after viewing', !!(await until(() => $('#nr-tab-badge')?.hidden)));
      { const before = document.documentElement.dataset.theme; $('.side-foot [data-theme-toggle]').click(); await wait(20);
        check('theme: day / night switch in the admin panel', document.documentElement.dataset.theme !== before && getComputedStyle(document.body).backgroundColor !== '' && !!$('.side-foot .logout'));
        $('.side-foot [data-theme-toggle]').click(); await wait(20); }
      setLang('ru'); await wait(30); check('theme: switch label follows the panel language', /режим/.test($('.side-foot [data-theme-toggle]').textContent), $('.side-foot [data-theme-toggle]').textContent); setLang('az'); await wait(30);
      { const side = document.querySelector('aside'), foot = document.querySelector('.side-foot');
        if (getComputedStyle(side).position === 'sticky') { side.scrollTop = side.scrollHeight; await wait(30); const fr = foot.getBoundingClientRect(), sr = side.getBoundingClientRect();
          check('sidebar: scrolls by itself, the bottom links (theme, Academy site, sign out) are reachable', getComputedStyle(side).overflowY === 'auto' && fr.bottom <= sr.bottom + 1 && fr.top >= sr.top - 1, Math.round(fr.bottom) + ' / ' + Math.round(sr.bottom)); side.scrollTop = 0; } }
      go('newregs'); await until(() => $('[data-nr-tab="exams"]'));
      $('[data-nr-tab="exams"]').click(); await until(() => $('.ex-item') || $('#nr-body .empty'));
      check('notifications: exam results tab with score, level, sponsor and contacts', !!$('.ex-item') && /\d+ \/ 30/.test($('.ex-item .ex-score').textContent) && !!$('.ex-item .ex-sponsor') && !!$('.ex-item [data-member]'), $('#nr-body').textContent.slice(0, 160));
      $('.ex-item [data-ex-answers]').click(); await until(() => $('.ex-qa li'));
      check('notifications: the answers of the attempt question by question', $('.ex-qa').children.length === 30);
      $('[data-nr-tab="regs"]').click(); await until(() => $('.nr-item:not(.ex-item)'));
      check('notifications: the registrations tab is still there', !!$('.nr-item:not(.ex-item)'));
      go('linkpacks'); await until(() => $('#lp-requests h2') && $('#lp-search'));
      check('link packs section: requests list and member search', !!$('#lp-requests h2') && !!$('#lp-search input[name=q]'));
      go('profile'); await until(() => $('#op-form'));
      check('profile: organiser data and the referral link in the admin panel', !!(await until(() => /#ref=/.test($('#op-link')?.value || ''))) && $('#op-form [name=lastName]').value.length > 0);
      go('account'); await until(() => $('#acc-form'));
      check('account: own password form', !!$('#acc-form [name=current]') && !!$('#acc-form [name=password2]'));
      go('invites');
      check('invites: the test cabinet link (unlimited) shows how many joined', await until(() => $$('#i-body .chip.permanent').length >= 1 && /\d/.test($('#i-body td[data-label="Qoşulan"] b')?.textContent || '')));

      go('lessons');
      await until(() => $$('.lesson').length);
      check('lessons: 3 invitation videos + 33 lessons + the exam + 6 technical slots listed', $$('.lesson').length === 43 && !!$('.reels-head') && !!$('[data-up-video="r3"]'), $$('.lesson').length);
      check('lessons: test steps need no video', $$('.lesson')[3].textContent.includes('video tələb olunmur'));
      check('lessons: uploaded material visible', /Təqdimat\.pdf/.test($('#l-body').textContent));
      check('lessons: uploads wait as drafts (explained at the top)', !!$('.draft-note') && !$('.draft-bar'));
      { const blocks = $$('#l-body > .lesson, #l-body > .exam-head, #l-body > .tech-head'), iExam = blocks.indexOf($('.exam-head')), iM27 = blocks.indexOf($('[data-up-video="m27"]')?.closest('.lesson'));
        check('lessons: the exam block sits between module 27 and the technical knowledge', iExam > iM27 && iExam < blocks.indexOf($('.tech-head:not(.reels-head)')) && !!$('.exam-block [data-up-cover="exam"]') && /\/img\/exam\/\w\w\.jpg$/.test($('.exam-block .cover-thumb img')?.src || ''), iM27 + ' / ' + iExam);
        await until(() => $('.exam-nums')); $('[data-exam-toggle]').click(); await until(() => $$('.exam-qs > li').length);
        check('lessons: the exam questions with the correct answers', $$('.exam-qs > li').length === 30 && $$('.exam-qs li.ok').length === 30 && /26/.test($('.exam-nums').textContent));
        $('[data-exam-toggle]').click(); await wait(30); }
      { const bax = $('[data-video-del="m3"]')?.parentElement.querySelector('a.btn'); bax?.scrollIntoView({block: 'center'}); await wait(30);
        const r = bax?.getBoundingClientRect(), top = r && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        check('lessons: the "view" button of an uploaded video is clickable', !!bax && /\/media\//.test(bax.getAttribute('href')) && bax.target === '_blank' && !!top && (top === bax || bax.contains(top)), top ? top.outerHTML.slice(0, 160) : 'no button'); }
      { $('[data-video-del="m3"]').parentElement.querySelector('[data-play]').click(); await wait(60);
        check('lessons: "view" plays the video inside the admin panel', /\/media\//.test($('#vplay video')?.getAttribute('src') || ''));
        $('#vplay [data-vclose]').click(); await wait(30); check('lessons: the video window closes', !$('#vplay')); }
      // covers are per content language: the Russian cover shows as the fallback in UK, and can be replaced in RU
      $('.clang-btn[data-clang="uk"]').click(); await wait(30);
      check('lessons: cover preview (Russian fallback in UK)', !!$('[data-up-cover="m2"]') && /\/media\//.test($('[data-up-cover="m2"]').closest('.lesson').querySelector('.cover-thumb img')?.src || '') && !$('[data-cover-del="m2"]') && /RU/.test($('[data-up-cover="m2"]').closest('.lesson').textContent));
      $('.clang-btn[data-clang="ru"]').click(); await wait(30);
      setLang('ru'); await wait(150);
      check('lessons: RU cover has replace and delete', !!$('[data-cover-del="m2"]') && /RU/.test($('.cover-label').textContent));
      setLang('az'); await wait(150);
      check('lessons: cover upload offered for a lesson without cover', !!$('[data-up-cover="m9"]') && !$('[data-cover-del="m9"]'));
      { let calls = 0; window.confirm = () => { calls++; return true; };
        const pending = askConfirm('Örtük silinsin?'); await wait(10);
        check('dialogs: the panel asks in its own window, not the browser confirm()', calls === 0 && !!$('.ask-box') && /Örtük|Обложк|cover|Kapak|ყდა/i.test($('.ask-box').textContent));
        $('.ask-box [data-a="0"]').click(); check('dialogs: cancel answers no and closes', (await pending) === false && !$('.ask-box'));
        const yes = askConfirm('x'); await wait(10); $('.ask-box [data-a="1"]').click();
        check('dialogs: confirm answers yes', (await yes) === true); window.confirm = () => true; }
      go('notices'); await until(() => $('#nt-form'));
      check('notices: admin section with message, picture and recipients', !!$('#nt-text') && !!$('#nt-file') && !!$('input[name="nt-aud"][value="all"]:checked'));
      $('input[name="nt-aud"][value="selected"]').click(); await wait(10);
      check('notices: choosing members shows the search', !$('#nt-pick').hidden);
      $('input[name="nt-aud"][value="all"]').click(); await until(() => $('#nt-list') && !/Yüklənir|Загрузка/.test($('#nt-list').textContent));
      check('notices: sent list loads', !$('#nt-list .err')); go('lessons'); await until(() => $('#l-body'));
      go('lessons'); await until(() => $('.clang-bar'));
      check('lessons: technical knowledge block with 6 upload slots', !!$('.tech-head') && ['t1','t2','t3','t4','t5','t6'].every(k => $('[data-up-mat="'+k+'"]')));
      check('lessons: content language switch with 10 languages', $$('.clang-btn').length === 10 && !!$('.clang-btn.on'));
      $('.clang-btn[data-clang="kk"]').click(); await wait(20);
      check('lessons: uploads go to the chosen language', $('.clang-btn.on')?.dataset.clang === 'kk' && /KK/.test($('[data-up-mat]')?.closest('label')?.textContent || ''));
      $('.clang-btn[data-clang="ru"]').click(); await wait(10);
      go('billing'); await until(() => $('#bl-on'));
      check('billing: payments section, off by default, subscriptions list', !$('#bl-on').checked && !!$('#bl-price') && !!$('#bl-list .users-table, #bl-list .empty'));
      go('lessons'); await until(() => $('#l-body'));
      // languages
      check('lang: 10 buttons, AZ by default', $$('[data-lang]').length === 10 && $('[data-lang="az"]').getAttribute('aria-pressed') === 'true');
      setLang('ru'); await wait(150);
      check('lang RU: menu and page title', $('.nav button[data-view="lessons"]').textContent.includes('Уроки и материалы') && $('h1').textContent === 'Уроки и материалы' && $('.brand b').textContent === 'Панель администратора', $('h1').textContent);
      check('lang RU: module titles and cover button', /Сила сетевого маркетинга/.test($('#l-body').textContent) && /Заменить обложку/.test($('#l-body').textContent));
      check('lang RU: placeholders translated', $('#url-m2').getAttribute('placeholder').includes('и т. д.'));
      setLang('en'); await wait(150);
      go('users'); await until(() => $('#u-body .users-table') || $('#u-body .empty'));
      check('lang EN: users page', $('h1').textContent === 'Users' && $('#u-q').getAttribute('placeholder').startsWith('Name, phone'));
      setLang('tr'); await wait(150);
      check('lang TR: overview menu', $('.nav button[data-view="overview"]').textContent.includes('Genel bakış'));
      setLang('uk'); await wait(150);
      check('lang UK: menu and brand', $('.nav button[data-view="overview"]').textContent.includes('Огляд') && $('.brand b').textContent === 'Панель адміністратора', $('.brand b').textContent);
      {
        // Every section in Ukrainian and Georgian: no text left in another language (user data is marked data-raw).
        const left = [];
        const scanLang = async (lang, bad) => {
          for (const v of $$('.nav button[data-view]').map(b => b.dataset.view)) {
            go(v); await wait(700);
            const w = document.createTreeWalker($('main') || document.body, NodeFilter.SHOW_TEXT);
            while (w.nextNode()) { const n = w.currentNode, t = n.nodeValue.trim(); if (t && bad.test(t) && !/Ad\d+|\.pdf$/.test(t) && !n.parentElement.closest('[data-raw],script,style,textarea,select,option')) left.push(lang + ' ' + v + ': ' + t); }
            for (const el of ($('main') || document.body).querySelectorAll('[placeholder]')) if (bad.test(el.placeholder) && !el.closest('[data-raw]')) left.push(lang + ' ' + v + ' @placeholder: ' + el.placeholder);
          }
        };
        await scanLang('uk', /[əğışçöüƏĞİŞÇÖÜЫыЭэЪъЁё]/);
        setLang('ka'); await wait(150);
        check('lang KA: menu and brand', $('.nav button[data-view="overview"]').textContent.includes('მიმოხილვა') && $('.brand b').textContent === 'ადმინისტრატორის პანელი', $('.brand b').textContent);
        await scanLang('ka', /[əğışçöüƏĞİŞÇÖÜА-Яа-яЁёІіЇїЄє]/);
        check('lang UK + KA: every section translated', left.length === 0, [...new Set(left)].slice(0, 40).join(' | '));
      }
      go('users'); await until(() => $('#u-body .users-table') || $('#u-body .empty'));
      setLang('az'); await wait(150);
      check('lang AZ restored', $('h1').textContent === 'İstifadəçilər' && $('.nav button[data-view="lessons"]').textContent.includes('Dərslər və materiallar'));
      go('sponsor'); await until(() => $('#kb-list table') && $('#kb-questions .q-item'));
      check('sponsor admin: lecture listed in the knowledge base', /Лекция 2/.test($('#kb-list').textContent));
      check('sponsor admin: member questions logged, unanswered marked', /Какая погода в Баку/.test($('#kb-questions').textContent) && !!$('#kb-questions .q-item.open') && !!$('#kb-questions .q-item.ok'));
      check('sponsor admin: pending badge on the menu', $('.nav button[data-view="sponsor"] .nav-badge')?.textContent === '1');
      $('#kb-filter').value = '1'; $('#kb-filter').dispatchEvent(new Event('change'));
      await until(() => !/список контактов/.test($('#kb-questions').textContent));
      check('sponsor admin: filter shows only unanswered', $$('#kb-questions .q-item').length === 1);
      $('#kb-questions [data-q-dismiss]').click();
      await until(() => $('#kb-questions .q-item.closed'));
      check('sponsor admin: closed without reply, badge goes out', !$('#kb-questions textarea[data-reply-for]') && $('.nav-badge')?.hidden === true);
      $('#kb-questions [data-q-reopen]').click();
      await until(() => $('#kb-questions textarea[data-reply-for]'));
      check('sponsor admin: reopened, badge back', $('.nav button[data-view="sponsor"] .nav-badge')?.textContent === '1' && !!$('#kb-questions .q-item.open'));
      $('#kb-questions textarea[data-reply-for]').value = 'Погоду не подскажу, но по бизнесу помогу.';
      $('#kb-questions form[data-reply-form]').requestSubmit();
      await until(() => $('#kb-questions .q-item.replied'));
      check('sponsor admin: reply sent and shown, badge cleared', /Погоду не подскажу/.test($('#kb-questions .q-reply')?.textContent || '') && $('.nav-badge')?.hidden === true);
      $('#kb-filter').value = ''; $('#kb-filter').dispatchEvent(new Event('change'));
      $('#kb-q').value = 'список контактов'; $('#kb-try').requestSubmit();
      await until(() => $('#kb-try-out .kb-answer'));
      check('sponsor admin: test question answered', /Запишите всех знакомых/.test($('#kb-try-out').textContent), $('#kb-try-out').textContent);
      $('[data-kb-view]').click(); await until(() => $('#drawer .kb-chunk'));
      check('sponsor admin: document fragments viewable', /Как составить список контактов\?/.test($('#drawer').textContent));
      document.querySelector('#drawer [data-close]')?.click();
      setLang('ru'); await wait(150);
      check('sponsor admin RU', $('h1').textContent === 'Виртуальный спонсор' && /База знаний/.test($('#main').textContent) && /Вопросы участников/.test($('#main').textContent));
      setLang('az'); await wait(100);
    }
    if (phase.startsWith('measure-')) {
      go(phase.slice(8)); await wait(600);
      const de = document.documentElement;
      check('no horizontal page scroll (' + phase + ')', de.scrollWidth <= de.clientWidth, de.scrollWidth + ' > ' + de.clientWidth);
    }
    if (phase === 'tests') {
      go('tests');
      const row = await until(() => $$('#r-body tbody tr').find(tr => tr.textContent.includes('Namizəd Onlayn')));
      check('admin: test result listed with sender', row && /16 \/ 16/.test(row.textContent) && /Brauzerov/.test(row.textContent), row?.textContent);
      row.click();
      await until(() => $('#drawer.open .qa'));
      check('admin: report with 4 answers and points', $$('#drawer .qa').length === 4 && $$('#drawer .pts').every(p => p.textContent === '4 bal'), $$('#drawer .pts').map(p => p.textContent).join(','));
      check('admin: answers shown in Azerbaijani when available', /[əğıöüşç]/i.test($('#drawer .qa .q').textContent), $('#drawer .qa .q').textContent);
      check('admin: print / PDF button', !!$('#r-print'));
    }
    if (phase === 'structure') {
      go('tree'); await until(() => $$('#tree-g .node').length >= 3);
      const bnode = node('Budaqov');
      check('tree: node is filled with the site colour as far as the member got', !!bnode.querySelector('.pfill .box-fill') && Math.abs(+bnode.querySelector('clipPath rect').getAttribute('width') - NODE_W * 16 / 31) < 1 && !!bnode.querySelector('.pfill text.w'));
      check('tree: no fill for a member who has not started', !node('İkinciov').querySelector('.pfill'));
      $('#t-s').click(); await wait(50);
      check('structure: third view next to left-right and top-down', $('#t-s').getAttribute('aria-pressed') === 'true' && getComputedStyle($('#tree-view')).display === 'none' && getComputedStyle($('#t-struct')).display !== 'none' && getComputedStyle($('#t-fit')).display === 'none');
      const roots = $$('#t-struct .st-node');
      check('structure: organiser first with level, sponsor and training bar', roots.length >= 1 && /Kökov/.test(roots[0].textContent) && !!roots[0].querySelector('.st-bar'));
      const tog = $('#t-struct [data-st-toggle]');
      if (!$$('#t-struct .st-node').some(n => /Budaqov/.test(n.textContent))) { tog.click(); await wait(30); }
      const bud = $$('#t-struct .st-node').find(n => /Budaqov/.test(n.textContent));
      check('structure: invitees in registration order with their progress', !!bud && /16 \/ 31/.test(bud.textContent) && bud.querySelector('.st-bar i').style.width === '52%');
      const yar = () => $$('#t-struct .st-node').some(n => /Yarpaqov/.test(n.textContent));
      const budTog = () => $$('#t-struct .st-node').find(n => /Budaqov/.test(n.textContent)).querySelector('[data-st-toggle]');
      if (yar()) { budTog().click(); await wait(30); }
      check('structure: a branch closes', !yar());
      budTog().click(); await wait(30);
      check('structure: branch opens the next level', yar());
      bud.querySelector('.st-name') ? $$('#t-struct .st-node').find(n => /Budaqov/.test(n.textContent)).querySelector('.st-name').click() : null;
      check('structure: a name opens the member card', !!(await until(() => $('#drawer.open'))));
      closeDrawer(); $('#t-h').click(); await wait(30);
    }
    if (phase === 'struct-shot') { go('tree'); await until(() => $$('#tree-g .node').length); $('#t-s').click(); app.tree.nodes.forEach(n=>app.treeOpen.add(n.id)); drawStruct(); await wait(100); }
    if (phase === 'newregs-shot') { go('newregs'); await until(() => $('#nr-body .nr-item')); await wait(100); }
    if (phase === 'training-admin') {
      const b0 = await until(() => $('#tr-badge') && !$('#tr-badge').hidden && $('#tr-badge').textContent, 4000);
      check('training admin: a new request shows a red count on the menu', b0 === '1', String(b0));
      go('training');
      const row = await until(() => $('#tr-body .tr-pair'));
      check('training admin: candidate shown with the sponsor, sponsor not applied', !!row && /Ali/.test(row.textContent) && !!row.querySelector('.chip.revoked') && row.classList.contains('miss') && /\+994 50 000 00 01/.test(row.textContent), row?.textContent.slice(0, 300));
      check('training admin: the candidate\'s training languages by priority', /1\. RU · 2\. AZ/.test(row.querySelector('.tr-langs-adm')?.textContent || ''), row.querySelector('.tr-langs-adm')?.textContent);
      check('training admin: WhatsApp link to the candidate and to the sponsor', $$('#tr-body .tr-pair a[href^="https://wa.me/"]').length >= 2);
      check('training admin: the new request is marked, opening the section clears the count', !!row.querySelector('.nr-chip') && !!(await until(() => $('#tr-badge').hidden, 3000)), $('#tr-badge')?.outerHTML);
      setLang('ru'); await wait(150);
      check('training admin: translated', /Заявки на обучение/.test($('h1').textContent) && /Не подал заявку/.test($('#tr-body').textContent), $('h1').textContent);
      setLang('az'); await wait(100);
      document.documentElement.dataset.theme = 'dark'; await wait(50);
      { const st = getComputedStyle($('.tr-stats > span')), card = getComputedStyle($('.tr-pair'));
        check('training admin: counters and cards readable in the dark theme', st.backgroundColor !== st.color && st.backgroundColor !== 'rgb(255, 255, 255)' && card.backgroundColor !== card.color, st.backgroundColor + ' / ' + st.color); }
      document.documentElement.dataset.theme = '';
    }
    if (phase === 'career-admin') {
      openMember(1);
      const g = await until(() => $$('.cr-admin [data-rank]').length === 11);
      check('career admin: 11 ranks in the member card', g, $$('.cr-admin [data-rank]').length);
      $('.cr-admin [data-rank="3"]').click();
      const on = await until(() => $('.cr-admin [data-rank="3"].on'));
      check('career admin: a tick gives the certificate', on && /C03-/.test(on.title), on?.title);
      check('career admin: the ranks below are ticked too', !!$('.cr-admin [data-rank="1"].on') && !!$('.cr-admin [data-rank="2"].on') && !$('.cr-admin [data-rank="4"].on'));
      $('.cr-admin [data-rank="3"]').click();
      (await until(() => $('.ask-back [data-a="1"]')))?.click();
      const off = await until(() => $('.cr-admin [data-rank="3"]:not(.on)'));
      check('career admin: removing the tick (after confirm) deletes it', !!off);
      setLang('ru'); await wait(200);
      check('career admin: translated', /Карьерный статус/.test($('#drawer').textContent), $('#drawer h2')?.textContent);
    }
    if (phase === 'drawer-first') { go('users'); await until(() => $('[data-quick-block]')); openMember(+$('[data-quick-block]').dataset.quickBlock); await until(() => $('.steps-grid')); $('#drawer details').open = true; await wait(100); }
    if (phase === 'dark-shot') { document.documentElement.dataset.theme = 'dark'; go('overview'); await until(() => $('#ov-charts .hb')); await wait(150); }
    if (phase === 'dark-tree') { document.documentElement.dataset.theme = 'dark'; go('tree'); await until(() => $$('#tree-g .node').length); await wait(150); }
    if (phase === 'users-shot') { setLang('ru'); go('users'); await until(() => $('[data-quick-block]')); await wait(150); }
    if (phase === 'scan-admin') {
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
          if (!t || !el || el.closest('script,style,.lang-switch,#ui-test-results,textarea,.clang-btn span,#drawer:not(.open)')) continue;
          if (el.closest('[hidden]') || (el.closest('svg') ? false : getComputedStyle(el).display === 'none')) continue;
          if (RULES[lang](t)) ((found[lang] ||= {})[t.slice(0, 120)] = where);
        }
        for (const el of document.querySelectorAll('[placeholder],[title],[aria-label]')) if (!el.closest('.clang-btn,#drawer:not(.open)')) for (const at of ['placeholder','title','aria-label']) {
          const v = el.getAttribute(at); if (v && RULES[lang](v)) ((found[lang] ||= {})['@' + at + ': ' + v.slice(0, 100)] = where);
        }
      };
      const views = ['overview','newregs','users','tree','invites','tests','lessons','sponsor','notices','billing','profile','account'];
      for (const lang of ['ru','az','en','tr','uk','ka','uz','kk','mn','ky']) {
        setLang(lang); await wait(80);
        for (const v of views) { go(v); await wait(500); collect(lang, v); }
        go('users'); await until(() => $('[data-quick-block]')); openMember(+$('[data-quick-block]').dataset.quickBlock); await until(() => $('.steps-grid')); await wait(150); collect(lang, 'member-card'); closeDrawer();
      }
      setLang('az');
      const pre = document.createElement('pre'); pre.id = 'i18n-admin'; pre.hidden = true; pre.textContent = JSON.stringify(found); document.body.append(pre);
      results.push({ name: 'scan-admin', ok: true, detail: '' });
    }
    if (phase === 'profile-shot') { setLang('ru'); go('profile'); await until(() => /#ref=/.test($('#op-link')?.value || '')); await wait(100); }
    if (phase === 'tree-shot') { go('tree'); await until(() => $$('#tree-g .node').length >= 5); await wait(200); fitTree();
      node('Yarpaqov')?.dispatchEvent(new PointerEvent('pointermove', centre(node('Yarpaqov')))); }
    if (phase === 'tree-all') { go('tree'); await until(() => $$('#tree-g .node').length); $('#t-expand').click(); await wait(100); }
    if (phase === 'tree-v') { go('tree'); await until(() => $$('#tree-g .node').length); $('#t-v').click(); await wait(100); }
    if (phase === 'tree-hover') { go('tree'); await until(() => $$('#tree-g .node').length); await wait(100);
      const deep = $$('#tree-g .node').at(-3); deep.dispatchEvent(new PointerEvent('pointermove', centre(deep))); }
    if (phase === 'drawer-shot') { go('tree'); await until(() => $$('#tree-g .node').length >= 5); fitTree(); openMember(+node('Budaqov').dataset.node); await until(() => $('.crumbs')); }
    if (phase === 'lessons-shot') { go('lessons'); await until(() => $$('.lesson').length); }
    if (phase === 'member1-shot') { setLang('ru'); openMember(1); await until(() => $$('.cr-admin [data-rank]').length === 11); await wait(200); $('.cr-admin').scrollIntoView(); }
    if (phase === 'sponsor-shot') { go('sponsor'); await until(() => $('#kb-questions .q-item')); await wait(300); }
  } catch (err) {
    check('scenario crashed', false, err && (err.stack || err.message));
  }
  done = true; publish();
})();
