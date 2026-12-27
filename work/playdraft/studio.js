import {mountGame,bindGame,objective,controlsFor} from './engine.js';
import drafts from './samples.js';
const el=id=>document.getElementById(id);
const canvas=document.querySelector('canvas');
let active,session,sound=false,history=[];
const actions={ready:'开始试玩',run:'暂停',pause:'继续试玩',win:'再玩一局',lose:'再玩一局'};
function sync(phase){
 el('phase').textContent=({ready:'待开始',run:'试玩中',pause:'已暂停',win:'通关',lose:'本局结束'})[phase]||'本局结束';
 el('start').textContent=actions[phase]||'再玩一局';
}
function toggle(){
 const g=session.instance;
 if(g.phase==='run'){g.pause();return}
 canvas.focus({preventScroll:true});
 g.key('Enter',true);g.key('Enter',false);
}
function render(play=false){
 session?.dispose();
 const game=history.at(-1);
 el('name').textContent=game.title;
 el('range').value=game.goal;
 el('undo').disabled=history.length===1;
 el('num').textContent='v'+String(history.length).padStart(2,'0');
 el('how').textContent=controlsFor(game)+'。按 P 暂停。';
 el('range').oninput();
 session=bindGame(canvas,game,mountGame,sync,()=>sound);
 sync('ready');
 if(play){toggle();canvas.scrollIntoView({block:'nearest'})}
}
function choose(d){
 active=d;history=[d.rules];
 for(const btn of el('list').children)btn.setAttribute('aria-pressed',String(btn.dataset.key===d.slug));
 el('prompt').textContent=d.prompt;
 const pairs=d.rules.mode==='pairs', roam=d.rules.mode==='roam';
 el('label').textContent=pairs?'配对数量':roam?'目标分数':'收集数量';
 el('range').min=pairs?4:roam?5:1;
 el('range').max=pairs?8:roam?25:6;
 render()
}
el('range').oninput=()=>{
 const goal=Number(el('range').value);
 el('val').value=goal;
 el('target').textContent=objective({...active.rules,goal})
};
el('start').onclick=toggle; el('restart').onclick=()=>render(true);
el('audio').onclick=()=>{sound=!sound;el('audio').textContent=sound?'音效开':'音效关';el('audio').setAttribute('aria-pressed',String(sound))};
el('reset').onclick=()=>choose(active);
el('undo').onclick=()=>{if(history.length>1)history.pop();render()};
el('apply').onclick=()=>{
 const goal=Number(el('range').value);
 if(history.at(-1).goal!==goal)history.push({...active.rules,goal});
 render(true)
};
for(const d of drafts){
 const b=document.createElement('button');b.textContent=d.rules.title;b.dataset.key=d.slug;
 b.onclick=()=>choose(d);el('list').append(b);
}
choose(drafts[0]);
