const $=id=>document.getElementById(id);
const texts=['NORI Lightweight Water Bottle 350 mL','NORI Botol air ringan 350 mL'];
const list=[
 {id:'US-1',name:'TikTok · 美国',kind:'转商品描述',draft:texts[0],lang:'英语草稿'},
 {id:'MY-1',name:'Shopee · 马来西亚',kind:'翻译叠字',draft:texts[1],lang:'马来语译稿',image:'approved.png',read:'NORI Botol air ringan 350  mL'},
 {id:'MY-2',name:'TikTok · 马来西亚',kind:'翻译叠字',draft:texts[1],lang:'马来语译稿',image:'mismatch.png',read:'NORI Botol air ringan 3500 mL'},
 {id:'NEW-1',name:'未配置站点',kind:'人工复核',draft:'需先确认目标语言与图位',lang:'目标文案'}
];
let active=list[2];
function check(d){
 const read=d.fixed?list[1].read:d.read;
 const same=read&&read.replace(/\s+/g,' ')===d.draft;
 const bad=read&&!same;
 const todo=bad?'规格异常':read?'待确认':d===list[0]?'需换图':'缺规则';
 const label=d.done?(read?'已确认':d===list[0]?'待换图':'待补资料'):todo;
 const tip=bad?'成图多了一个 0，350 mL 变成了 3500 mL。已暂停交付，请换用修正版再核对。':
 read?(d.done?'本次样图已确认，可下载示例图。':'成图与译稿中的规格一致。请核对实际样图后确认。'):
 d===list[0]?'本例将卖点移入商品描述。请准备无叠字的图片，草稿保留待审。':'当前没有匹配的站点规则，需先核实图位和目标语言。';
 return {read,bad,label,tip,tone:bad?'warn':read?'ok':'info'};
}
const buttons=list.map(d=>{
 const b=document.createElement('button');b.innerHTML='<span><small>'+d.id+'</small>'+d.name+'</span><span class="tag"></span>';
 b.onclick=()=>{active=d;draw()};document.querySelector('nav').append(b);return b
});
function draw(){
 const d=active,{read,bad,label,tip,tone}=check(d);
 list.forEach((item,i)=>{const status=check(item),tag=buttons[i].querySelector('.tag');tag.textContent=status.label;tag.dataset.tone=status.tone;buttons[i].setAttribute('aria-pressed',d===item)});
 $('counter').textContent='已处理 '+list.filter(x=>x.done).length+' / 4';
 $('sku').textContent=d.id+'　/　'+d.kind;
 $('site').textContent=d.name;
 $('state').textContent=label;$('state').dataset.tone=tone;
 $('lang').textContent=d.lang;$('translation').textContent=d.draft;
 $('detected').textContent=read||'未生成叠字图';
 $('proof').hidden=!read;$('draft').hidden=!!read;
 if(read){$('proof').src=d.fixed?'approved.png':d.image;$('proof').alt=read;$('save').href=$('proof').src}
 $('draft').textContent=d.draft;
 $('caption').textContent=read?(d.fixed?'修正后成图':'翻译成图'):d.kind;
 $('note').dataset.tone=tone;$('note').textContent=d.done&&!read?'已记录并保留待办。'+tip:tip;
 $('action').textContent=bad?'换用 350 mL 修正版':read?'确认示例图':d===list[0]?'标记待换图':'标记待补资料';
 $('action').hidden=!!d.done;$('save').hidden=!(read&&d.done);
}
$('action').onclick=()=>{if(check(active).bad)active.fixed=true;else active.done=true;draw()};
$('reset').onclick=()=>{active.fixed=active.done=false;draw()};
$('export').onclick=()=>{
 const text=['# B350 · 商品图复核记录（合成示例）','原始规格 350 mL。仅作流程演示，未发布商品。',...list.map(d=>{
 const result=check(d);return '## '+d.id+' · '+d.name+' · '+result.label+'\n'+d.draft+'\n'+(result.read?'成图识别 '+result.read+'\n':'')+(d.fixed?'已替换 3500 mL 的异常图。\n':'')+result.tip})].join('\n\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/markdown;charset=utf-8'}));a.download='B350-review.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
};
draw()
