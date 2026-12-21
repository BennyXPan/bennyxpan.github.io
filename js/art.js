// 内页装饰，完全本地绘制。画面离开视口后暂停。
(() => {
  const canvas = document.querySelector('canvas[data-art]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const { PI, sin, cos, min, max } = Math;
  let w,h,visible=false,frame,previous=-100;
  function orbit(time) {
    const unit = min(w,h);
    ctx.save();
    ctx.translate(w/2,h/2);
    ctx.rotate(-.52 + .14*sin(time*.6));
    ctx.globalCompositeOperation = 'lighter';
    const count = Math.floor(min(420,unit*.8));
    const angle = .52+.14*sin(time*.49);
    const co = cos(angle),si = sin(angle);
    for (let i=0;i<count;i++) {
      const a = (2*PI)*i/count + time*.063;
      const center = .252 + .038*cos(3*a-time*.28);
      const radius = .116 + .027*sin(3*a-time*.32);
      const ripple = .108*sin(2*a+time*.57);
      const ca = cos(a),sa = sin(a);
      const depth = (1+sa)*.5;
      const light = .5+.5*cos(4*a+time*.33);
      ctx.strokeStyle = 'rgba(255,234,209,'+(.074+.21*light*light+.09*depth)+')';
      ctx.lineWidth = max(.4,unit*.00105);
      ctx.beginPath();
      for (let j=0;j<=72;j++) {
        const b = (2*PI)*j/72;
        const r = center + radius*cos(b);
        const x = r*ca, y = r*sa;
        const z = ripple + .132*sin(b)+.054*sin(a*3+b);
        const factor = unit*(1+ .5 * (y*si+z*co));
        ctx.lineTo(factor*x, factor*(y*co-z*si));
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
  }
  function wave(time) {
    const gap = w>840 ? 4 : 3;
    const rows = 65;
    const amplitude = min(h*.26,w*.18);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for(let row=0;row<rows;row++){
      const z = row/rows;
      const k = z*5.6 - time*.25;
      const l = 1+cos(z*10+time*.4);
      const size = .72 + z*.65;
      ctx.fillStyle='rgba(243,218,183,'+(.1+.11*l+.12*z)+')';
      for(let i=0;i<w+1;i+=gap){
        const x = i/w;
        const fx = x*7;
        const y = h*(.69+z*.42) + amplitude*(.66*sin(fx+k)+.25*cos(2*fx-2*k)+.17*sin(3*fx+k)+.27*sin(fx*.8+time*.43))*(.27+Math.abs(x-.5)*1.7);
        ctx.fillRect(i,y,size,size);
      }
    }
    ctx.restore();
  }
  const render = canvas.dataset.art === 'wave' ? wave : orbit;
  function draw(ms) {
    ctx.clearRect(0,0,w,h);
    render(ms*.001);
  }
  function animate(ms) {
    if (ms-previous >= 1000/24) {
      draw(ms);
      previous = ms;
    }
    frame = requestAnimationFrame(animate);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden || !canvas.isConnected) return;
    if (reduced.matches) draw(0);
    else frame = requestAnimationFrame(animate);
  }
  new ResizeObserver(() => {
    const scale = min(devicePixelRatio,2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w*scale);
    canvas.height = Math.round(h*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
    draw(reduced.matches ? 0 : performance.now());
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;sync()}).observe(canvas);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
})();
