import {patterns,samples} from './samples.js';
function findClues(brief){
  return Object.fromEntries(Object.entries(patterns).map(([key,pattern])=>
    [key,[...new Set(brief.match(new RegExp(pattern,'g'))||[])]]
  ));
}
function analyze(brief){
  const hits=findClues(brief);
  const outside=!/宠物|动物|猫|狗/.test(brief)||!/挂号|预约/.test(brief)||/取消|招聘|后台|排班|教程/.test(brief);
  const keyword=outside?'other':!!hits.time.length===!!hits.doctor.length?'ask':hits.time.length?'time':'doctor';
  return {brief,hits,keyword,model:null,quote:'',source:'rules',verbatim:false,online:false,reason:'网页版按关键词核对需求'};
}
import { $,icon,resetPrototypes,tryConflict } from './prototype.js';
import { labels,routes,plans,blocked,finding,markdown } from './spec.js';

document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const esc = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const current = () => $('brief').value.trim();
const dialog = $('dialog');
let historyRows, online, record, correction, choice, notes, drafts, busy=false, version=0;
const storageKey = 'kaigao-v2';
function save() {
  if (!record) return;
  try {
    sessionStorage.setItem(storageKey, JSON.stringify({record, correction, choice, notes, drafts, input:$('brief').value}));
  } catch { /* A disabled browser store doesn't prevent use. */ }
}
function modal(title, html, wide=false) {
  $('title').textContent=title;
  $('body').innerHTML=html;
  dialog.classList.toggle('wide',wide);
  dialog.showModal();
  $('body').scrollTop=0;
}
$('close').onclick=()=>dialog.close();
function showStatus(enabled) {
  online=enabled;
  $('availability').textContent=online?'Qwen3 4B · 本机可用':'公开示例 · 规则分析';
  $('availability').classList.toggle('offline',!online);
  $('analyze').innerHTML=online?icon('sparkles')+'本机分析':icon('git-fork')+'规则分析';
}
function placeholder(title, text, symbol='scan-text') {
  $('canvas').hidden=true;
  $('placeholder').hidden=false;
  $('placeholder').innerHTML=`${icon(symbol)}<h2>${title}</h2><p>${text}</p>`;
}
function setActive(yes) {
  for (const id of ['correct','pick','delivery','canvas']) $(id).hidden=!yes;
  $('placeholder').hidden=yes;
}
function renderEvidence() {
  const r=record;
  const [tag, explanation]=finding(r);
  const source = r.source==='history'?'历史回放':'实时推理 · '+r.seconds+'s';
  let quote = r.verbatim ? `<blockquote>${icon('quote')}<span>${esc(r.quote)}</span></blockquote>` : '';
  const warn = r.model!==r.keyword || r.model==='ask'||!r.verbatim||blocked(r);
  $('findings').innerHTML = `<div class="analysis">
    ${quote}
    ${r.model?`<div class="judge">${icon(r.source==='history'?'history':'sparkles')}Qwen3 4B <small class="source ${r.source}">${source}</small><b>${labels[r.model]}</b></div>`:
    `<div class="judge">${icon('info')}纯规则分析<b>无模型结果</b></div>`}
    <details class="rules">
      <summary class="judge">${icon('git-fork')}关键词规则${icon('chevron-down')}<b>${labels[r.keyword]}</b></summary>
      <p>时间线索　${esc(r.hits.time.join('、') || '未命中')}</p>
      <p>医生线索　${esc(r.hits.doctor.join('、') || '未命中')}</p>
      <p>${r.keyword==='other'?'未通过宠物、预约任务或排除词检查。':'两组都命中或都未命中时，规则会追问。关键词可能误读否定和转折。'}</p>
    </details>
    ${correction?`<div class="revised"><b>人工校正 · ${labels[correction.route]}</b><p>“${esc(correction.quote)}”</p></div>`:''}
    </div>
    <div class="verdict ${warn&&!correction?'amber':''}">${icon(correction||!warn?'circle-check':'circle-alert')}
    <p><b>${correction?'已校正':tag}</b>${correction?'　以你的判断为准，保留原始结果供核对。':'　'+esc(explanation)}</p></div>`;
  setActive(!blocked(r));
  if (blocked(r)) placeholder('这条需求不适用预约原型','当前只处理宠主新建门诊预约。请修改需求或切换样例。','circle-alert');
}
function updateInput() {
  $('counter').textContent=$('brief').value.length+' / 300';
  $('inputError').textContent='';
  const same = record && current()===record.brief;
  $('exampleName').textContent=same && record.source==='history'?'样例 '+record.id:'需求样例';
  if (!same || busy) {
    setActive(false);
    $('findings').innerHTML=busy?'<p class="waiting">正在核对需求与原文…</p>':'<p class="muted">分析后会显示判断依据和需要确认的问题。</p>';
    if(busy) placeholder(online?'正在本机分析':'正在核对规则','只读取当前需求，首次加载模型可能需要几秒。','sparkles');
    else placeholder('输入需求，开始对比','试着描述一个宠物医院的预约页，或选择左侧的需求样例。');
    if(!busy&&record) {
      $('findings').insertAdjacentHTML('beforeend','<button class="link" id="undoInput">'+icon('undo-2')+'恢复上次需求</button>');
      $('undoInput').onclick=()=>{$('brief').value=record.brief;updateInput();save();};
    }
  } else {
    renderEvidence();
    renderChoice();
  }
}
function setRecord(r, stored) {
  version++;
  record={...r,verbatim:!!(r.model && r.quote?.trim() && r.brief.includes(r.quote))};
  correction=stored?.correction||null;
  choice=stored?.choice||'';
  notes=stored?.notes||{};
  drafts=stored?.drafts||{};
  $('brief').value=stored?.input??record.brief;
  $('selectionHint').textContent='';
  $('note').hidden=true;
  $('revise').innerHTML=icon('pencil-line')+'编辑理由';
  resetPrototypes();
  view(false);
  showPhone(choice||'A');
  updateInput();
  save();
}
function choose(id) {
  if (!record||blocked(record)||current()!==record.brief||busy) return;
  choice=id;
  $('note').hidden=true;
  $('revise').innerHTML=icon('pencil-line')+'编辑理由';
  showPhone(id);
  renderChoice();
  save();
}
function renderChoice() {
  for(const id of ['A','B']) {
    $('choose'+id).setAttribute('aria-pressed',choice===id);
    $(id).classList.toggle('chosen',choice===id);
    $('col'+id).classList.toggle('chosen',choice===id);
    $('adopt'+id).textContent=choice===id?'已选择 '+id+' 方案':'选择 '+id+' 方案';
  }
  $('revise').hidden=$('decisionNote').hidden=!choice;
  $('review').innerHTML=icon('file-text')+(choice?'查看 '+choice+' 版设计说明':'查看设计说明')+icon('arrow-right');
  $('selectionHint').textContent=choice?'可编辑、复制或下载 Markdown':'选定方案后即可编辑和导出';
  $('selectionHint').classList.remove('error');
  $('selectionHint').hidden=!!choice;
  if (!choice) return;
  const against = correction?.route ?? (record.model===record.keyword&&record.verbatim?record.model:
    /不能换|一定得是|只约|不得换/.test(record.brief)?'doctor':'ask');
  const conflict = against!=='ask' && routes[choice]!==against;
  $('conflict').textContent=conflict?'这与“'+labels[against]+'”的判断不同，请补充改选理由。':'';
  if (!(choice in notes)) notes[choice]=conflict?'':plans[choice].reason;
  $('note').value=notes[choice];
  $('noteRead').textContent=notes[choice];
  editNote(!notes[choice].trim()||!$('note').hidden);
}
function editNote(open) {
  $('note').hidden=!open;
  $('noteRead').hidden=open;
  $('revise').innerHTML=open?icon('check')+'完成':icon('pencil-line')+'编辑理由';
}
$('note').oninput=()=>{
  notes[choice]=$('note').value;
  $('noteRead').textContent=notes[choice];
  save();
};
$('revise').onclick=()=>{
  editNote($('note').hidden || !notes[choice].trim());
  if(!$('note').hidden) $('note').focus();
};
function showPhone(id) {
  for (const k of ['A','B']) {
    $(k).classList.toggle('mobile-active',id===k);
    $('show'+k).setAttribute('aria-pressed',id===k);
  }
}
function view(compare) {
  $('try').setAttribute('aria-pressed',!compare);
  $('compare').setAttribute('aria-pressed',compare);
  $('matrix').hidden=!compare;
  $('playground').hidden=compare;
  $('reset').hidden=compare;
}
$('try').onclick=()=>view(false);
$('compare').onclick=()=>view(true);
$('reset').onclick=resetPrototypes;
$('scenario').onclick=()=>{
  tryConflict();
  showPhone('B');
  if (innerWidth<=735) $('showB').scrollIntoView({block:'start'});
};
$('matrix').innerHTML = ['A','B'].map(id=>{
  const p=plans[id];
  return `<article id="col${id}" class="column ${id==='B'?'b':''}">
    <div class="cap"><span class="letter">${id}</span><h2>${p.title}</h2></div>
    <dl>${[['适合谁','reason'],['第一屏','first'],['操作顺序','flow'],['林医生约满时','full'],['代价','cost'],['验收方法','test']].map(([name,key])=>
    `<dt>${name}</dt><dd>${p[key]}</dd>`).join('')}</dl>
    <button class="secondary" id="adopt${id}"></button></article>`;
}).join('');
for(const id of ['A','B']) {
  $('choose'+id).onclick=()=>choose(id);
  $('show'+id).onclick=()=>showPhone(id);
  $('adopt'+id).onclick=()=>{choose(id);if (innerWidth<960) $('pick').scrollIntoView();};
}
$('brief').oninput=()=>{updateInput();save();};
$('brief').onkeydown=e=>{
  if ((e.metaKey||e.ctrlKey)&&e.key==='Enter') {e.preventDefault();$('input').requestSubmit();}
};
function discardOK() {
  if (!correction && !Object.keys(drafts).length && !choice) return true;
  return window.confirm('继续会清除本次的校正、选择和说明草稿。继续吗？');
}
$('input').onsubmit=async e=>{
  e.preventDefault();
  if (busy) return;
  const brief=current();
  if(!brief) {
    $('inputError').textContent='请先输入预约需求，或选择一个样例。';
    $('brief').focus();
    return;
  }
  if (!discardOK()) return;
  const job=++version;
  busy=true;
  $('analyze').disabled=$('samples').disabled=$('brief').readOnly=true;
  $('analyze').textContent='分析中…';
  updateInput();
  let message='';
  try {
    const r=analyze(brief);
    if(job===version) {busy=false;online=r.online;setRecord(r);}
  } catch {
    message='无法完成本次分析，请调整需求后重试。之前的结果未更新。';
  } finally {
    busy=false;
    $('analyze').disabled=$('samples').disabled=$('brief').readOnly=false;
    showStatus(online);
    updateInput();
    $('inputError').textContent=message;
  }
};
$('samples').onclick=()=>{
  modal('切换需求样例',`<p class="muted">以下 20 条需求均为构造样例。选择后回放已保存的结果，点分析按钮才会重新计算。</p>
   <div class="samples">${historyRows.map((r,i)=>`<button data-sample="${i}"><span>${r.id}</span>${esc(r.brief)}${icon('chevron-right')}</button>`).join('')}</div>`);
  $('body').querySelectorAll('button[data-sample]').forEach(btn=>btn.onclick=()=>{
    if(!discardOK())return;
    dialog.close();
    setRecord({...historyRows[btn.dataset.sample],source:'history'});
    window.scrollTo(0,0);
  });
};
$('correct').onclick=()=>{
  const r=record;
  const initial=correction?.route??(r.model===r.keyword && r.verbatim?r.model:'ask');
  modal('校正判断',`<p class="muted">选中下方原文的一段作为依据，或直接编辑引文。校正后仍保留初始判断。</p>
    <label for="original">需求原文</label><textarea id="original" class="field" rows="3" readonly></textarea>
    <button class="link" id="excerpt">${icon('scan-text')}使用选中片段</button>
    <label for="quote">原文依据</label><textarea class="field" rows="2" id="quote"></textarea>
    <p class="error" id="quoteError" role="alert"></p>
    <label for="override">你的判断</label>
    <select class="field" id="override">${['ask','time','doctor'].map(k=>`<option value="${k}">${labels[k]}</option>`).join('')}</select>
    <p class="muted">保存后请重新确认方案。旧的选择理由和说明草稿会清除。</p>
    <div class="actions">${correction?'<button class="secondary" id="forget">撤销校正</button>':''}
    <button class="primary" id="saveCorrection">保存校正</button></div>`);
  $('original').value=r.brief;
  $('quote').value=correction?.quote||(r.verbatim?r.quote:r.brief);
  $('override').value=initial;
  $('excerpt').onclick=()=>{
    const t=$('original');
    if (t.selectionEnd===t.selectionStart) { $('quoteError').textContent='请先在需求原文中选中一段文字。';t.focus();return;}
    $('quote').value=t.value.substring(t.selectionStart,t.selectionEnd);
    $('quoteError').textContent='';
  };
  function finish(next) {
    correction=next;notes={};drafts={};choice='';
    dialog.close();renderEvidence();renderChoice();save();
  }
  if($('forget')) $('forget').onclick=()=>finish(null);
  $('saveCorrection').onclick=()=>{
    const quote=$('quote').value.trim();
    if(!quote||!r.brief.includes(quote)) {
      $('quoteError').textContent='这段引文在原文中找不到，请逐字摘录。';
      $('quote').focus();return;
    }
    finish({quote, route:$('override').value});
  };
};
$('review').onclick=()=>{
  if(busy || !record || blocked(record) || current()!==record.brief) return;
  if(!choice || !notes[choice].trim()) {
    $('selectionHint').textContent=choice?'补充选择理由后再查看说明。':'先选 A 或 B，确认约满时的处理方式。';
    $('selectionHint').classList.add('error');
    $('selectionHint').hidden=false;
    $(choice?'note':'chooseA').focus();return;
  }
  const base=markdown(record,correction,choice,notes[choice].trim());
  const draft=drafts[choice];
  modal(choice+' 版设计说明 · '+plans[choice].title,`
    <div class="row edit-head">
      <div class="segment" role="group" aria-label="说明查看方式">
        <button id="readSpec">${icon('book-open')}预览</button>
        <button id="editSpec">${icon('pencil-line')}编辑</button>
      </div>
      <button class="link" id="restore">${icon('list-restart')}重新生成</button>
    </div>
    <div id="preview" tabindex="0" aria-label="设计说明预览"></div>
    <textarea id="spec" aria-label="Markdown 草稿" class="field" spellcheck="false" hidden></textarea>
    <p id="feedback" role="status" class="muted"></p>
    <div class="actions"><button id="copy" class="secondary">${icon('copy')}复制说明</button>
    <button id="download" class="primary">${icon('download')}下载 Markdown</button></div>`,true);
  const editor=$('spec');
  editor.value=draft?.text??base;
  let stale=!!draft && draft.base!==base;
  function toggleEdit(edit) {
    $('preview').hidden=edit;
    $('readSpec').setAttribute('aria-pressed',!edit);
    $('editSpec').setAttribute('aria-pressed',edit);
    editor.hidden=!edit;
    if(edit) editor.focus();
    else renderPreview(editor.value);
  }
  $('readSpec').onclick=()=>toggleEdit(false);
  $('editSpec').onclick=()=>toggleEdit(true);
  toggleEdit(false);
  function setFeedback() {
    $('download').disabled=$('copy').disabled=stale||!editor.value.trim();
    $('feedback').textContent=stale?'选择理由有更新。请先复制所需改动，再点“重新生成”同步最新决策。':
      !editor.value.trim()?'说明不能为空。':'可切换到编辑模式修改 Markdown，预览仅支持基本格式。';
  }
  setFeedback();
  editor.oninput=()=>{drafts[choice]={base:stale?draft.base:base,text:editor.value};save();setFeedback();};
  $('restore').onclick=()=>{
    if(editor.value!==base && !window.confirm('将用当前决策覆盖这份草稿的手动编辑。继续吗？'))return;
    stale=false;editor.value=base;delete drafts[choice];save();toggleEdit(false);setFeedback();
  };
  $('copy').onclick=async()=>{
    const feedback=$('feedback');
    try {await navigator.clipboard.writeText(editor.value); feedback.textContent='已复制设计说明。';}
    catch {toggleEdit(true);editor.select();feedback.textContent='已选中说明，请使用系统复制快捷键。';}
  };
  $('download').onclick=()=>{
    const a=document.createElement('a');
    a.download='开稿-预约页-'+choice+'-'+plans[choice].title+'.md';
    a.href=URL.createObjectURL(new Blob([editor.value],{type:'text/markdown;charset=utf-8'}));
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),3000);
    $('feedback').textContent='已请求下载 '+a.download;
  };
};
$('metrics').onclick=()=>{
  const scores = [['关键词规则','keyword'],['Qwen3 4B','model']].map(([name,key])=>{
    const count=fn=>historyRows.filter(r=>fn(r[key],r.gold)).length;
    return `<tr><th>${name}</th><td>${count((x,y)=>x===y)}/${historyRows.length}</td>
     <td>${count(x=>x==='ask')}</td><td>${count((x,y)=>['time','doctor'].includes(x)&&x!==y)}</td></tr>`;
  });
  modal('模型评测',`<p class="muted">历史试跑 · 20 条自拟中文需求，四类各 5 条。表格由原执行包的记录重新计分，未计人工校正。</p>
    <table><thead><tr><th>初始判断</th><th>命中</th><th>追问</th><th>错选方向</th></tr></thead><tbody>${scores.join('')}</tbody></table>
    <h3>同样答对 16 条，错误的代价不同</h3>
    <p>样例 01 只说能选医生和时间，模型直接选了时间优先。即使引文无误，判断也可能出错。</p>
    <p>样例 14 中，“尽早”和“不能换”同时出现，关键词规则要求追问。模型从转折里读出了医生优先。</p>
    <p>错选方向指直接给出时间或医生优先，但与预设标签不符。两者有分歧时，开稿请你确认约满后的安排。</p>
    <p class="muted">这些例子仅用于回归测试，尚未验证真人使用效果。</p>`);
};
$('guide').onclick=()=>modal('使用指南',`
  <h3>先决定约满时怎么办</h3>
  <p>开稿帮助用 AI 做原型的产品经理，在写页面前确认一个会改变主流程的条件。本版聚焦宠主新建门诊预约。</p>
  <ol><li>输入脱敏需求，或回放样例。按 ⌘ / Ctrl + Enter 可重新分析。</li>
  <li>检查逐字引文。用“校正判断”修正优先级，原始结果仍可追溯。</li>
  <li>试试 A 的今天 09:30，再点 B 的林医生。切换“取舍对比”查看代价和验收方法。</li>
  <li>选定方案，修改理由，再编辑、复制或下载设计说明。试约与选择方案彼此独立。</li></ol>
  <h3>哪些内容来自模型？</h3>
  <p>示例回放来自 20 条构造需求的 Qwen3 4B 试跑记录。修改需求后，规则分析会在浏览器里匹配关键词，不会调用模型。两版预约流程和排班均为虚构。</p>
  <p class="muted">仅使用虚构或脱敏材料。输入仅在当前浏览器处理。草稿保留在当前标签页会话中，请及时下载。</p>`);
async function init() {
  try {
    historyRows=samples.map(row=>({...row,hits:findClues(row.brief)}));
    showStatus(false);
    let stored;
    try { stored=JSON.parse(sessionStorage.getItem(storageKey)); } catch {}
    setRecord(stored?.record||{...historyRows[0],source:'history'},stored);
  } catch (err) {
    console.error(err);
    $('inputError').textContent='无法载入项目，请刷新后重试。';
    $('availability').textContent='未连接';
    for(const id of ['analyze','samples','metrics']) $(id).disabled=true;
  }
}
init();

// Minimal, inert preview for the template's headings, text blocks and lists.
// User-supplied Markdown is never interpreted as HTML, links or remote images.
function renderPreview(markdown) {
  const target=$('preview');
  target.replaceChildren();
  function append(tag,text,kind) {
    const node=document.createElement(tag);
    node.textContent=text;
    if(kind) node.className=kind;
    target.append(node);
  }
  let fence='', literal=[];
  for (const line of markdown.split('\n')) {
    if(fence) {
      if(line===fence) {
        append('blockquote',literal.join('\n'));
        fence='';literal=[];
      } else literal.push(line);
      continue;
    }
    const match=line.match(/^(`{3,})(?:\w+)?$/);
    if(match) fence=match[1];
    else if(line.startsWith('# ')) append('h3',line.slice(2));
    else if(line.startsWith('## ')) append('h4',line.slice(3));
    else if(line.startsWith('- [ ] ')) append('p',line.slice(6),'accept');
    else if(line.startsWith('- ')) append('p',line.slice(2),'fact');
    else if(line.trim()) append('p',line);
  }
  if(fence) append('blockquote',literal.join('\n'));
  target.scrollTop=0;
}
