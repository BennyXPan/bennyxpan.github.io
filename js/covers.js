// Artwork belongs to the gallery. Product screens always come from the actual case.
(() => {
  const hero = p => {
    if (p.coverImage) return p.coverImage;
    const i = Number.isInteger(p.cover) && p.cover > 0 && p.cover < p.path.length ? p.cover : 0;
    return `assets/cases/${p.id}${i ? i + 1 : ''}.jpg`;
  };
  document.addEventListener('error', ({target}) => {
    if (!(target instanceof HTMLImageElement)) return;
    if (target.dataset.original) {
      const full = target.dataset.original;
      delete target.dataset.original;
      target.src = full;
    }
  }, true);

  function caseCover(p, { screenOnly = false } = {}) {
    // A cover is a single link. The local review page can explicitly request a still.
    if (!screenOnly && p.figure && customElements.get('case-figure')) {
      const issue = String(window.benny.projects.indexOf(p) + 1).padStart(2,'0');
      const [title, ...rest] = p.name.split(' ');
      const latin = rest.join(" ");
      return `<div class="frames scene" data-scene="${p.id}">
        <div class="volume" role="img" aria-label="${p.name} · ${p.figureAlt || p.tag}">
          <div class="jacket">
            <case-figure data-motif="${p.figure}" class="poster"></case-figure>
            <div class="bookType">
              <div class="imprint"><span>BennyPan</span><span>VOL. ${issue}</span></div>
              <strong>${title}${latin ? ` <span>${latin}</span>` : ''}</strong>
              <small>${p.tag}</small>
            </div>
          </div>
          <div class="verso">
            <case-figure data-motif="${p.figure}" data-verso class="plate"></case-figure>
            <div class="colophon"><strong>${p.name}</strong><span>${p.caption.replace('，','，<br>')}</span></div>
            <small>BENNYPAN　/　${issue}</small>
          </div>
          <div class="spine"><span>${p.name}</span><b>${issue}</b></div>
          <div class="leafEdge"></div><div class="leafTop"></div><div class="leafBase"></div>
        </div>
      </div>`;
    }
    const src = hero(p);
    const small = window.caseThumbnails?.[src];
    const caption = p.coverAlt || p.path[p.cover || 0]?.[0] || p.path[0][0];
    // Normalized source coordinates. Enlarge a real excerpt without resampling the original.
    const [x, y, w] = p.crop || [0, 0, 1];
    const crop = `width:${100/w}%;left:${-100*x/w}%;top:${-100*y/w}%`;
    return `<div class="frames scene screenOnly" data-scene="${p.id}">
      <img class="productShot" style="${crop}" loading="lazy" decoding="async" draggable="false" src="${small || src}"${small ? ` data-original="${src}"` : ''} alt="${p.name} · 案例实拍 · ${caption}">
    </div>`;
  }
  window.caseCover = Object.assign(caseCover, {hero});
})();

// A book has its own turn angle, independent of the camera or its neighbours.
// Keep hit testing on the sleeve, so even an edge-on book stays grabbable.
window.turnableBook = function (anchor) {
  const sleeve = anchor.querySelector('.scene');
  const volume = sleeve?.querySelector('.volume');
  if (!volume) return { pose() {}, flip() {}, peek() {}, reset() {} };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (x,a,b) => Math.min(b, Math.max(a,x));
  let yaw = 17, pitch = -4, angle = 0, goal = 0, tilt = 0, lean = 0;
  let hand = null, hoverX = 0, hoverY = 0, suppress = false;
  let frame = 0, last = 0, glide = null;
  let previewing = false;
  const rad = Math.PI / 180;
  // Turn the blurb toward the reader even on the sharply angled shelf.
  // Pointer drags take over the visible angle, never the uncorrected pose.
  function offset() {
    const open = previewing ? .5 - .5 * Math.cos(angle * rad) : 0;
    return angle + lean - open * yaw * .86;
  }
  function draw() {
    const y = yaw + offset(), x = pitch + tilt;
    const face = Math.cos(y * rad);
    // Hide the opposing board explicitly. WebKit can flatten a masked 3D
    // group in paint order even with backface-visibility:hidden.
    volume.toggleAttribute('data-reverse', face < 0);
    volume.toggleAttribute('data-spine', Math.sin(y * rad) > 0);
    volume.toggleAttribute('data-top', x < 0);
    volume.style.setProperty('--turn','rotateX('+x+'deg) rotateY('+y+'deg)');
    const reflect = Math.sin(2 * (y + 3) * rad);
    volume.style.setProperty('--sweep', 47 + 90 * reflect + '%');
    volume.style.setProperty('--shade', .26 * (1-Math.abs(face)));
    volume.style.setProperty('--shine', .1 + .15 * Math.abs(reflect) + (hand?.moving ? .14 : 0));
  }
  function tick(now) {
    frame = 0;
    if (!anchor.isConnected || anchor.closest('[hidden]')) return reset();
    if (glide) {
      const t = clamp((now - glide.start) / glide.duration, 0, 1);
      const u = 1-t;
      // Match release velocity, then coast into a readable front or back.
      angle = goal + (glide.from-goal) * u*u*(1+2*t) + glide.slope*t*u*u;
      if (t >= 1) {
        angle = goal = goal % 360;
        glide = null;
        if (!angle) previewing=false;
      }
    }
    const k = 1 - Math.exp(-Math.min(60,now-last)/77);
    last = now;
    lean += (hoverX-lean)*k;
    tilt += (hoverY-tilt)*k;
    draw();
    if (glide || Math.abs(lean-hoverX)+Math.abs(tilt-hoverY)>.04) frame = requestAnimationFrame(tick);
  }
  function wake() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function coast(end, speed=0) {
    goal = end;
    const duration = clamp(290 + Math.abs(goal-angle)*1.8, 320, 890);
    glide = { start:performance.now(), from:angle, duration,
      slope:Math.sign(speed) * Math.min(Math.abs(speed)*duration,Math.abs(goal-angle)*2.45) };
    hoverX = hoverY = 0;
    if (reduce.matches) {
      glide=null;
      angle=goal=goal%360;
      lean=tilt=0;
      draw();
    } else wake();
  }
  function reset() {
    cancelAnimationFrame(frame);
    frame=0;
    hand=glide=null;
    angle=goal=lean=tilt=hoverX=hoverY=0;
    previewing=suppress=false;
    anchor.classList.remove('turning');
    draw();
  }
  function peek(show) {
    if (show) {
      if (reduce.matches || hand || goal || (glide && !previewing)) return;
      previewing=true;
      coast(180);
    } else if (previewing && goal) {
      coast(0);
    }
  }
  function flip() {
    if (!hand?.moving) coast(goal+180);
  }
  sleeve.addEventListener('pointerdown', e=>{
    if (!e.isPrimary || e.button!==0) return;
    suppress=false;
    const w = sleeve.getBoundingClientRect().width;
    hand={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,t:e.timeStamp,
      degrees:225/Math.max(120,w),velocity:0,moving:false};
  });
  sleeve.addEventListener('pointermove', e=>{
    if (!e.isPrimary) return;
    if (!hand) {
      if (e.pointerType!=='mouse' || e.buttons || reduce.matches) return;
      const r=sleeve.getBoundingClientRect();
      hoverX = ((e.clientX-r.x)/r.width - .5)*32;
      hoverY = (.5-(e.clientY-r.y)/r.height)*22;
      wake();
      return;
    }
    if (hand.id!==e.pointerId) return;
    const dx=e.clientX-hand.x, dy=e.clientY-hand.y;
    if (!hand.moving) {
      if (e.pointerType!=='mouse' && Math.abs(dy)>7 && Math.abs(dy)>Math.abs(dx)) {
        hand=null;
        return;
      }
      if (Math.abs(dx)<7) return;
      hand.moving=suppress=true;
      hand.origin=offset();
      hand.initial=goal;
      previewing=false;
      glide=null;
      hoverX=lean=0;
      cancelAnimationFrame(frame);
      frame=0;
      sleeve.setPointerCapture(e.pointerId);
      anchor.classList.add('turning');
    }
    const dt=e.timeStamp-hand.t;
    if (dt>=4) {
      hand.velocity=hand.velocity*.52+(e.clientX-hand.last)*hand.degrees/dt*.48;
      hand.last=e.clientX;
      hand.t=e.timeStamp;
    }
    if (!reduce.matches) {
      angle=hand.origin+dx*hand.degrees;
      tilt=clamp(-dy*.23,-29,29);
      draw();
    }
  });
  function release(e) {
    if (!hand || e.pointerId!==hand.id) return;
    const h=hand;
    hand=null;
    if (!h.moving) return;
    anchor.classList.remove('turning');
    if (e.type!=='pointerup') return coast(h.initial);
    const speed=e.timeStamp-h.t>85?0:clamp(h.velocity,-2.05,2.05);
    const delta=(e.clientX-h.x)*h.degrees;
    const target=reduce.matches?h.initial+delta:angle+speed*84;
    coast(Math.round(target/180)*180,speed);
  }
  for (const type of ['pointerup','pointercancel','lostpointercapture']) sleeve.addEventListener(type,release);
  sleeve.addEventListener('pointerleave',()=>{
    if (hand?.moving) return;
    hand=null;
    hoverX=hoverY=0;
    if (lean || tilt) wake();
  });
  anchor.addEventListener('dragstart',e=>e.preventDefault());
  anchor.addEventListener('click',e=>{
    if (suppress && e.detail) {
      suppress=false;
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  },true);
  anchor.addEventListener('keydown',e=>{
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key.toLowerCase()==='r') {e.preventDefault();if(!e.repeat) flip();}
    if (e.key==='Escape') coast(0);
  });
  anchor.setAttribute('aria-keyshortcuts','R');
  function pose(y,x) { yaw=y;pitch=x;draw(); }
  draw();
  return {pose, flip, peek, reset};
};
