// One continuous position drives the books and title.
// A new gesture takes over exactly where the previous animation paused.
window.projectGallery = function (root, { projects, icon, preview }) {
  const n = projects.length,
    wrap = (i) => ((i % n) + n) % n;
  const get = (q) => root.querySelector(q);
  root.innerHTML = `<div class="exhibit">
   <div class="reelHead">
     <h2 lang="en">Projects<span>.</span></h2>
     <div class="bookActions">
       <button class="arrange" type="button" aria-label="切换到书架排列"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4v16M9 4v16M14 4v16m3-15 4 14"/></svg><span>书架</span></button>
       <a href="#projects" class="link allProjects">全部项目 ${icon()}</a>
     </div>
   </div>
   <div class="lane">
      ${projects.map((p) => `<a class="panel" draggable="false" data-slide="${p.id}" href="#projects/${p.id}" aria-label="查看${p.name} · ${p.tag}"><div class="folio">${preview(p)}</div></a>`).join('')}
   </div>
   <div class="editionNote">
     <a class="caseName" aria-live="polite" aria-atomic="true"><span></span>${icon()}</a>
   </div>
 </div>`;
  const lane = get('.lane'),
    panels = [...lane.children],
    turns = panels.map(window.turnableBook),
    name = get('.caseName');
  const tunnel = root.closest('#tunnel');
  const arrangement = get('.arrange');
  let shelf = false, wide = false, width = 0, bookWidth = 0;
  // An interrupted layout change resumes from the visible spacing and angles.
  let blend = 0, arrangeFrame = 0;
  function arrange() {
    cancelAnimationFrame(arrangeFrame);
    const from = blend, to = Number(shelf), start = performance.now();
    function update(time) {
      const t = animate && enabled ? clamp((time - start) / 520, 0, 1) : 1;
      blend = from + (to - from) * (t*t*(3 - 2*t));
      paint();
      arrangeFrame = t < 1 ? requestAnimationFrame(update) : 0;
    }
    update(start);
  }
  arrangement.onclick = () => {
    leave();
    shelf = !shelf;
    lane.classList.toggle('onShelf', shelf);
    arrangement.querySelector('span').textContent = shelf ? '波浪' : '书架';
    arrangement.setAttribute('aria-label', shelf ? '切换到波浪排列' : '切换到书架排列');
    arrangement.querySelector('path').setAttribute('d', shelf
      ? 'M2 9q5-6 10 0t10 0M2 16q5-6 10 0t10 0'
      : 'M4 4v16M9 4v16M14 4v16m3-15 4 14');
    arrange();
  };
  let enabled = false,
    animate = true,
    pos = 0,
    goal = 0,
    velocity = 0,
    frame = 0,
    last = 0,
    index = -1;
  let stride = 1,
    drag = null,
    suppress = false,
    wheel = 0,
    wheelEnd,
    clock = -Infinity,
    horizontal = false;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  // Each book travels the same curve, facing the viewer as it comes forward.
  //   x       y    size  roll pitch yaw
  const curve = [
    [-.585, -.46, .70, 32,  15, -49],
    [-.396, -.42, .80, 25,  14, -40],
    [-.242, -.20, .86, 19,   8, -29],
    [-.034, -.065, 1,  -6,  -7,  20],
    [ .161,  .235,.87, 16,   8, -28],
    [ .300,  .42, .70, 24,  14, -39],
    [ .421,  .32, .55, 31,  17, -48],
    [ .572,  .12, .44, 48,  33, -65],
  ];
  const mix = (a,b,t) => a+(b-a)*t;
  const smooth = t => t*t*(3-2*t);
  function point(d) {
    const i = Math.floor(d)+3, t = d-Math.floor(d);
    const a=curve[Math.max(0,i-1)], b=curve[i], c=curve[i+1], f=curve[Math.min(7,i+2)];
    return b.map((v,j)=>mix(v,c[j],smooth(t)) +
      .5*t*(1-t)*((1-t)*(c[j]-a[j]) - t*(f[j]-v)));
  }

  let arrival=0, approach=1, inIntro=false;
  // A smaller counter-motion in the distant volumes makes pointer movement
  // read as a shift in viewpoint without sliding targets under the cursor.
  let gaze=0, wanted=0, cameraFrame=0, lastGaze=0;
  function pan(time) {
    cameraFrame=0;
    gaze+=(wanted-gaze)*(1-Math.exp(-Math.min(55,time-lastGaze)/130));
    lastGaze=time;
    if (Math.abs(wanted-gaze)<.003) gaze=wanted;
    else cameraFrame=requestAnimationFrame(pan);
    paint();
  }
  function aim(x) {
    if (wanted===x) return;
    wanted=x;
    if (!cameraFrame) {
      lastGaze=performance.now();
      cameraFrame=requestAnimationFrame(pan);
    }
  }
  lane.addEventListener('pointermove',e=>{
    if (!wide || !animate || !enabled || e.buttons || e.pointerType!=='mouse') return;
    aim(clamp(2*e.clientX/innerWidth-1,-1,1));
  });
  lane.addEventListener('pointerleave',()=>aim(0));
  function finishArrival() {
    cancelAnimationFrame(arrival);
    arrival=0;
    approach=1;
  }
  // Only a real crossing plays the entrance. Hashes and Back open at rest.
  new MutationObserver(()=>{
    const stage=tunnel.dataset.stage;
    const incoming=inIntro && stage==='projects';
    inIntro=stage==='intro';
    finishArrival();
    if (!incoming || !enabled || !animate || !tunnel.hasAttribute('data-live')) return;
    const start=performance.now();
    function move(time) {
      approach=clamp((time-start)/1190,0,1);
      paint();
      arrival=approach<1 ? requestAnimationFrame(move) : 0;
    }
    move(start);
  }).observe(tunnel,{attributes:true,attributeFilter:['data-stage']});

  function paint() {
    const step=Math.round(pos), current=wrap(step);
    if (current!==index) {
      const p=projects[current];
      const transfer=panels.includes(document.activeElement);
      panels[current].hidden=false;
      root.dataset.current=p.id;
      root.style.setProperty('--light',p.light||p.color);
      name.firstElementChild.textContent=p.caption;
      name.href='#projects/'+p.id;
      name.setAttribute('aria-label','打开'+p.name+' · '+p.caption);
      panels.forEach((panel,i)=>{
        panel.tabIndex=i===current?0:-1;
        panel.toggleAttribute('data-selected',i===current);
        panel.setAttribute('aria-label',(i===current?'打开':'选中')+projects[i].name+' · '+projects[i].tag);
      });
      index=current;
      if (transfer) panels[current].focus({preventScroll:true});
    }
    const span=Math.min(width,bookWidth*6.25);
    for (let i=0;i<n;i++) {
      const panel=panels[i];
      const d=wrap(i-pos+(wide?2.5:n/2))-(wide?2.5:n/2);
      const far=Math.abs(d);
      const opacity=wide ? clamp(Math.min(d+2.5,3.5-d)/.42,0,1) : clamp((1.85-far)/.66,0,1);
      const hide=opacity<.001;
      if (panel.hidden!==hide) panel.hidden=hide;
      if (hide) continue;
      const off=smooth(Math.min(1,far));
      const [x,y,scale,roll,pitch,yaw]=point(d);
      const rowX=(d*.63+Math.sign(d)*.34*off-.29)*bookWidth;
      const endX=wide ? mix(x*span,rowX,blend) : d*stride*mix(1.07,.84,blend);
      const endY=mix(wide ? y : d*.17*off+(off-1)*.05,(off-1)*.073,blend)*bookWidth;
      const endScale=mix(wide ? scale : 1-.22*off,1-.18*off,blend);
      // Stagger the flight along the light left by the doorway. The far
      // end is already in depth while the nearest volume is turning.
      const delay=wide ? 95+(d+2)*64 : 100+(d+1)*81;
      const u=approach===1 ? 1 : clamp((approach*1190-delay)/(wide?755:666),0,1);
      const travel=1-Math.pow(1-u,3);
      const settle=smooth(1-(1-u)*(1-u));
      const arc=Math.sin(Math.PI*travel);
      const parallax=gaze*(1-blend)*travel;
      const dx=mix(width*.426,endX,travel)-parallax*bookWidth*(scale-.8)*.23;
      const dy=mix(.31*bookWidth,endY,travel)-arc*.43*bookWidth+parallax*d*5;
      const z=mix(.12,endScale,settle);
      const slant=mix(-35,mix(roll*(wide?1:.63),0,blend),settle)-9*arc;
      const turn=mix(155,mix(yaw,10+49*off,blend),settle)+parallax*(off*9-4);
      const elevation=mix(-32,mix(pitch,-5,blend),settle);
      panel.style.transform='translate3d('+dx+'px,'+dy+'px,0) rotate('+slant+'deg) scale('+z+')';
      panel.style.opacity=opacity*smooth(Math.min(1,u*4.6));
      panel.style.zIndex=String(90-Math.round(far*19));
      turns[i].pose(turn,elevation);
    }
    name.style.opacity=1-.85*Math.pow(Math.abs(pos-step)*2,2);
  }
  function size() {
    const w=lane.clientWidth;
    if (!w) return;
    width=w;
    bookWidth=panels[index].offsetWidth;
    wide=(w>=940 || (w>=730 && w>innerHeight*1.6)) && n===6;
    stride=bookWidth*(wide?1:1.035);
    paint();
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    clearTimeout(wheelEnd);
    wheel = 0;
  }
  function tick(time) {
    frame = 0;
    const dt = clamp((time - last) / 1000, 0, 0.048);
    last = time;
    // Closed form of a critically damped spring, independent of frame rate.
    const w = 15.6,
      x = pos - goal,
      b = velocity + w * x,
      e = Math.exp(-w * dt);
    pos = goal + (x + b * dt) * e;
    velocity = (velocity - w * b * dt) * e;
    if (Math.abs(pos - goal) < 0.00032 && Math.abs(velocity) < 0.009) {
      pos = goal;
      velocity = 0;
    } else frame = requestAnimationFrame(tick);
    paint();
  }
  function settle(dest, speed = 0) {
    stop();
    goal = Math.round(dest);
    if (!enabled || !animate) {
      pos = goal;
      velocity = 0;
      paint();
      return;
    }
    velocity = clamp(speed, -3.2, 3.2);
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function step(dir) {
    leave();
    const target = frame ? goal : Math.round(pos);
    settle(target + dir, velocity);
  }
  // Hover is intentional only after a short dwell. On touch screens (or when
  // the mouse rests outside the jackets) give the selected book a quiet preview.
  // Previewing never advances the carousel or changes the destination link.
  let inView=false, pointer=-1, showing=-1, delay=0;
  const allowed=()=>enabled && animate && inView && !document.hidden &&
    tunnel.dataset.stage!=='intro' && !root.querySelector(':focus-visible');
  function closePreview() {
    clearTimeout(delay);
    if (showing!==-1) turns[showing].peek(false);
    showing=-1;
  }
  function resume() {
    closePreview();
    if (!allowed()) return;
    const hover=pointer!==-1;
    delay=setTimeout(()=>{
      if (!allowed()) return;
      if (frame || wheel || drag || arrival || arrangeFrame || lane.querySelector('.turning')) {
        if (!hover) resume();
        return;
      }
      showing=hover ? pointer : index;
      if (showing<0 || panels[showing].hidden) return;
      turns[showing].peek(true);
      if (!hover) delay=setTimeout(resume,3200);
    },hover?190:4200);
  }
  function leave() {
    pointer=-1;
    resume();
  }
  panels.forEach((panel,i)=>{
    function hover(e) {
      if (pointer===i || e.pointerType!=='mouse' || e.buttons ||
          arrival || frame || arrangeFrame || wheel) return;
      pointer=i;
      if (showing===i) clearTimeout(delay);
      else resume();
    }
    panel.addEventListener('pointerenter',hover);
    panel.addEventListener('pointermove',hover);
    panel.addEventListener('pointerleave',()=>{
      if (pointer===i) leave();
    });
  });
  // Preserve the book's exact pose at pointer-down until drag takes control.
  lane.addEventListener('pointerdown',()=>clearTimeout(delay));
  lane.addEventListener('pointerup',leave);
  lane.addEventListener('pointercancel',leave);
  lane.addEventListener('wheel',leave,{passive:true});
  root.addEventListener('focusin',()=>{ if(root.querySelector(':focus-visible')) leave(); });
  root.addEventListener('focusout',()=>queueMicrotask(resume));
  document.addEventListener('visibilitychange',leave);
  new IntersectionObserver(([entry])=>{
    inView=entry.intersectionRatio>=.4;
    leave();
  },{threshold:[0,.4]}).observe(lane);
  new MutationObserver(leave).observe(tunnel,{attributes:true,attributeFilter:['data-stage']});
  panels.forEach(
    (a, i) =>
      (a.onclick = (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (i === index) return;
        e.preventDefault();
        settle(pos + wrap(i - pos + n / 2) - n / 2, velocity);
      }),
  );
  addEventListener('keydown', (e) => {
    if (
      !enabled ||
      root.closest('[data-stage="intro"]') ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.defaultPrevented ||
      e.repeat ||
      !['ArrowLeft', 'ArrowRight'].includes(e.key) ||
      document.querySelector('header.open,dialog[open]')
    )
      return;
    if (!root.contains(e.target) && Math.abs(root.getBoundingClientRect().top) > innerHeight * 0.32) return;
    e.preventDefault();
    step(e.key === 'ArrowLeft' ? -1 : 1);
  });
  lane.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0 || e.target.closest('.scene')) return;
    suppress = false;
    drag = { x: e.clientX, y: e.clientY, t: e.timeStamp, prev: e.clientX, id: e.pointerId, v: 0 };
  });
  lane.addEventListener('pointermove', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = drag.x - e.clientX,
      dy = drag.y - e.clientY;
    if (!drag.moving) {
      if (Math.abs(dy) > 6 && Math.abs(dy) > Math.abs(dx)) {
        drag = null;
        return;
      }
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
      stop();
      velocity = 0;
      drag.moving = suppress = true;
      drag.origin = pos;
      lane.setPointerCapture(e.pointerId);
      lane.classList.add('grabbing');
    }
    const dt = e.timeStamp - drag.t;
    if (dt >= 4) {
      const speed = ((drag.prev - e.clientX) * 1000) / dt / stride;
      drag.v = drag.v * 0.42 + speed * 0.58;
      drag.t = e.timeStamp;
      drag.prev = e.clientX;
    }
    if (animate) {
      pos = drag.origin + dx / stride;
      paint();
    }
  });
  function release(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const d = drag;
    drag = null;
    if (!d.moving) return;
    lane.classList.remove('grabbing');
    const dx = d.x - e.clientX;
    const speed = e.timeStamp - d.t < 90 ? d.v : 0;
    const forced = Math.abs(dx) >= Math.min(76, stride * 0.18) || Math.abs(speed) > 0.56;
    const target =
      forced && Math.abs(dx) < stride * 0.85
        ? Math.round(d.origin) + Math.sign(dx || speed)
        : Math.round(d.origin + dx / stride);
    settle(e.type === 'pointerup' ? target : Math.round(pos), speed);
  }
  for (const event of ['pointerup', 'pointercancel']) lane.addEventListener(event, release);
  lane.addEventListener('lostpointercapture', (e) => {
    if (e.target === lane) release(e);
  });
  lane.addEventListener('pointerleave', () => {
    if (!drag?.moving) drag = null;
  });
  lane.addEventListener(
    'click',
    (e) => {
      if (suppress && e.detail) {
        e.preventDefault();
        e.stopPropagation();
        suppress = false;
      }
    },
    true,
  );
  // Lock to the initial axis. Small lateral drift during a vertical trackpad
  // gesture must never begin a carousel drag or block page scrolling.
  lane.addEventListener(
    'wheel',
    (e) => {
      if (!enabled || e.ctrlKey || drag?.moving || root.querySelector('.turning')) return;
      const begin = e.timeStamp - clock > 120;
      clock = e.timeStamp;
      if (begin) horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.4;
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX) * 2) horizontal = false;
      if (!horizontal || !e.deltaX) return;
      if (e.cancelable) e.preventDefault();
      const dx = e.deltaX * (e.deltaMode === 1 ? 16 : 1);
      if (!animate) {
        if (begin) step(Math.sign(dx));
        return;
      }
      if (!wheel) {
        if (Math.abs(dx) < 1.5) return;
        stop();
        wheel = 1;
        velocity = 0;
        goal = Math.round(pos);
      }
      pos += dx / stride;
      paint();
      clearTimeout(wheelEnd);
      wheelEnd = setTimeout(() => {
        const diff = pos - goal;
        settle(
          Math.abs(diff) > Math.min(0.12, 65 / stride) && Math.abs(diff) < 0.5 ? goal + Math.sign(diff) : pos,
        );
      }, 82);
    },
    { passive: false },
  );
  paint();
  size();
  new ResizeObserver(size).observe(lane);
  return {
    enable(on, motion) {
      enabled = on;
      animate = motion;
      leave();
      if (!on || !motion) {
        stop();
        finishArrival();
        cancelAnimationFrame(cameraFrame);
        cameraFrame=wanted=gaze=0;
        turns.forEach(book=>book.reset());
        cancelAnimationFrame(arrangeFrame);
        blend = Number(shelf);
        drag = null;
        clock = -Infinity;
        lane.classList.remove('grabbing');
        pos = goal = Math.round(pos);
        velocity = 0;
        paint();
      }
      if (on) size();
    },
    restore(id) {
      const i = projects.findIndex((p) => p.id === id);
      if (i < 0) return;
      stop();
      pos = goal = i;
      velocity = 0;
      paint();
    },
  };
};
