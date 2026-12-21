// 所有项目内容由根目录的 projects.js 提供。
(() => {
  const list = Array.isArray(window.projects) ? window.projects : [];
  if (!list.length) return;
  const root = document.getElementById('projects');
  const id = new URLSearchParams(location.search).get('id');
  const active = list.find(item => item.id === id);
  const element = (tag, className, value) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (value) el.textContent = value;
    return el;
  };
  function picture(src, alt) {
    const image = new Image();
    image.src = src;
    image.alt = alt;
    image.loading = 'lazy';
    image.addEventListener('error', () => image.remove());
    return image;
  }
  function card(item) {
    const a = element('a', 'work-item');
    a.href = item.link || 'projects.html?id=' + encodeURIComponent(item.id);
    const art = element('div', 'work-art');
    const name = element('h2', '', item.title);
    name.append(element('i','arrow'));
    art.append(item.cover ? picture(item.cover, '') : element('span','work-initial',item.title.slice(0,1)));
    if (item.name) art.append(element('span', 'work-brand', item.name));
    if (item.reference || item.status) art.append(element('span', 'work-stage', item.status || '交互原型'));
    a.append(art, name);
    if (item.summary) a.append(element('p', '', item.summary));
    return a;
  }
  if (active) {
    document.title = active.title + ' · 潘新宙';
    const article = element('article', 'case');
    const back = element('a', 'case-back');
    back.href = 'projects.html';
    back.append(element('i','arrow'), '全部项目');
    const meta = [active.role, active.year].filter(Boolean).join('  ·  ');
    const body = element('div','case-body');
    article.append(back, element('h1','page-title',active.title));
    if (meta) article.append(element('p','case-meta',meta));
    if (active.reference && window.studios?.[active.id]) {
      article.classList.add('lab-case');
      article.style.setProperty('--tone', active.accent);
      const demo = element('section','studio');
      demo.setAttribute('aria-label', active.title + (active.status || '交互原型'));
      const source = element('a','work-source',active.reference + ' ↗');
      source.href = 'https://github.com/' + active.reference;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      const ref = element('p','');
      ref.append(active.code ? '上游源码（MIT）  ' : '方向参考  ',source);
      if (active.code || active.sourceLines) {
        const implementation = element('a','work-source',active.code ? '二次开发源码 ↗' : '查看原型代码 ↗');
        implementation.href = active.code || 'https://github.com/bennykb0824-prog/bennykb0824-prog.github.io/blob/main/js/studio.js#' + active.sourceLines;
        ref.append('　',implementation);
      }
      const next = list.slice(list.indexOf(active) + 1).find(p => p.reference) || list.find(p => p.reference);
      const more = element('a','text-link','下一个作品 · ' + next.title + ' →');
      more.href = 'projects.html?id=' + encodeURIComponent(next.id);
      article.append(element('p','lab-intro',active.note), demo);
      body.append(element('h2','','设计思路'),element('p','',active.rationale));
      if (active.scope) body.append(element('h2','','参考与实现'),element('p','',active.scope));
      body.append(ref, more);
      window.studios[active.id](demo);
    } else {
      if (active.summary) body.append(element('p','',active.summary));
      if (active.cover) body.append(picture(active.cover, active.title));
    }
    for (const part of active.sections || []) {
      if (part.title) body.append(element('h2','',part.title));
      if (part.text) body.append(element('p','',part.text));
      if (part.image) body.append(picture(part.image, part.alt || part.title || ''));
    }
    article.append(body);
    root.replaceChildren(article);
  } else {
    const grid = element('div','work-list');
    grid.append(...list.map(card));
    root.querySelector('.project-cover').replaceWith(grid);
  }
})();
