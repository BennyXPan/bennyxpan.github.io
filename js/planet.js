// Procedural cloud bands on a lit sphere, with a small inertial rotation on drag.
window.venusScene = (el, animate) => {
  const gl = el.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    preserveDrawingBuffer: true,
  });
  if (!gl) {
    el.classList.add('fallback');
    return;
  }
  const program = gl.createProgram();
  function compile(type, txt) {
    const s = gl.createShader(type);
    gl.shaderSource(s, txt);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(program, s);
  }
  compile(
    gl.VERTEX_SHADER,
    'attribute vec2 xy;varying vec2 uv;void main(){uv=xy;gl_Position=vec4(xy,0.,1.);}',
  );
  compile(
    gl.FRAGMENT_SHADER,
    `
 precision highp float;
 varying vec2 uv;
 uniform float angle;
 float hash(vec3 p){
    p=fract(p*.1031);
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
 }
 float noise(vec3 p){
    vec3 k=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    vec3 i=vec3(1.,0.,0.);
    return mix(mix(mix(hash(k),hash(k+i),f.x),mix(hash(k+i.yxy),hash(k+i.xxy),f.x),f.y),
      mix(mix(hash(k+i.yyx),hash(k+i.xyx),f.x),mix(hash(k+i.yxx),hash(k+1.),f.x),f.y),f.z);
 }
 float clouds(vec3 p){
    float b=0.,a=.55;
    for(int k=0;k<5;k++){
      b+=a*noise(p);
      p=mat3(.00,.80,.60,-.8,.36,-.48,-.6,-.48,.64)*p*2.18+3.;
      a*=.51;
    }
    return b;
 }
 void main(){
   vec2 q=uv*1.44;
   float r=length(q);
   vec3 light=normalize(vec3(.66,.72,.28));
   if(r>1.){
     float f=exp(-32.*(r-1.))*.49+exp(-6.*(r-1.))*.13;
     gl_FragColor=vec4(1.,.62,.22,f*(.04+max(dot(q,light.xy),0.)));
     return;
   }
   vec3 norm=vec3(q,sqrt(1.-r*r));
   vec3 p=norm; p.xy=mat2(.9063,.4226,-.4226,.9063)*p.xy;
   float a=angle+sin(p.y*3.1)*.45+sin(p.y*4.2+.6)*.22;
   p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xz;
   vec3 w=p*vec3(2.2,3.,2.2);
   float turb=clouds(w*1.9);
   float eddy=clouds(w+vec3(turb*.9,turb*.32,turb*.6));
   w.y+=.65*(eddy-.5)+turb*.32;
   float c=clouds(w*vec3(2.4,6.5,2.4)+eddy*2.5)*.54+eddy*.46;
   vec3 col=mix(vec3(.39,.15,.045),vec3(.96,.64,.26),smoothstep(.28,.62,c));
   col=mix(col,vec3(1.,.946,.775),smoothstep(.45,.73,c+.04*sin(39.*w.y)));
   float sun=dot(norm,light);
   float rim=pow(1.-norm.z,2.);
   col*=vec3(.017,.018,.022)+vec3(1.32,1.23,1.08)*pow(max(0.,sun*.95+.04),.76);
   col+=vec3(1.,.64,.24)*rim*max(.04,sun)*.95;
   col+=vec3(1.,.92,.77)*pow(r,86.)*(.05+.9*max(0.,sun));
   col+=.03*(hash(gl_FragCoord.xyz)-.5);
   gl_FragColor=vec4(col,1.-smoothstep(.995,1.,r));
 }`,
  );
  gl.linkProgram(program);
  gl.useProgram(program);
  const attr = gl.getAttribLocation(program, 'xy'),
    loc = gl.getUniformLocation(program, 'angle');
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(attr);
  if (innerWidth < 600 && el.width > 560) el.width = el.height = 560;
  gl.viewport(0, 0, el.width, el.height);
  let a = 0.71,
    last = 0,
    spin = 0,
    drag = null,
    active = animate,
    visible = true,
    disposed = false,
    timer;
  function paint() {
    gl.uniform1f(loc, a);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function tick(now) {
    if (!active || !visible || disposed || document.hidden) return;
    if (now - last >= 48) {
      a += Math.min(70, now - last) * 0.000065 + spin;
      spin *= 0.89;
      last = now;
      paint();
    }
    timer = requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(timer);
    if (!disposed) tick(performance.now());
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  observer.observe(el);
  document.addEventListener('visibilitychange', refresh);
  el.onpointerdown = (e) => {
    drag = e.clientX;
    spin = 0;
    el.setPointerCapture(e.pointerId);
  };
  el.onpointermove = (e) => {
    if (drag === null) return;
    spin = (e.clientX - drag) * 0.005;
    a += spin;
    drag = e.clientX;
    paint();
  };
  el.onlostpointercapture = () => (drag = null);
  paint();
  refresh();
  return {
    pause(paused) {
      active = !paused;
      refresh();
    },
    destroy() {
      disposed = true;
      observer.disconnect();
      cancelAnimationFrame(timer);
      document.removeEventListener('visibilitychange', refresh);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
};
