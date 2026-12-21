(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const head = document.querySelector('.site-head');
  const toggle = head.querySelector('.menu-toggle');
  const nav = head.querySelector('nav');
  const setOpen = (open) => {
    head.classList.toggle('is-open',open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
  };
  toggle.addEventListener('click', () => {
    const open = !head.classList.contains('is-open');
    setOpen(open);
    if (open) nav.querySelector('a').focus({preventScroll:true});
  });
  nav.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', event => {
    if (!head.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      setOpen(false);
      toggle.focus();
    } else if (event.key === 'Tab') {
      const first = head.querySelector('.brand');
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        toggle.focus();
      } else if (!event.shiftKey && document.activeElement === toggle) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  const desktop = matchMedia('(min-width:761px) and (min-aspect-ratio:4/5)');
  desktop.addEventListener('change', () => setOpen(false));
  window.addEventListener('pageshow', () => setOpen(false));
  document.querySelectorAll('[data-year]').forEach(n => n.textContent = new Date().getFullYear());

  // 直接打开专业方向链接时，展示并定位对应内容。
  function showTopic() {
    const topic = document.getElementById(location.hash.slice(1));
    if (topic?.matches('.topics details')) {
      topic.open = true;
      requestAnimationFrame(() => topic.scrollIntoView({block:'center',behavior:'instant'}));
    }
  }
  showTopic();
  window.addEventListener('hashchange',showTopic);

  const movie = document.querySelector('.door');
  if (movie) {
    let visible = true;
    const update = () => {
      if (!visible || reduced.matches || document.hidden) movie.pause();
      else {
        movie.muted = true;
        movie.play().catch(() => {}); // 当浏览器禁止自动播放时使用静态海报。
      }
    };
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }).observe(movie);
    reduced.addEventListener('change', update);
    document.addEventListener('visibilitychange',update);
    update();
  }

  const status = document.querySelector('.copy-status');
  let dismiss;
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.cssText = 'position:fixed;left:-100vw;top:0;opacity:0';
      document.body.append(area);
      const focused = document.activeElement;
      area.select();
      try {
        return document.execCommand('copy');
      } catch {
        return false;
      } finally {
        area.remove();
        focused.focus({preventScroll:true});
      }
    }
  }
  for (const button of document.querySelectorAll('[data-copy]')) {
    button.addEventListener('click', async () => {
      const copied = await copy(button.dataset.copy);
      clearTimeout(dismiss);
      status.textContent = copied ? button.closest('div').querySelector('dt').textContent + '已复制' : '请手动复制 ' + button.dataset.copy;
      dismiss = setTimeout(() => { status.textContent = ''; }, copied ? 2200 : 6500);
    });
  }
})();
