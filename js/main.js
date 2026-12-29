(function boot() {
  'use strict';
  const $ = (q, r = document) => r.querySelector(q),
    all = (q, r = document) => [...r.querySelectorAll(q)];
  const { projects, notes, skillDownload, github, channel } = window.benny;
  const home = $('#home'),
    view = $('#view'),
    header = $('#header'),
    menu = $('#menu'),
    reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const number = (n) => String(n).padStart(2, '0'),
    icon = (name = 'out', cl = '') =>
      `<svg viewBox="0 0 24 24" aria-hidden="true" class="${cl}"><use href="#${name}"/></svg>`;
  const label = (text) => `<span class="label">${text}</span>`;
  const back = (hash, title) => `<a class="back link" href="#${hash}">${icon('right', 'up')} ${title}</a>`;
  const heading = (en, title, n = '') =>
    `<div class="heading">${label(en)}<h1>${title}${n ? `<sup>${number(n)}</sup>` : ''}</h1></div>`;
  const byId = (arr, id) => arr.find((x) => x.id === id);
  const thumb = (p, i = 0) => `assets/cases/${p.id}${i ? i + 1 : ''}.jpg`;
  const live = (p, cls = 'btn primary') =>
    p.demo === false
      ? ''
      : `<a href="${p.demoUrl}" target="_blank" rel="noopener" class="${cls}" aria-label="${p.demoLabel} · ${p.name}（新窗口）">${p.demoLabel || '立即体验'} ${icon()}</a>`;
  const preview = window.caseCover;
  function projectName(p) {
    if (!p.brandIcon || !p.name.includes(' ')) return p.name;
    const [cn, ...rest] = p.name.split(' ');
    const en = rest.join(' ');
    return cn + ' <span class="wordmark" lang="en">' + en + '</span>';
  }
  let motion = !reduced.matches;
  // Deep links to a case, article or tool should not download the entire home gallery.
  let gallery, portal;
  function ensureHome() {
    if (gallery) return;
    gallery = window.projectGallery($('.fly'), { projects, icon, preview, projectName });
    portal = window.portalScene();
    window.projectLight($('#homeProjects .thread'));
  }
  let stopArchiveLight;
  let planet = null;
  let observePlanet;
  function applyMotion() {
    document.body.classList.toggle('noMotion', !motion);
    portal?.set(!home.hidden);
    planet?.pause(!motion);
    gallery?.enable(!home.hidden, motion);
  }
  reduced.onchange = () => {
    motion = !reduced.matches;
    if (!home.hidden) {
      const stage = $('#tunnel').dataset.stage;
      const start = $('#homeProjects').offsetTop;
      const atTop = stage ? stage === 'intro' : scrollY < start * .5;
      const beyond = Math.max(0, scrollY-start);
      portal.prepare(motion);
      window.scrollTo(0, atTop ? 0 : $('#homeProjects').offsetTop + beyond);
    }
    applyMotion();
  };
  $('#year').textContent = new Date().getFullYear();
  function nav(open) {
    header.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
    if (open) $('#nav a').focus({ preventScroll: true });
  }
  menu.onclick = () => nav(!header.classList.contains('open'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('open')) {
      nav(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', (e) => {
    if (!header.contains(e.target)) nav(false);
  });
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) nav(false);
  });
  let timer;
  function notice(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('visible');
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove('visible'), 2250);
  }
  async function copy(text, message = '已复制') {
    try {
      await navigator.clipboard.writeText(text);
      notice(message);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      el.style.cssText = 'position:fixed;top:0;left:-5000px';
      document.body.appendChild(el);
      el.select();
      const ok = document.execCommand('copy');
      el.remove();
      if (ok) notice(message);
      else window.prompt('请手动复制', text);
    }
  }
  const filters = ['全部', ...new Set(projects.map((p) => p.type))];
  function library(container) {
    let group = filters.includes(history.state?.filter) ? history.state.filter : filters[0];
    container.innerHTML = `<div class="libraryHead">
      <div class="archiveArt" aria-hidden="true"><canvas class="thread"></canvas></div>
      ${heading('Projects', '项目库', projects.length)}
      <div class="filter" role="group" aria-label="项目分类">${filters
        .map((f, i) => `<button data-filter="${i}" aria-pressed="${f === group}">${f}</button>`)
        .join('')}</div>
      </div>
      <div class="collection">${projects
        .map(
          (p, i) => `<article class="edition" style="--light:${p.light || p.color}" data-type="${p.type}">
          <a data-work="${p.id}" class="coverLink" href="#projects/${p.id}" aria-labelledby="name-${p.id}" aria-describedby="desc-${p.id}">
            <span class="edNo" aria-hidden="true">${number(i + 1)}</span>
            <h2 id="name-${p.id}">${projectName(p)}</h2>
            <div class="edCopy">
              <span class="edTag">${p.tag}</span>
              <p id="desc-${p.id}">${p.caption}</p>
            </div>
            <div class="still" aria-hidden="true"><case-figure class="poster" data-motif="${p.figure}"></case-figure></div>
            ${icon()}
          </a>
        </article>`,
        )
        .join('')}
      </div>`;
    stopArchiveLight = window.projectLight($('.archiveArt .thread', container), true);
    const buttons = all('[data-filter]', container);
    const cards = all('.edition', container);
    function showGroup() {
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(filters[i] === group)));
      cards.forEach((card) => {
        card.hidden = group !== filters[0] && card.dataset.type !== group;
      });
    }
    buttons.forEach((b, i) => {
      b.onclick = () => {
        if (filters[i] === group) return;
        group = filters[i];
        history.replaceState({ ...history.state, filter: group }, '');
        showGroup();
        if (motion) {
          $('.collection', container).animate([{ opacity: 0.55 }, { opacity: 1 }], {
            duration: 170,
            easing: 'ease-out',
          });
        }
      };
    });
    showGroup();
  }
  function caseView(p) {
    const next = projects[(projects.indexOf(p) + 1) % projects.length];
    const returnLink = history.state?.fromCards
      ? back('homeProjects', '返回项目选择')
      : back('projects', '返回项目库');
    view.innerHTML = `${returnLink}<article class="case" style="--tone:${p.color}">
    <div class="caseTop"><div class="caseCopy">${label(p.tag + (p.version ? '　/　案例版本 ' + p.version : ''))}<h1 class="${p.brandIcon ? 'branded' : ''}" style="--title-chars:${p.name.length}">${p.brandIcon ? `<img class="appSymbol" src="${p.brandIcon}" alt="">` : ''}${projectName(p)}</h1><h2>${p.question}</h2><p>${p.story || p.text}</p>
    <div class="actions">${p.demo === false ? `<button class="btn primary inspect">浏览操作过程 ${icon('right')}</button>` : live(p)}
    ${p.video ? `<button class="link playCase">${icon('play')} 播放演示</button>` : ''}</div></div>
    <div class="caseStage" aria-label="产品操作画面"><div class="strip">${p.path.map(([head], i) => `<button class="slide" type="button" aria-label="放大查看${head}"><img draggable="false" src="${thumb(p, i)}" alt="${p.name} · ${head}"></button>`).join('')}</div>
    <div class="stageCtl"><button class="link inspect">放大查看 ${icon()}</button><button class="circle" data-step="-1" aria-label="上一步">${icon('right', 'up')}</button><small><b id="at">01</b>　/　${number(p.path.length)}</small><button class="circle" data-step="1" aria-label="下一步">${icon('right')}</button></div></div>
    </div><div class="steps">${p.path.map(([title, txt], i) => `<button data-stage="${i}" aria-pressed="${i === 0}"><span class="num">${number(i + 1)}</span><strong>${title}</strong><span>${txt}</span></button>`).join('')}</div>
    <div class="scope"><div><h3>${p.id === 'traceeval' ? '回看模拟案例' : '亲自试一遍'}</h3><p>${p.action}</p><small>${p.note}</small></div>${live(p, 'btn')}</div>
    <a class="next" href="#projects/${next.id}"><small>下一个项目</small> ${next.name} ${icon('right')}</a>
    <dialog class="viewer" aria-label="${p.name}产品演示">
      <button class="circle exitViewer" aria-label="关闭演示">${icon('close')}</button>
      <div class="viewerMedia"></div>
      <div class="viewerBar"><button class="circle" data-show="-1" aria-label="上一张">${icon('right', 'up')}</button><div aria-live="polite"><strong></strong><p></p></div><button class="circle" data-show="1" aria-label="下一张">${icon('right')}</button></div>
    </dialog></article>`;
    const strip = $('.strip', view),
      tabs = all('[data-stage]', view);
    let active = 0;
    function mark(i) {
      // A final scroll event may arrive after a route change or dialog close.
      if (!strip.isConnected) return;
      active = i;
      $('#at').textContent = number(i + 1);
      tabs.forEach((a, k) => a.setAttribute('aria-pressed', String(k === i)));
      $('[data-step="-1"]').disabled = i === 0;
      $('[data-step="1"]').disabled = i === tabs.length - 1;
    }
    function jump(i) {
      i = Math.min(tabs.length - 1, Math.max(0, i));
      mark(i);
      strip.scrollTo({ left: i * strip.clientWidth, behavior: motion ? 'smooth' : 'instant' });
    }
    mark(0);
    tabs.forEach((a, i) => (a.onclick = () => jump(i)));
    all('[data-step]', view).forEach((a) => (a.onclick = () => jump(active + Number(a.dataset.step))));
    strip.onscroll = () =>
      mark(
        Math.min(tabs.length - 1, Math.max(0, Math.round(strip.scrollLeft / Math.max(1, strip.clientWidth)))),
      );
    const dialog = $('.viewer', view),
      media = $('.viewerMedia', dialog),
      bar = $('.viewerBar', dialog);
    let showing = 0;
    let touchX = null,
      touchY = null;
    media.addEventListener(
      'touchstart',
      (e) => {
        touchX = null;
        if (bar.hidden || media.classList.contains('zoomed') || e.touches.length !== 1) return;
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
      },
      { passive: true },
    );
    media.addEventListener('touchend', (e) => {
      if (touchX === null || e.touches.length) return;
      const dx = e.changedTouches[0].clientX - touchX,
        dy = e.changedTouches[0].clientY - touchY;
      touchX = null;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) show(showing + (dx < 0 ? 1 : -1));
    });
    function resetZoom() {
      media.classList.remove('zoomed');
      media.scrollTo(0, 0);
    }
    function show(index) {
      showing = (index + tabs.length) % tabs.length;
      bar.hidden = false;
      const [title, copy] = p.path[showing];
      resetZoom();
      media.innerHTML = `<button aria-label="放大原图" aria-pressed="false"><img alt="${title}" src="${thumb(p, showing)}"></button>`;
      const toggle = $('button', media);
      toggle.onclick = (e) => {
        const img = $('img', media);
        const r = img.getBoundingClientRect();
        const x = e.detail ? (e.clientX - r.left) / r.width : 0.5;
        const y = e.detail ? (e.clientY - r.top) / r.height : 0.5;
        const zoom = media.classList.toggle('zoomed');
        toggle.setAttribute('aria-pressed', zoom);
        toggle.setAttribute('aria-label', zoom ? '缩小原图' : '放大原图');
        if (zoom)
          media.scrollTo(
            x * img.clientWidth - media.clientWidth * 0.5,
            y * img.clientHeight - media.clientHeight * 0.5,
          );
        else resetZoom();
      };
      $('strong', bar).textContent = number(showing + 1) + '　' + title;
      $('p', bar).textContent = copy;
      if (!dialog.open) dialog.showModal();
    }
    all('.inspect', view).forEach((el) => (el.onclick = () => show(active)));
    all('.slide', view).forEach((el, i) => (el.onclick = () => show(i)));
    all('[data-show]', dialog).forEach((el) => (el.onclick = () => show(showing + Number(el.dataset.show))));
    if (p.video)
      $('.playCase', view).onclick = () => {
        bar.hidden = true;
        media.innerHTML = `<video controls playsinline autoplay src="${p.video}" aria-label="${p.name}演示视频"></video>`;
        dialog.showModal();
      };
    dialog.onkeydown = (e) => {
      if (bar.hidden || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      show(showing + (e.key === 'ArrowLeft' ? -1 : 1));
    };
    $('.exitViewer', dialog).onclick = () => dialog.close();
    dialog.onclick = (e) => {
      if (e.target === dialog || e.target === media) dialog.close();
    };
    dialog.onclose = () => {
      resetZoom();
      media.replaceChildren();
      if (!bar.hidden && view.contains(dialog)) jump(showing);
    };
  }
  const cover = (n) =>
    `<div class="cover"><img src="assets/articles/${n.id}.png" alt="" loading="lazy" decoding="async"></div>`;
  const noteList = (preview = false) => {
    const entries = preview ? notes.slice(0, 3) : notes;
    const tag = preview ? 'h3' : 'h2';
    return `<div class="noteList">${entries
      .map(
        (n) =>
          `<a class="noteRow" href="#articles/${n.id}">${cover(n)}<div class="noteName"><small>${n.kind}</small><${tag}>${n.title}</${tag}></div>${icon()}</a>`,
      )
      .join('')}</div>`;
  };
  function article(n) {
    const next = notes[(notes.indexOf(n) + 1) % notes.length];
    return `<article class="reading post">${back('articles', '全部文章')}
    ${label('Ask Benny　/　' + n.kind)}<h1>${n.title}</h1>
    <div class="byline">潘新宙　/　微信公众号 Ask Benny</div>
    <div class="prose">${n.body.join('')}</div>
    ${channelCard()}
    <a class="next" href="#articles/${next.id}"><small>下一篇</small><span>${next.title}</span>${icon('right')}</a>
    </article>`;
  }
  const copyBtn = (value, title) =>
    `<button class="copy circle" data-copy="${value}" aria-label="复制${title}" title="复制${title}">${icon('copy')}</button>`;
  function channelCard() {
    const inside = /MicroMessenger/i.test(navigator.userAgent);
    const open = inside
      ? `<a class="link" href="${channel}">全部微信文章 ${icon()}</a>`
      : `<button class="link" data-copy="${channel}" data-wechat>复制微信链接 ${icon('copy')}</button>`;
    return `<aside class="qrblock" aria-label="微信公众号 Ask Benny"><a href="wechat/articles.png" target="_blank" rel="noopener"><img src="wechat/articles.png" width="686" height="686" alt="微信扫码阅读 Ask Benny 文章"></a><div><h2>Ask Benny</h2><p>${inside ? '长按二维码查看历史文章。' : '微信扫码或搜索「Ask Benny」，查看公众号历史文章。'}</p>
      <div class="actions">${open}<a href="wechat/articles.png" download="Ask-Benny.png" class="link">保存二维码 ${icon('download')}</a></div></div></aside>`;
  }
  function articles() {
    return `${heading('Ask Benny', '公众号文章', notes.length)}
      <div class="archive">${noteList()}${channelCard()}</div>`;
  }
  function tools(onHome = false) {
    const { name, intro, url } = skillDownload;
    const title = onHome ? 'h2' : 'h1';
    const subtitle = onHome ? 'h3' : 'h2';
    const sheets = Array.from({ length: 21 }, (_, i) => `<i style="--i:${i}"></i>`).join('');
    return `<section class="${onHome ? 'homeTools homePart' : 'toolsPage'}" aria-labelledby="toolsTitle">
      <div class="heading">${label('产品工具')}<${title} id="toolsTitle" lang="en">Skills</${title}></div>
      <article class="downloadTool">
        <div class="toolArt" aria-hidden="true">${sheets}</div>
        <div><${subtitle}>${name}</${subtitle}><p>${intro}</p></div>
        <a class="link" href="${url}" download aria-label="下载 ${name}（ZIP）">下载工具包 ${icon('download')}</a>
      </article>
    </section>`;
  }
  const bioText = () => `<p>我专注于 AI 智能体与人机协作。设计产品时，我先判断哪些任务值得自动化，再明确智能体的决策依据、执行权限和人工接管条件。</p>
    <p>从模型选型到上线评测，我用同一组任务比较不同方案，既看任务完成率，也看关键错误的代价。评估效率时，我把用户核对和返工的时间也计入成本。</p>`;
  const planetCanvas = () => `<div class="planet"><canvas id="venus" width="840" height="840" aria-hidden="true"></canvas><div class="rings"></div></div>`;
  function about() {
    return `<div class="bio"><div class="bioCopy">${label('About me')}<h1>潘新宙 <span>BennyPan</span></h1><h2>AI 产品经理</h2>
    ${bioText()}
    <div class="actions"><a class="btn primary" href="contact.html">联系我 ${icon()}</a></div></div>
    ${planetCanvas()}</div>`;
  }
  function homeContact() {
    return `<section class="homeContact homePart" aria-labelledby="reachTitle">
      <div class="heading">${label('Contact')}<h2 id="reachTitle">联系我<span>.</span></h2><p>想交流 AI 产品、一起做个原型，或聊聊合作？</p></div>
      <div class="reach">
        <div><span>GitHub</span><a class="link" href="${github}" target="_blank" rel="noopener">BennyXPan ${icon()}</a>${copyBtn(github, 'GitHub 地址')}</div>
        <div><span>微信公众号</span><strong>Ask Benny</strong>${copyBtn(channel, '公众号链接')}</div>
      </div>
      <img class="homeQR" src="wechat/articles.png" width="126" height="126" alt="Ask Benny 微信公众号二维码" loading="lazy">
    </section>`;
  }
  function homeAbout() {
    return `<section class="bio homeBio homePart" aria-labelledby="profileTitle">
      <div class="bioCopy"><div class="heading">${label('About me')}<h2 id="profileTitle">关于我</h2></div>
        <h3>潘新宙 <span lang="en">BennyPan</span></h3>
        <div class="role">AI 产品经理</div>${bioText()}
      </div>${planetCanvas()}
    </section>`;
  }
  const names = {
    home: '首页',
    projects: '项目库',
    tools: 'Skills',
    articles: '公众号文章',
    about: '关于我',
    contact: '联系我',
  };
  let previous = '';
  function selectProject() {
    window.scrollTo({ top: $('#homeProjects').offsetTop, behavior: motion ? 'smooth' : 'instant' });
  }
  // Keep the previous page in place during a short dissolve. Never move a
  // screenshot separately from the rest of its page or animate on top of a drag.
  let transition;
  function navigate() {
    transition?.skipTransition();
    if (!motion || !document.startViewTransition || !previous) {
      render();
      return;
    }
    const current = document.startViewTransition(render);
    transition = current;
    current.finished.finally(() => {
      if (transition === current) transition = null;
    });
  }
  function render() {
    let [key, id] = location.hash.slice(1).split('/');
    if (key === 'skills') key = 'tools';
    // Retired detail links lead to the current download page, never an automatic download.
    if (key === 'tools' && id) history.replaceState(history.state, '', '#tools');
    if (key === 'contact') { location.replace('contact.html'); return; }
    if (key === 'projects') {
      const aliases = { shiyi: 'leo', zhunxing: 'traceeval', dinggao: 'draftline' };
      if (Object.hasOwn(aliases,id)) {
        id = aliases[id];
        history.replaceState(history.state, '', '#projects/' + id);
      }
    }
    const atCards = key === 'homeProjects' || key === 'home-case';
    const oldBio = key === 'home-bio';
    const oldCase = key === 'home-case';
    if (!Object.hasOwn(names, key)) key = 'home';
    const content = { projects, articles: notes }[key],
      item = content && byId(content, id);
    const isHome = key === 'home';
    if (isHome) {
      ensureHome();
      if (history.state?.selected) gallery.restore(history.state.selected);
      else if (oldCase) gallery.restore('playdraft');
    }

    nav(false);
    stopArchiveLight?.();
    stopArchiveLight = null;
    observePlanet?.disconnect();
    observePlanet = null;
    planet?.destroy();
    planet = null;

    portal?.set(false);
    home.hidden = !isHome;
    view.hidden = isHome;
    document.body.classList.toggle('atStart', isHome);
    document.body.dataset.page = key;
    const productTitle = item && key === 'projects' ? item.name + ' · ' + item.tag : '';
    document.title =
      (productTitle || item?.title || item?.name || (!isHome ? names[key] + ' · ' : '') || '') +
      (item ? ' · ' : '') +
      'BennyPan | 潘新宙 · AI 产品经理';
    all('header a').forEach((a) => {
      if (a.getAttribute('href') === '#' + key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    view.replaceChildren();
    if (isHome) {
      $('#homeNotes').innerHTML =
        `<div class="sectionHead"><div class="heading">${label('Ask Benny')}<h2>公众号文章</h2></div><a href="#articles" class="link">所有文章 ${icon('right')}</a></div>${noteList(true)}${tools(true)}${homeAbout()}${homeContact()}`;
      const canvas = $('#homeNotes #venus');
      if (window.venusScene) {
        observePlanet = new IntersectionObserver(([entry], watch) => {
          if (!entry.isIntersecting || !canvas.isConnected) return;
          watch.disconnect();
          planet = window.venusScene(canvas, motion);
        }, { rootMargin: '220px' });
        observePlanet.observe(canvas);
      }
    } else {
      $('#homeNotes').replaceChildren();
      if (key === 'projects') {
        if (item) caseView(item);
        else library(view);
      }
      if (key === 'articles') view.innerHTML = item ? article(item) : articles();
      if (key === 'tools') view.innerHTML = tools();
      if (key === 'about') {
        view.innerHTML = about();
        if (window.venusScene) planet = window.venusScene($('#venus'), motion);
      }
    }
    if (isHome) portal.prepare(motion);
    const goToGallery = isHome && (history.state?.atGallery || (atCards && history.state?.bpY === undefined));
    window.scrollTo(0, goToGallery ? $('#homeProjects').offsetTop : history.state?.bpY || 0);
    if (oldBio && history.state?.bpY === undefined) {
      $('.homeBio').scrollIntoView({block: 'start', behavior: 'instant'});
    }
    applyMotion();
    if (previous) {
      const id = history.state?.returnTo;
      const origin =
        id && byId(projects, id) && !item && (isHome || key === 'projects')
          ? isHome
            ? $('.panel[data-selected]')
            : $(`[data-work="${id}"]`, view)
          : null;
      (origin || $('#content')).focus({ preventScroll: true });
    }
    previous = location.hash || '#home';
  }
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const button = e.target.closest('[data-copy]');
    if (button)
      copy(button.dataset.copy, button.hasAttribute('data-wechat') ? '已复制，请在微信里打开' : undefined);
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    if (hash === '#content') {
      e.preventDefault();
      $('#content').focus();
      return;
    }
    if (hash === '#homeProjects' && !home.hidden) {
      e.preventDefault();
      selectProject();
      return;
    }
    if ((hash === '#home' && !home.hidden) || hash === location.hash) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: motion ? 'smooth' : 'instant' });
      return;
    }
    if (a.classList.contains('back') && history.state?.fromIndex) {
      e.preventDefault();
      history.go(-(history.state.caseDepth || 1));
      return;
    }
    const selected = !home.hidden ? $('.fly').dataset.current : undefined;
    const atGallery = !home.hidden && Math.abs(scrollY - $('#homeProjects').offsetTop) < 3;
    const parentCard = a.closest('.edition');
    const fromCards = !!a.closest('#homeProjects');
    const opened =
      hash.startsWith('#projects/') && (parentCard || fromCards) ? byId(projects, hash.split('/')[1]) : null;
    e.preventDefault();
    history.replaceState({ ...history.state, bpY: scrollY, atGallery, selected, returnTo: opened?.id }, '');
    // Follow "next project" without losing the originating filter or home selection.
    // A normal browser Back still steps through the individual cases.
    let state = {};
    if (opened) state = { fromCards, fromIndex: true, caseDepth: 1 };
    else if (a.matches('.case .next') && history.state?.fromIndex) {
      state = { fromCards: history.state.fromCards, fromIndex: true, caseDepth: (history.state.caseDepth || 1) + 1 };
    }
    history.pushState(state, '', hash);
    navigate();
  });
  $('#backTop').onclick = () => window.scrollTo({ top: 0, behavior: motion ? 'smooth' : 'instant' });
  $('#discover').onclick = () => selectProject();
  history.scrollRestoration = 'manual';
  addEventListener('hashchange', navigate);
  addEventListener('pageshow', () => {
    if (!home.hidden) portal.set(true);
  });
  render();
})();
