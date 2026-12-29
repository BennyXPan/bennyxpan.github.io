// A parametric ribbon in world space. The projection unit is the height of the doorway.
window.makeField = function (canvas) {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    powerPreference: 'low-power',
    preserveDrawingBuffer: true,
  });
  if (!gl) return null;
  function shader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
    return sh;
  }
  const prog = gl.createProgram();
  gl.attachShader(
    prog,
    shader(
      gl.VERTEX_SHADER,
      `
    precision highp float;
    attribute vec4 seed;
    attribute vec2 dust;
    uniform vec4 door;
    uniform vec2 screen,mouse;
    uniform float t,dpr,force,narrow;
    varying vec4 tint;
    void main(){
      float id=seed.z;
      float n=seed.w;
      float s=fract(seed.x+t*(0.007+0.008*n));
      float v=seed.y;
      float wave=t*.19;
      float size=1.;
      float strength=1.;
      float heat=.5;
      vec2 pos;
      float z=0.;
      if(id<3.5) {
        float x=mix(-2.7,2.4,s);
        float u=x*.5+.5;
        float phase=sin(wave-.4)*.18;
        float a=sin(x*3.75+wave*.83+v*1.5);
        float ribbon=sin(x*4.6-.9+phase+v*1.1);
        float y=-.32+.28*exp(-pow(abs(x+.56)*2.,2.))+.065*sin(5.*x+wave);
        float spread=.044+.095*pow(sin(3.7*x+phase),2.);
        float base=-.31;
        if(id<.5) {
          base=-.37+.28*exp(-pow(abs(x+.57)*2.05,2.))+.105*sin(4.1*x+wave*.65);
          base+=.005*sin(x*11.+wave);
          y=base+spread*v*.55+.038*a;
          z=sin(x*2.7+v*.18+phase);
        } else if(id<1.5){
          base=-.32+.21*sin(3.13*x-.27+phase)-.17*x-.1*sin(1.9*x-1.);
          y=base+spread*v*.59+.045*ribbon;
          z=cos(x*3.5+wave+v*.1);
        } else if(id<2.5) {
          base=-.27-.25*sin(x*3.0-.4+phase)+.037*x;
          y=base+spread*v*.5+.044*a;
          z=cos(x*3.82+v*.1);
        } else {
          base=-.38-.37*sin(2.4*x+.03+phase)-.23*x;
          y=base+spread*v*.55+.04*ribbon;
          z=sin(x*3.-wave+v*.1);
        }
        x+=v*.041*sin(4.*x+wave);
        y+=dust.y*(.009+.033*abs(v))*(1.+.6*cos(4.*x+.3*wave));
        y+=.014*z+sin(2.7*x-wave)*.031;
        float left=smoothstep(.15,1.6,-x);
        y=mix(y,y+.2*left+.24*left*left,1.-narrow);
        pos=door.xy+vec2(x,y)*door.w;
        heat=.32+.55*fract(n*431.3)+.18*z;
        strength=(.53+.64*pow(n,4.))*(.68+.32*z);
        if(id>1.5)strength*=.87;
        float shimmer=pow(.5+.5*sin(t*1.3+seed.x*783.3+n*662.),6.);
        strength*=.62+.68*shimmer;
        size=.94+.8*n+.7*shimmer;
        if(n>.985){strength*=2.25;size+=1.2+3.*pow(dust.x,3.);}
        if(n<.03){size=9.+15.*dust.x;strength*=.22;}
        strength*=smoothstep(.02,.12,s)*(1.-smoothstep(.87,.99,s));
      } else {
        float depth=n*.97+.02;
        pos=vec2(fract(seed.x+.002*sin(n*150.+t*.3)),fract(dust.x-t*(.004+.006*n)));
        pos=(pos-.5)*screen*1.08+.5*screen;
        pos+=vec2(sin(wave*3.+v*26.),cos(wave*4.+n*30.))*9.;
        float rad=length((pos-door.xy)/door.w);
        float flicker=.6+.4*sin(t*.85+n*1200.);
        size=.7+1.6*depth*depth+pow(depth,22.)*3.2;
        strength=(.12+.9*pow(depth,4.))*(.19+.92*flicker)*(.35+.85*exp(-rad*.93));
        heat=.38+dust.x*.68;
        if(n>.995){size=8.+12.*dust.x;strength*=.36;}
        z=n*2.-1.;
      }
      vec2 delta=(pos-mouse)/door.w;
      float hit=exp(-dot(delta,delta)*15.)*force;
      pos+=hit*(delta+vec2(-delta.y,delta.x)*.55)*door.w*.58;
      pos+=vec2(mouse/screen-.5)*z*(17.+n*10.)*force;
      strength+=hit*strength*1.25;
      float edge=(abs(pos.x-door.x)-.5*door.z)/door.w;
      float inY=smoothstep(-1.04,-.98,(pos.y-door.y)/door.w)*(1.-smoothstep(-.04,.01,(pos.y-door.y)/door.w));
      strength*=mix(1.,smoothstep(-.01,.065,edge),inY);
      vec2 uv=pos/screen;
      float allow=smoothstep(.29,.585,uv.x+.32*smoothstep(.59,.9,uv.y));
      if(narrow>.5)allow=smoothstep(.32,.55,uv.y)*(.15+.85*smoothstep(.11,.52,uv.x+.4*smoothstep(.6,.8,uv.y)));
      strength*=.045+.96*allow;
      strength*=smoothstep(.045,.17,uv.y)*(1.-smoothstep(.87,1.02,uv.y));
      gl_Position=vec4((pos/screen*2.-1.)*vec2(1.,-1.),0.,1.);
      gl_PointSize=max(1.,size*dpr);
      // A warmer band near the light, muted highlights at its outer edges.
      float nearDoor=1.-smoothstep(.08,1.15,abs(pos.x-door.x)/door.w);
      vec3 hot=mix(vec3(.96,.54,.18),vec3(1.,.84,.53),clamp(heat,0.,1.));
      hot=mix(hot,vec3(1.,.78,.39),nearDoor*.32);
      tint=vec4(hot,strength*(.78+.09*nearDoor));
    }
  `,
    ),
  );
  gl.attachShader(
    prog,
    shader(
      gl.FRAGMENT_SHADER,
      `
    precision mediump float;
    varying vec4 tint;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float d=dot(q,q);
      float glow=.36*exp(-3.6*d)+.84*exp(-13.*d);
      gl_FragColor=vec4(tint.rgb*(glow*tint.a),1.);
    }
  `,
    ),
  );
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  let state = 91347;
  const rnd = () => (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296;
  const gauss = () => Math.sqrt(-2 * Math.log(0.0001 + rnd() * 0.9999)) * Math.cos(6.283 * rnd());
  const count = 93500,
    points = new Float32Array(count * 6);
  for (let i = 0; i < count; i++) {
    const k = i % 20,
      id = k < 7 ? 0 : k < 11 ? 1 : k < 14 ? 2 : k < 17 ? 3 : 4;
    let strand = rnd() < 0.49;
    points.set(
      [
        rnd(),
        strand ? Math.round(gauss() * 3) * 0.16 : gauss() * 0.84,
        id,
        rnd(),
        rnd(),
        gauss() * (strand ? 0.095 : 1.6),
      ],
      i * 6,
    );
  }
  let buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  function attr(name, n, o) {
    let k = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(k);
    gl.vertexAttribPointer(k, n, gl.FLOAT, false, 24, o);
  }
  attr('seed', 4, 0);
  attr('dust', 2, 16);
  const u = {};
  for (const name of ['door', 'screen', 'mouse', 't', 'dpr', 'force', 'narrow'])
    u[name] = gl.getUniformLocation(prog, name);
  let mobile = false;
  function resize(w, h, door) {
    const dpr = Math.min(2, Math.max(1, devicePixelRatio)),
      d = door;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    mobile = w <= 760 || w / h <= 0.8;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.screen, w, h);
    gl.uniform4f(u.door, d.x, d.y, d.w, d.h);
    gl.uniform1f(u.dpr, dpr * (mobile ? 0.94 : 1.25));
    gl.uniform1f(u.narrow, +mobile);
  }
  function draw(t, mouse) {
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.t, t);
    gl.uniform2f(u.mouse, mouse.x, mouse.y);
    gl.uniform1f(u.force, mouse.a);
    gl.drawArrays(gl.POINTS, 0, mobile ? 51500 : count);
  }
  return { draw, resize };
};

// Scrolling moves the page natively. Only the visible doorway needs a draw loop.
window.portalScene = function () {
  const hero = document.querySelector('#hero'),
    door = hero.querySelector('video'),
    canvas = hero.querySelector('canvas');
  const tunnel = hero.parentElement;
  const projects = document.querySelector('#homeProjects');
  const supportsStage = CSS.supports('animation-timeline', 'scroll(root block)') &&
    CSS.supports('animation-range', '0px 34svh') && CSS.supports('translate', '0 1px');
  let leaveTimer = 0, onStage = false, threshold = 54;
  function prepare(motion) {
    tunnel.removeAttribute('data-live');
    onStage = motion && supportsStage;
    if (onStage) tunnel.dataset.stage = 'intro';
    else delete tunnel.dataset.stage;
  }
  function reveal(next) {
    if (tunnel.dataset.stage === next) return;
    tunnel.dataset.stage = next;
    clearTimeout(leaveTimer);
    if (next === 'intro') run();
    else leaveTimer = setTimeout(run, 500);
  }
  projects.addEventListener('focusin', () => {
    if (!onStage || tunnel.dataset.stage !== 'intro') return;
    reveal('projects');
    window.scrollTo(0,projects.offsetTop);
  });
  const mouse = { x: 0, y: 0, a: 0 },
    target = { ...mouse };
  let field;
  try {
    field = makeField(canvas);
  } catch (e) {
    console.warn('静态光门', e);
  }
  let active = false,
    visible = false,
    playing = false,
    frame = 0,
    elapsed = 0,
    last = 0,
    previous = -1;
  let geometry;
  function measure() {
    if (!active) return;
    const w = hero.clientWidth,
      h = hero.clientHeight;
    if (!w || !h) return;
    const x = door.offsetLeft,
      y = door.offsetTop;
    const key = [w, h, x, y, door.offsetWidth, door.offsetHeight, devicePixelRatio].join('/');
    if (key === geometry) return;
    geometry = key;
    tunnel.style.setProperty('--door-x', x + 'px');
    threshold = Math.min(68, Math.max(32, h * .066));
    field?.resize(w, h, { x, y, w: door.offsetWidth * 0.135, h: door.offsetHeight * 0.42 });
    mouse.x = target.x = x;
    mouse.y = target.y = h * 0.52;
    mouse.a = target.a = 0;
    field?.draw(elapsed, mouse);
  }
  function render(now) {
    const dt = Math.min(0.05, (now - last) * 0.001);
    last = now;
    elapsed += dt;
    const coeff = 1 - Math.exp(-dt * 7);
    for (const name of ['x', 'y', 'a']) mouse[name] += (target[name] - mouse[name]) * coeff;
    // Counter the source footage's slow dolly so the door sill stays in place.
    if (previous !== door.currentTime) {
      previous = door.currentTime;
      const v = Math.min(1, previous / 10);
      door.style.transform = `translateX(-50%) scale(${1 / (1 + 0.19 * v + 0.2 * v * v)}) translateY(-${78 + 1.8 * v + v * v}%)`;
    }
    field?.draw(elapsed, mouse);
    frame = requestAnimationFrame(render);
  }
  function run() {
    const next = active && visible && tunnel.dataset.stage !== 'projects' && !document.hidden && !document.body.classList.contains('noMotion');
    if (next === playing) return;
    playing = next;
    if (next) {
      last = performance.now();
      frame = requestAnimationFrame(render);
      door.muted = true;
      door.play().catch(() => {});
    } else {
      cancelAnimationFrame(frame);
      door.pause();
      target.a = 0;
    }
  }
  hero.addEventListener('pointermove', (e) => {
    if (!playing || e.pointerType === 'touch') return;
    target.x = e.clientX;
    target.y = e.clientY + (onStage ? 0 : scrollY);
    target.a = 1;
  });
  hero.addEventListener('pointerleave', () => (target.a = 0));
  new ResizeObserver(measure).observe(hero);
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.intersectionRatio > 0.05;
      run();
    },
    { threshold: [0, 0.05, 0.1] },
  ).observe(hero);
  function updateHeader() {
    if (!active) return;
    if (onStage) {
      if (scrollY >= threshold) reveal('projects');
      else if (scrollY <= threshold * .3) reveal('intro');
    }
    document.body.classList.toggle('atStart', onStage ? tunnel.dataset.stage === 'intro' : scrollY < 30);
  }
  document.addEventListener('visibilitychange', run);
  addEventListener('scroll', updateHeader, { passive: true });
  canvas.addEventListener('webglcontextrestored', () => {
    geometry = null;
    field = makeField(canvas);
    measure();
  });
  return {
    prepare,
    set(on) {
      active = on;
      if (on) {
        measure();
        updateHeader();
        if (onStage && !tunnel.hasAttribute('data-live')) {
          // Initial hashes and Back restoration should not replay the entrance.
          void tunnel.offsetHeight;
          tunnel.setAttribute('data-live','');
        }
      } else {
        clearTimeout(leaveTimer);
        tunnel.removeAttribute('data-live');
      }
      run();
    },
  };
};

// Carry the light out of the door. Two moving ribbons share a sampled path
// with their grains, so the particles travel with the cloth instead of blinking.
window.projectLight = function (canvas, archive = false) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const tunnel = canvas.closest('#tunnel');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin, cos, PI} = Math;
  let w=0, h=0, frame=0, last=0, elapsed=0, visible=false;
  let seed=7428363;
  const random = () => (seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296;
  const normal = () => random()+random()+random()-1.5;
  const grains=Array.from({length:5000},(_,i)=>({
    x:random(), v:normal()*.97, phase:random()*2*PI, speed:.024+random()*.037,
    offset:normal()*(i%6 ? 13 : 105), size:.53+1.3*random()**3,
  }));
  const halo=document.createElement('canvas');
  halo.width=halo.height=96;
  const brush=halo.getContext('2d');
  const g=brush.createRadialGradient(48,48,0,48,48,48);
  g.addColorStop(0,'#ffe7ac');
  g.addColorStop(.14,'#ffc57375');
  g.addColorStop(.48,'#ffa44024');
  g.addColorStop(1,'#ff932500');
  brush.fillStyle=g;
  brush.fillRect(0,0,96,96);
  function glow(x,y,r,alpha) {
    ctx.globalAlpha=alpha;
    ctx.drawImage(halo,x-r,y-r,r*2,r*2);
  }
  const N=144, path=new Float32Array(N+1), width=new Float32Array(N+1);
  function draw(t) {
    const compact=w<760, middle=archive ? (compact ? .73 :w<=900 ? .41 :.5) : .5;
    const amp=Math.min(h*.235,w*(compact ? .24 :.112));
    const phase=t*.46;
    const count=Math.min(grains.length,Math.round(w*(archive?2.9:compact?3.4:1.76)));
    ctx.clearRect(0,0,w,h);
    ctx.globalCompositeOperation='lighter';
    for (let layer=1;layer>=0;layer--) {
      const energy=layer ? .54 :1;
      // The shallow archive masthead retains the quiet horizon of the doorway.
      for (let j=0;j<=N;j++) {
        const x=j/N, u=x-middle;
        const fold=sin(14*x+.5-phase*.84);
        if (archive) {
          const slope=sin(9*u+.16);
          path[j]=h*(compact ? .55 :.645)+amp*(layer?-.48*slope+.43*fold:.62*slope+.12*fold);
          width[j]=amp*(.14+.53*sin(10*x+1.6))*(layer ? .85 :1);
        } else {
          const swing=sin(7.25*u-.47+.62*sin(phase))*(compact ? .51 :.94);
          path[j]=h*.548+amp*(layer ? .37-swing*.85+.48*fold :
            swing*.87+.37*sin(13*x-1.7-phase)-.28*Math.exp(-22*(u+.09)**2));
          width[j]=amp*(.21+.34*sin(11*u+1.1-phase*.78))*(layer?1.18:1);
        }
      }
      if (!archive) {
        for(let j=0;j<=N;j+=6) {
          glow(w*j/N,path[j],Math.min(w*.215,175),energy*(.071+.033*cos(j*.09-phase*1.7)));
        }
      }
      const strands=archive?38:27;
      ctx.strokeStyle='#f3bd72';
      for(let i=0;i<strands;i++){
        const v=grains[i+6].v*1.18;
        ctx.beginPath();
        for(let j=0;j<=N;j++){
          const x=j/N;
          ctx.lineTo(x*w,path[j]+width[j]*v+amp*.063*sin(16*x+v-phase*1.3)+sin(24*x+i-t)*2);
        }
        ctx.globalAlpha=energy*(.04+.085*(.5+.5*sin(5*i+t*.63)));
        ctx.lineWidth=.48+grains[i].size*.23;
        ctx.stroke();
      }
      ctx.fillStyle=layer?'#eab775':'#ffda96';
      for(let i=0;i<count;i++) {
        const q=grains[i];
        const x=(q.x+(layer ? .35 :0)+q.speed*t*(layer ? .64 :1))%1;
        const j=Math.floor(x*N), u=x*N-j;
        const y=path[j]+(path[j+1]-path[j])*u+(width[j]+(width[j+1]-width[j])*u)*q.v
          +Math.min(amp/100,1)*q.offset+amp*.063*sin(16*x+q.v-phase*1.3);
        const a=energy*(.20+.65*(.5+.5*sin(q.phase+t*1.86))**3);
        ctx.globalAlpha=a;
        ctx.fillRect(x*w,y,q.size,q.size);
        if (i%73===0) glow(x*w,y,6+q.size*4,a);
      }
      // A few glints ride the braid a little faster than the surrounding dust.
      if (!archive) for (let i=0;i<5;i++) {
        const x=(i*.207+t*(.083-.026*layer)+layer*.24)%1;
        const j=Math.floor(x*N);
        const y=path[j]+(path[j+1]-path[j])*(x*N-j);
        glow(x*w,y,34,energy*.53);
        glow(x*w,y,8,energy*.95);
      }
    }
    ctx.fillStyle='#ffdb94';
    for(let i=0;i<Math.min(1200,w);i++){
      const q=grains[i];
      ctx.globalAlpha=.13+.29*(.5+.5*sin(q.phase*87+t));
      ctx.fillRect(((q.x+t*q.speed*.12)%1)*w, (q.phase/(PI*2)+1-t*q.speed*.14%1)%1*h,q.size,q.size);
    }
    ctx.globalAlpha=1;
  }
  function tick(now) {
    if (now-last>=31) {
      elapsed+=Math.min(.08,(now-last)/1000);
      last=now;
      draw(elapsed);
    }
    frame=requestAnimationFrame(tick);
  }
  function run() {
    const play=visible && !archive && !document.hidden && !reduced.matches &&
      tunnel.dataset.stage!=='intro' && !canvas.closest('[hidden]');
    if (play && !frame) {
      last=performance.now();
      frame=requestAnimationFrame(tick);
    } else if (!play && frame) {
      cancelAnimationFrame(frame);
      frame=0;
    }
  }
  function resize() {
    if (!canvas.clientWidth || !canvas.clientHeight) return;
    w=canvas.clientWidth;
    h=canvas.clientHeight;
    const scale=Math.min(devicePixelRatio,2,(archive?3200:2200)/w);
    canvas.width=Math.round(w*scale);
    canvas.height=Math.round(h*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
    draw(elapsed);
  }
  const sizing=new ResizeObserver(resize);
  sizing.observe(canvas);
  resize();
  if (archive) return () => sizing.disconnect();
  // The home canvas persists across routes. Stop work off stage and in hidden tabs.
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    run();
  }).observe(canvas);
  new MutationObserver(run).observe(tunnel,{attributes:true,attributeFilter:['data-stage','data-live']});
  document.addEventListener('visibilitychange',run);
  reduced.addEventListener('change',run);
};
