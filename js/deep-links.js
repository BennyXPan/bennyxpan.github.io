// Keep earlier direct demo URLs available without listing them in the public collection.
(async () => {
  const key = new URLSearchParams(location.search).get('id');
  if (!['trace', 'echo', 'relay', 'pulse', 'tiles'].includes(key)) return;
  for (const file of ['projects.js', 'js/studio.js', 'js/projects-view.js']) {
    const ok = await new Promise(resolve => {
      const script = document.createElement('script');
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      script.src = file;
      document.head.append(script);
    });
    if (!ok) return;
  }
})();
