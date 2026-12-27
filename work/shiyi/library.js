import docs from './samples.js';
const $=s=>document.querySelector(s), el=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
let topic='全部',focused=false,query='';
let saved=[];
try{saved=JSON.parse(localStorage.getItem('shiyi-preview-v1'))||[]}catch{}
const flags=new Set(saved);
function change(key){
 if(flags.has(key))flags.delete(key);else flags.add(key);
 try{localStorage.setItem('shiyi-preview-v1',JSON.stringify([...flags]))}catch{}
}
function openNote(d){
 const panel=$('#doc'),task=el('label',d.task);
 const tick=document.createElement('input');tick.type='checkbox';tick.checked=flags.has('task'+d.id);tick.onchange=()=>change('task'+d.id);task.prepend(tick);
 panel.replaceChildren(el('small',d.topic+'　/　'+d.kind),el('h2',d.title),...d.body.split('\n').filter(Boolean).map(x=>el('p',x)),el('strong','读完，试一试'),task);
 panel.querySelector('h2').id='article';
 $('dialog').showModal();$('dialog').scrollTop=0;
}
function rank(d){
 const t=query.toLowerCase().replace(/[\s？?，。！]/g,'');
 const terms=t.length>1?Array.from(t.slice(1),(_,i)=>t.slice(i,i+2)):[t];
 const score=x=>terms.reduce((n,w)=>n+Number(x.toLowerCase().includes(w)),0);
 const lines=d.body.split('\n').filter(Boolean);
 lines.sort((a,b)=>score(b)-score(a));
 return {d,excerpt:lines[0],weight:t?score(lines[0])*2+score(d.title+d.tags.join(' ')):1};
}
function draw(){
 $('#topics').replaceChildren();$('#cards').replaceChildren();
 $('#stars').setAttribute('aria-pressed',focused);
 for(const value of new Set(['全部',...docs.map(d=>d.topic)])){
  const btn=el('button',value);btn.setAttribute('aria-pressed',value===topic);
  btn.onclick=()=>{topic=value;draw();$('#topics').querySelector('[aria-pressed=true]').focus({preventScroll:true})};$('#topics').append(btn);
 }
 const matching=docs.filter(d=>(topic==='全部'||topic===d.topic)&&(!focused||flags.has(d.id))).map(rank).filter(x=>x.weight).sort((a,b)=>b.weight-a.weight);
 $('#title').textContent=query?'相关原文':focused?'星标收藏':'全部收藏';
 $('#count').textContent=matching.length+' 条';
 for(const {d,excerpt} of matching){
  const card=$('#note').content.firstElementChild.cloneNode(true);
  const q=s=>card.querySelector(s);
  q('.art').style.setProperty('--x',d.cover%2?'100%':'0%');q('.art').style.setProperty('--y',d.cover>1?'94%':'6%');
  q('.meta').textContent=d.topic+'　/　'+d.kind;q('b').textContent=d.title;
  q('.excerpt').textContent=excerpt;q('.read').onclick=()=>openNote(d);
  const star=q('.star');
  star.textContent=flags.has(d.id)?'★':'☆';star.setAttribute('aria-pressed',flags.has(d.id));star.setAttribute('aria-label','星标 '+d.title);
  star.onclick=()=>{change(d.id);draw();($('#cards article:nth-child('+(matching.findIndex(x=>x.d===d)+1)+') .star')||$('#stars')).focus({preventScroll:true})};
  $('#cards').append(card);
 }
 if(!matching.length)$('#cards').append(el('p',focused?'这里还没有匹配的星标，点一下卡片上的星星试试。':'没有找到相关原文。试试「偏好」「水杯」或「留白」。'));
}
$('#stars').onclick=()=>{focused=!focused;draw()};
$('#query').onsubmit=e=>{e.preventDefault();query=$('#query input').value.trim();draw()};
$('#query input').oninput=e=>{if(!e.target.value){query='';draw()}};
for(const b of $('#examples').children)b.onclick=()=>{focused=false;topic='全部';$('#query input').value=b.textContent;$('#query').requestSubmit()};
draw();
