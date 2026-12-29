// Original, procedural jacket prints. The type, spine and page block are separate CSS layers.
(() => {
  const W = 600, H = 840, cache = new Map();
  const {sin, cos, PI, floor} = Math, turn = 2 * PI;
  const stock = {horizon:'#11162d', streams:'#102945', pages:'#c93e25', orbit:'#103a34', stars:'#32245b', compass:'#972719'};
  function seeded() {
    let n = 68819;
    return () => (n = (1664525 * n + 1013904223) >>> 0) / 4294967296;
  }

  // Small tile shared by every cover, irregular flecks in the ink and paper.
  const grain = document.createElement('canvas');
  grain.width = 287;
  grain.height = 331;
  function makeGrain() {
    const c = grain.getContext('2d');
    if (!c) return;
    const rnd = seeded();
    const pixels = c.createImageData(grain.width, grain.height);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const n = rnd()+rnd()-1;
      pixels.data[i] = n > 0 ? 255 : 32;
      pixels.data[i+1] = n > 0 ? 239 : 23;
      pixels.data[i+2] = n > 0 ? 206 : 26;
      pixels.data[i+3] = Math.abs(n) * (rnd() < .016 ? 145 : 46);
    }
    c.putImageData(pixels,0,0);
  }

  function illustrate(c, motif) {
    const random = seeded();
    const paint = (ink, x, y, w, h) => {
      c.fillStyle = ink;
      c.fillRect(x,y,w,h);
    };
    const disk = (x,y,r,ink) => {
      c.fillStyle = ink;
      c.beginPath(); c.arc(x,y,r,0,turn); c.fill();
    };
    function draw(shape, fill, edge, width = 1) {
      const path = new Path2D(shape);
      if (fill) { c.fillStyle=fill; c.fill(path,'evenodd'); }
      if (edge) { c.strokeStyle=edge; c.lineWidth=width; c.stroke(path); }
    }
    function lines(points, ink, w = 1) {
      c.strokeStyle=ink; c.lineWidth=w; c.beginPath();
      for (const [x,y] of points) c.lineTo(x,y);
      c.stroke();
    }
    function fade(y, bottom, ...colors) {
      const g = c.createLinearGradient(0,y,0,bottom);
      colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
      return g;
    }
    function glow(x,y,r, ink) {
      const g = c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,ink); g.addColorStop(1,ink.slice(0,7)+'00');
      paint(g,x-r,y-r,r*2,r*2);
    }
    function star(x,y,r,color) {
      c.save(); c.translate(x,y); c.scale(r,r);
      draw('M0 -1 Q.06 -.09 .76 0 Q.06 .09 0 1 Q-.06 .09 -.76 0 Q-.06 -.09 0 -1',color);
      c.restore();
    }
    function horizon() {
      paint(fade(218,H,'#11162d','#1e3563','#0c0d19'),0,218,W,H-218);
      glow(303,525,311,'#548dd7ae');
      for (let i=0;i<440;i++) disk(random()*W,262+random()*570,.42+random()*1.3,'#ffefccab');
      for(const [x,y] of [[72,394],[415,308],[478,697],[174,747]])star(x,y,10,'#fff2cf');
      c.save(); c.translate(300,523); c.rotate(-.29);
      const filament=(rx,ry,a,b,ink,w)=>{
        c.beginPath(); c.ellipse(0,0,rx,ry,0,a,b);
        c.strokeStyle=ink; c.lineWidth=w; c.stroke();
      };
      for(let i=0;i<34;i++) filament(98+i*2,102+i*2,PI,turn,'#ffd69962',1);
      glow(0,0,193,'#ffaa4dff');
      disk(0,0,112,'#fff1c5'); disk(0,0,108,'#070810');
      for(let i=0;i<95;i++) {
        const a=i/95;
        filament(139+248*a,18+66*a,0,PI,i%9===0?'#ffefd6':'#ffc48784',i%9===0?2.3:1);
      }
      filament(139,16,0,PI,'#ffffed',6);
      filament(132,132,0,PI,'#ffbe69',1.4);
      c.restore();
    }
    function streams() {
      paint(fade(295,694,'#102945','#144873','#297483','#e3b668'),0,295,W,400);
      for(let i=0;i<87;i++)disk(random()*W,280+random()*253,.3+random()*1.65,'#ffeac093');
      star(429,349,21,'#ffe6a1');
      star(127,432,11,'#fcdb96');
      // Two windswept, gold-edged sails and their reflections.
      for(let i=0;i<17;i++) {
        draw('M-60 '+(534+i*6)+' Q350 '+(535+i*5)+' 610 '+(375+i*8),null,'#ffda8c45',1.2);
      }
      draw('M277 309 Q248 419 92 603 Q180 572 283 590 Z','#e2aa58');
      draw('M269 352 Q232 460 119 588 Q187 566 274 581Z','#fff0c8');
      draw('M292 300 Q438 385 474 585 Q420 552 302 590Z','#f7dfab');
      draw('M293 300 Q390 425 354 570 Q405 552 473 585 Q451 414 293 300','#fffae0');
      draw('M293 300 Q436 383 474 585 Q497 412 293 300','#dea253');
      for(let i=0;i<17;i++) {
        const t=i/17;
        draw('M294 304 Q'+(302+133*t)+' 422 '+(301+167*t)+' '+(583-21*sin(t*PI)),null,'#c18a3b66',1.2);
      }
      lines([[286,289],[294,606]],'#ffe8ae',3);
      draw('M286 289 L228 300 L286 310Z','#ed6936');
      draw('M64 604 Q290 634 509 597 L452 650 L142 648 Z','#071c37','#ffeab8',4);
      paint(fade(630,840,'#1b6380','#092036'),0,630,W,210);
      for(let i=0;i<46;i++) {
        const y=615+i*5.5;
        const wave=x=>y+sin(x*.018+i*.18)*14+cos(x*.011+i*.1)*8;
        const row=[];
        for(let x=0;x<=W;x+=4)row.push([x,wave(x)]);
        lines(row,i%4===0?'#e8b557':'#86bcbd',i%4===0?2.5:1);
        for(let j=0;j<14;j++){
          const x=random()*W;
          paint(Math.abs(x-295)<106?'#f9d888':'#103854',x,wave(x)+random()*6,random()*45,.7+random()*2.5);
        }
      }
    }
    function pages() {
      c.save(); c.translate(303,543); c.rotate(-.39);
      for(let i=0;i<4;i++) {
        const x=-246+i*80, y=-65-i*24;
        paint('#102c42',x,y,230,396);
        paint('#f1c68e',x,y,215,364);
        for(let j=0;j<5;j++)paint('#ad512d',x+5+j*3,y+10,1,354);
        paint('#ffedc8',x+20,y-15,210,378);
        draw('M'+(x+20)+' '+(y+363)+'l80 65h216l-86 -65Z','#192335');
      }
      draw('M14 -152H155L226 -84V267H14Z','#fbecc5');
      draw('M155 -152V-84H226Z','#d19053');
      draw('M155 -84L226 -13V-84Z','#122e41');
      for(let j=0;j<12;j++) paint('#102940',44,-61+j*12,j%4===3?86:143,3);
      disk(133,182,74,'#d53d22');
      draw('M133 108A74 74 0 0 0 133 256Z','#11283a');
      c.restore();
    }
    function orbit() {
      const gold='#f7d698';
      for(let i=0;i<450;i++){
        const x=random()*W, y=278+random()*H;
        if(i%18===0) star(x,y,4+random()*8,gold);
        else disk(x,y,random()*1.9,'#f8d699c2');
      }
      c.save(); c.translate(302,564);
      function ring(rx,ry,angle,width,ink=gold) {
        c.beginPath(); c.ellipse(0,0,rx,ry,angle,0,turn);
        c.strokeStyle=ink; c.lineWidth=width; c.stroke();
      }
      glow(0,0,284,'#bd913d5e');
      for(const r of [134,183,229,240,246,271])ring(r,r,0,r===246?3:1);
      for(let i=0;i<144;i++) {
        const a=turn*i/144;
        const r=i%6===0?254:264;
        lines([[r*sin(a),r*cos(a)],[271*sin(a),271*cos(a)]],gold,i%6===0?3:1);
        const len=124+12*sin(i*turn/12)+18*sin(i*turn/24);
        lines([[59*sin(a),59*cos(a)],[len*sin(a),len*cos(a)]],gold,1.5);
      }
      for(const angle of [-.48,.88,1.7])ring(410,88,angle,2.5);
      ring(420,94,-.48,1.1);
      for(const a of [.66,2.14,3.7,5.46]){
        disk(183*cos(a),183*sin(a),13,gold);
        disk(183*cos(a)+6,183*sin(a)-3,10,'#103a34');
      }
      disk(0,0,54,gold); disk(0,0,48,'#103a34');
      star(0,0,68,gold);
      c.restore();
      // Feather the long orbit paths as they reach the title block.
      paint(fade(277,334,stock.orbit,stock.orbit+'00'),0,0,W,335);
    }
    function stars() {
      const sky=fade(282,775,'#32245b','#64488a','#ef8994','#ffbc75');
      paint(sky,0,282,W,495);
      for(let i=0;i<140;i++) {
        const x=5*floor(random()*120), y=295+floor(random()*74)*5;
        paint('#ffe2a9b0',x,y,4,4);
        if(i%12===0){paint('#fff2bc',x-5,y,15,5);paint('#ffefad',x,y-5,5,15);}
      }
      // The centre and its four direct neighbours are the first move of the puzzle.
      const pixelStar = ['00011000','00011000','00111100','11111111','01111110','00111100','01100110','01000010'];
      for(const [col,row] of [[0,0],[0,1],[0,-1],[1,0],[-1,0]]){
        const x=300+col*122, y=460+row*119, u=col||row?8:13;
        glow(x,y,88,'#ffc938ae');
        pixelStar.forEach((bits,j)=>{
          for(let i=0;i<bits.length;i++) if(bits[i]==='1'){
            paint('#d77940',x+(i-4)*u,y+(j-3)*u,u,u*1.2);
            paint(j<4?'#fff8b4':'#ffce58',x+(i-4)*u,y+(j-4)*u,u,u);
          }
        });
      }
      for(let k=0;k<4;k++){
        const ink=['#cd6380','#813e79','#462f68','#241e49'][k];
        for(let i=0;i<75;i++){
          const x=8*i;
          const y=8*floor(81+k*6+sin(i*.14+k)*4+sin(i*.29+k*2)*2+random()*1.8);
          paint(ink,x,y,8,340);
        }
      }
      for (let j=0;j<24;j++) {
        const x=8*floor(random()*75), y=8*floor(87+random()*15-16*Math.abs(x-300)/300);
        const ink=j<11?'#352055':'#1a173a';
        paint(ink,x,y,8,H-y);
        for(let i=0;i<16;i++){
          const span=8*floor(i/3);
          paint(ink,x-span,y+i*8,span*2+8,8);
        }
      }
    }
    function compass() {
      paint(fade(260,H,'#972719','#c3482a','#8a1a17'),0,260,W,H-260);
      const gold='#ffda88';
      glow(300,520,320,'#ec992c77');
      c.save(); c.translate(300,520);
      for(const r of [111,134,158,199,206,235,242,264]) {
        c.beginPath(); c.arc(0,0,r,0,turn); c.strokeStyle=gold; c.lineWidth=r===206?4:1.5; c.stroke();
      }
      for(let i=0;i<96;i++) {
        c.rotate(turn/96); lines([[0,208],[0,i%4?222:233]],gold,i%4?1.4:3);
        if(i%12===0) {
          draw('M0 -196 L10 -177 L0 -160 L-10 -177 Z',gold);
          star(0,253,8,gold);
        }
        if(i%24===0) {
          draw('M0 0 C-99 -66 -18 -143 0 -87 C18 -143 99 -66 0 0Z',gold,'#b33123',3);
          draw('M0 -18 Q-25 -58 0 -80 Q25 -58 0 -18Z','#c64529');
        }
        if(i%6===0) disk(0,146,4,gold);
      }
      disk(0,0,24,gold); paint('#a53419',-10,-10,20,20);
      c.restore();
    }

    paint(stock[motif],0,0,W,H);
    ({horizon, streams, pages, orbit, stars, compass})[motif]();
    c.fillStyle=c.createPattern(grain,'repeat');
    c.fillRect(0,0,W,H);
  }

  // Verso plates reserve the middle of the cloth for the live case copy.
  function verso(c, motif) {
    const cloth = stock[motif], random = seeded();
    const ink = '#ffe9b5';
    const foil = c.createLinearGradient(24, 0, 552, 265);
    const tones = ['#cd914e','#fff2bc','#d9a356','#fff3c9','#c38943'];
    tones.forEach((v,i) => foil.addColorStop(i/4, v));
    function shape(d, fill, stroke, width = 1.6) {
      const p = typeof d === 'string' ? new Path2D(d) : d;
      if (fill) { c.fillStyle = fill; c.fill(p); }
      if (stroke) { c.lineWidth = width; c.strokeStyle = stroke; c.stroke(p); }
    }
    function circle(x, y, r, fill, stroke, line) {
      const p = new Path2D();
      p.arc(x,y,r,0,turn); shape(p,fill,stroke,line);
    }
    function spark(x,y,r) {
      c.save(); c.translate(x,y); c.scale(r,r);
      shape('M0 -1Q.12 -.12 .8 0Q.12 .12 0 1Q-.12 .12 -.8 0Q-.12 -.12 0 -1',ink);
      c.restore();
    }
    c.save();
    c.fillStyle = cloth; c.fillRect(0,0,W,H);
    const wash = c.createRadialGradient(267,217,60,300,375,560);
    wash.addColorStop(0,'#fff6d72a'); wash.addColorStop(.5,'#fff9e900'); wash.addColorStop(1,'#200b154b');
    c.fillStyle = wash; c.fillRect(0,0,W,H);
    // Engraved waves below the caption. Registration lines stop at the inner rule.
    c.save(); c.beginPath(); c.rect(43,635,514,162); c.clip();
    for(let i=0;i<36;i++){
      const d = new Path2D();
      for(let x=40;x<=560;x+=3) d.lineTo(x,691+4.6*i+28*sin(.013*x+.063*i)+10*cos(.027*x-.12*i));
      shape(d,null,i%5===0 ? foil : ink+'63',i%5===0 ? 1.7 : 1);
    }
    c.restore();
    shape('M29 29H571V811H29Z',null,foil,3);
    shape('M43 78Q78 78 78 43H522Q522 78 557 78V762Q522 762 522 797H78Q78 762 43 762Z',null,foil);
    for(const x of [52,548])for(const y of [52,788])spark(x,y,14);
    c.translate(300,206);
    // Sunburst clockwork framing each inset engraving.
    for(let i=0;i<144;i++){
      const a = turn*i/144, r = 124 + (i%12===0 ? 19 : i%3===0 ? 11 : 6);
      shape('M'+118*cos(a)+' '+118*sin(a)+'L'+r*cos(a)+' '+r*sin(a),null,foil,i%3===0 ? 2.4 : 1.2);
    }
    for(const side of [-1,1]){
      c.save(); c.scale(side,1);
      shape('M155 0H227M164 -6H201M164 6H201',null,foil);
      spark(185,0,20); circle(229,0,4,ink); c.restore();
    }
    circle(0,0,116,null,foil,3);
    circle(0,0,106,ink,null);
    c.save(); c.beginPath(); c.arc(0,0,104,0,turn); c.clip();
    if(motif === 'horizon'){
      circle(0,0,106,'#10162d'); c.rotate(-.3);
      circle(0,0,51,'#060716',foil,5);
      shape('M-110 0 Q0 55 110 0 Q0 37 -110 0Z',foil);
      spark(73,-37,9); spark(-52,59,12);
    }else if(motif === 'compass'){
      circle(0,0,106,'#982719'); circle(0,0,84,null,foil,3);
      for(let i=0;i<4;i++) {
        c.rotate(PI/2);
        shape('M0 0 C-65 -45 -14 -94 0 -60 C14 -94 65 -45 0 0Z',foil);
      }
      circle(0,0,9,cloth);
    }else if(motif === 'pages'){
      circle(0,0,106,'#152b3a');
      c.rotate(.43);
      shape('M-57 28L0 -86L57 28L36 66H-36Z','#ffebc2');
      shape('M0 -86L57 28L36 66H0Z','#e6b372');
      shape('M0 -89V0',null,'#152b3a',5); circle(0,0,11,'#152b3a');
      shape('M-43 72H43V85H-43ZM-38 89H38V110H-38Z',cloth);
    }else{
      circle(0,0,106,motif==='stars'?'#21153e':cloth);
      for(let i=0;i<100;i++)circle(208*random()-104,208*random()-104,.5+random(),ink);
      if(motif==='streams'){
        spark(-3,-76,13);
        shape('M-8 -56Q-28 -5 -74 27Q-39 16 -8 24Z',foil);
        shape('M2 -61Q43 -31 64 24Q25 14 2 26Z',ink);
        shape('M-78 32Q4 44 84 30L62 50H-58Z',foil);
        for(let y=54;y<105;y+=8)shape('M-100 '+y+'q25 -9 50 0t50 0t50 0t50 0',null,ink,2);
      }else if(motif==='orbit'){
        circle(0,0,76,null,foil,2); circle(0,0,59,null,foil);
        c.rotate(.32);
        shape('M0 -91L14 -14L84 0L14 14L0 91L-14 14L-84 0L-14 -14Z',foil);
        shape('M0 -91L14 -14L0 0L-14 14L0 91L0 0L-84 0L-14 -14L0 0L84 0L14 14L0 0Z',cloth);
        circle(0,0,10,cloth,ink,4);
      }else{
        for(let i=0;i<5;i++)shape('M-72 '+(100-i*14)+'l102 -106',null,['#b469ab','#ff9b85','#ffbf6b','#ffe1a3','#fff6cc'][i],9);
        c.translate(24,-26);
        for(let i=0;i<10;i++){
          const r=i%2?25:53,a=i*PI/5-PI/2;
          if(!i)c.beginPath();
          c.lineTo(cos(a)*r,sin(a)*r);
        }
        c.fillStyle=ink; c.fill(); spark(-55,-23,16); spark(53,48,12);
      }
    }
    c.restore(); c.restore();
    c.save(); c.fillStyle=c.createPattern(grain,'repeat'); c.fillRect(0,0,W,H); c.restore();
  }

  function fallback(el) {
    const frame=el.closest('.scene');
    if (!frame) return; // The index illustration is decorative.
    const project=window.benny.projects.find(p=>p.id===frame.dataset.scene);
    if (project) frame.outerHTML=window.caseCover(project,{screenOnly:true});
  }
  function draw(el) {
    const motif=el.dataset.motif;
    const back=el.hasAttribute('data-verso');
    const key=back ? 'back-'+motif : motif;
    const canvas=document.createElement('canvas');
    canvas.width=W; canvas.height=H;
    const c=canvas.getContext('2d');
    if (!c || !Object.hasOwn(stock,motif)) return back ? undefined : fallback(el);
    if (!cache.size) makeGrain();
    if (cache.has(key)) c.drawImage(cache.get(key),0,0);
    else {
      if (back) verso(c,motif);
      else illustrate(c,motif);
      cache.set(key,canvas);
    }
    el.replaceChildren(canvas);
  }
  const near=new IntersectionObserver(entries=>{
    for(const entry of entries) {
      const el=entry.target;
      if (!el.isConnected || !entry.isIntersecting) continue;
      near.unobserve(el);
      if (!el.firstChild) draw(el);
    }
  }, {rootMargin:'400px 840px'});
  customElements.define('case-figure',class extends HTMLElement {
    connectedCallback(){ if(!this.firstChild) near.observe(this); }
    disconnectedCallback(){near.unobserve(this);}
  });
})();
