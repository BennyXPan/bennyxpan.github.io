'use strict'
const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const symbols = {
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  user:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 10a4 4 0 1 1-8 0 4 4 0 1 1 8 0M5 19q7-9 14 0',
  folder:'M3 19 2 5h7l3 3h8v3M3 19l3-8h16l-3 8Z',
  tools:'M10 7a6 6 0 0 0 7 7l5-5-1 5-4 4-5-1-5 5a3 3 0 0 1-4-4l5-5-1-5 4-4 5-1Z',
  pen:'M12 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-7M17 3l4 4-10 10-5 1 1-5Z M15 5l4 4',
  mail:'M3 5h18v14H3ZM3 6l9 7 9-7',
  external:'M5 19 19 5M6 5h13v13',
  target:'M21 11a9 9 0 1 1-8-8M17 11a5 5 0 1 1-4-4m-1 5 9-9m-4 4V3m0 4h4',
  message:'M4 4h16q1 0 1 2v10q0 2-2 2H9l-6 4V6q0-2 1-2ZM8 9h8m-8 4h5',
  list:'M10 6h11m-11 6h11m-11 6h11M3 5l1 1 2-3m-3 9 1 1 2-3m-3 9 1 1 2-3',
  people:'M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 20q0-6 8-6t8 6M18 5q5 3 0 6m1 3q3 1 3 5',
  split:'M4 12h4c4 0 3-6 7-6h5m-4-4 4 4-4 4M8 12c4 0 3 6 7 6h5m-4-4 4 4-4 4',
  image:'M3 4h18v16H3zM3 17l5-5 4 4 4-5 5 5M11 9a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  check:'M9 3H5v18h14V3h-4M9 2h6v4H9ZM8 13l3 3 5-6',
  right:'M4 12h16m-7-7 7 7-7 7', left:'M20 12H4m7-7-7 7 7 7',
  code:'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',terminal:'M4 6l6 6-6 6m9 0h7'
}
const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[key]+'"/></svg>'
$$('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon))

const projects = {
  product: [
    ['yunfan','云帆 Work','办公助手','报销单停在了哪一步？打开审批记录，查看上一位处理人、当前进度和单据明细。','使用模拟单据，无需企业账号。'],
    ['shiyi','拾忆','个人知识库','输入「水杯规格」，从命中的片段回到完整笔记，再给值得重读的内容加星。','12 条示例收藏，星标保存在浏览器。'],
    ['playdraft','游稿','游戏创作','改一改《珊瑚巡游》里要收集的珍珠数量，试玩一局，再撤销改动，比较两版的节奏。','可改编和试玩 5 个草稿，未接入模型生成。']
  ],
  tool: [
    ['localize','商品图翻译','跨境电商','350 mL 的水杯怎么变成了 3500 mL？对照译稿和成图，换掉错误版本，下载复核报告。','合成样图，使用预先保存的翻译和识别结果。'],
    ['draftline','定稿','需求评审','写下一句产品想法，生成需求文档，再逐条核对功能范围、技术方案和验收清单。','在浏览器中按规则整理，支持导出 Markdown。'],
    ['kaigao','开稿','原型决策','医生约满，换医生还是换时间？在同一份排班里试试两套预约流程，再写下你的选择。','基于 20 条试跑记录，新输入按关键词分析。']
  ]
}
const decisions = {
  draftline:'「支持导出」还缺哪些验收条件？',
  kaigao:'医生约满时，优先换医生还是换时间？',
  localize:'商品图多了一个零，在哪一步能发现？'
}
const notes = [
  ['prototype','开稿','医生约满了，该换人还是换时间？','同一句「能选医生和时间」，可以做出两种完全不同的预约体验。','我让两版原型共用一份排班。第一版保留就诊时间，推荐其他医生。第二版保留医生，列出最近的可约日期。','如果是复诊，用户可能更愿意见熟悉病情的医生。我把这个差别放进可以点的流程里，让团队先各走一遍，再讨论默认选项。','kaigao'],
  ['aigc','商品图翻译','翻译对了，为什么还要拦下这张图？','这只水杯装得下 350 mL 的水。译稿里的数字没错，排版后的图片却写着 3500 mL。','我把原始规格、翻译结果和最终成图放在同一个复核步骤里。数字或单位不一致时，先指出差异，再让运营决定用哪张图。','买家只会看到最后发布的那张图。现在复核报告里也能看到换图的原因。','localize'],
  ['ux','云帆','查一次报销进度，真正想知道什么？','「审批中」只告诉我还没结束。下一步找谁，还要在聊天记录里翻。','我把申请内容、已完成的节点和当前处理人放在同一张单据里。先给出现在停在哪一步，再按需展开全过程。','验收时，我会让第一次用产品的人回答两个问题。钱报到哪了？如果今天要跟进，应该联系谁？','yunfan'],
  ['product','拾忆','收藏之后，还能找到原来的依据吗？','搜「水杯规格」，我想知道准确的数字，也想知道这个数字从哪里来。','拾忆把命中词附近的原文直接放进搜索结果。点进去能回到完整笔记，确认容量对应的是哪一款水杯。','我把收藏和待办分开。值得重读的片段加星，需要跟进的事情单独打勾。','shiyi']
]
const names = {projects:'选择项目',about:'关于我',product:'产品',tool:'工具',notes:'产品笔记',contact:'联系我'}
const pane = $('#pane')
let page = '',current = 0
const num = n => String(n+1).padStart(2,'0')
function selectDecision(route) {
  const id = route.dataset.demo
  $$('.route').forEach(row => row.setAttribute('aria-pressed',row===route))
  $('.insight p').textContent = decisions[id]
  const link = $('.insight a')
  link.href = '#tool/'+id
  link.innerHTML = '查看'+projects.tool.find(item=>item[0]===id)[1]+icon('right')
}
$$('.route').forEach(button => button.onclick = ()=>selectDecision(button))
selectDecision($('.route[aria-pressed=true]'))

function buildPicker() {
  const grid = $('.picker-grid')
  if (grid.childElementCount) return
  const items = [...projects.product, ...projects.tool]
  $('.picker-title span').textContent = String(items.length).padStart(2,'0')+' / PROJECTS'
  grid.innerHTML = items.map(([slug, name, type]) => `
    <a class="project-link" href="../work/${slug}/">
      <span class="project-cover"><img src="../assets/previews/${slug}.jpg" alt="" width="1460" height="920"></span>
      <span class="project-label">
        <img src="../assets/folders/${slug}.svg" alt="" width="40" height="40">
        <span><strong>${name}</strong><span>${type}</span></span>
        ${icon('external')}
      </span>
    </a>`).join('')
}

function makeDeck() {
  $('#cards').innerHTML = projects[page].map(([slug,name,type,body,scope],i)=>`
    <article class="card">
      <a class="cover" href="../work/${slug}/" aria-label="体验${name}"><img src="../assets/previews/${slug}.jpg" width="1460" height="920" alt="${name}界面"></a>
      <div class="card-copy"><small>${page} · ${num(i)} / ${type}</small>
        <h1>${name}</h1><p>${body}</p><p class="scope">${scope}</p>
        <a class="sub" href="../work/${slug}/">在线体验 ${icon('external')}</a>
      </div>
      <button type="button" class="pick" tabindex="-1" aria-label="切换到${name}"></button>
    </article>`).join('')
  $('.pagination').innerHTML = projects[page].map(([slug,name])=>`<a href="#${page}/${slug}">${name}</a>`).join('')
}
function showCard(id) {
  const items = projects[page]
  current = Math.max(0,items.findIndex(item=>item[0]===id))
  $$('.card').forEach((c,i)=>{
    const offset = i-current
    c.style.setProperty('--offset',offset)
    c.style.setProperty('--step',Math.abs(offset))
    c.querySelector('.cover').inert = !!offset
    c.querySelector('.card-copy').inert = !!offset
    c.querySelector('.pick').hidden = !offset
    c.querySelector('.pick').onclick = ()=>{location.hash=page+'/'+items[i][0]}
    c.classList.toggle('active',!offset)
  })
  $$('.pagination a').forEach((a,i)=>a.setAttribute('aria-current',i===current?'true':'false'))
  $('#selection').textContent = items[current][1]+'，第 '+(current+1)+' 项，共 '+items.length+' 项'
}
function moveCard(dir) {
  const items = projects[page]
  location.hash = page+'/'+items[(current+dir+items.length)%items.length][0]
}
$('.prev').onclick = ()=>moveCard(-1)
$('.next').onclick = ()=>moveCard(1)
let start
$('#cards').addEventListener('touchstart',event=>{start=event.touches[0]},{passive:true})
$('#cards').addEventListener('touchend',event=>{
  if(!start)return
  const end=event.changedTouches[0],dx=end.clientX-start.clientX
  if(Math.abs(dx)>50 && Math.abs(dx)>1.5*Math.abs(end.clientY-start.clientY))moveCard(dx<0?1:-1)
  start=null
},{passive:true})

$('#entries').innerHTML = notes.map(([slug,label,title],i)=>
  `<a href="#notes/${slug}"><small>${num(i)} / ${label}</small>${title}</a>`).join('')
function readNote(id) {
  const [key,label,title,lead,detail,closing,slug]=notes.find(n=>n[0]===id)||notes[0]
  $$('#entries a').forEach(link=>link.setAttribute('aria-current',link.hash==='#notes/'+key?'true':'false'))
  $('#reading').innerHTML = `<small>Design notes / ${label}</small><h2>${title}</h2>
  <p>${lead}</p><p>${detail}</p><p>${closing}</p>
  <a class="sub" href="../work/${slug}/">体验${label} ${icon('external')}</a>`
}
const input=$('#command')
function help(show,message='输入命令并回车，或直接选择') {
  $('#help').setAttribute('aria-expanded',show)
  $('#commands').hidden=!show
  $('#hint').textContent=message
}
$('#help').onclick = ()=>help($('#commands').hidden)
$('footer').addEventListener('click',e=>{if(e.target.closest('a'))help(false)})
document.addEventListener('pointerdown',e=>{if(!e.target.closest('footer'))help(false)})
$('#terminal').onsubmit = e=>{
  e.preventDefault()
  const cmd=input.value.toLowerCase().trim().replace(/^open\s+/,'')
  const target=$$('nav a, #commands a').find(a=>a.hash==='#'+cmd||a.getAttribute('aria-label')?.split(' ')[0]===cmd)
  if(target){input.value='';input.blur();help(false);location.hash=target.hash;return}
  help(true, (!cmd||cmd==='help')?'选择要打开的页面':'没有这个命令，请从下面选择')
  input.select()
}
const boot = $('#boot')
let bootTimer
function finishBoot() {
  if (page) return
  history.replaceState(history.state,'','#projects')
  render(true)
}
window.addEventListener('keydown', e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return
  if(e.key==='Escape'){
    if(!$('#commands').hidden){help(false);$('#help').focus()}
    else if(document.activeElement===input)input.blur()
    else if(!page)finishBoot()
    return
  }
  if(e.target===input)return
  if(!page){
    if(e.key==='Enter'&&!e.target.closest('a,button')){e.preventDefault();finishBoot()}
    return
  }
  if(e.key==='/'){e.preventDefault();input.focus();help(true)}
  if(projects[page]&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();moveCard(e.key==='ArrowLeft'?-1:1)
  }
})
function render(auto = false) {
  clearTimeout(bootTimer)
  const [key,slug]=location.hash.slice(1).split('/')
  const prev=page
  page=Object.hasOwn(names,key)?key:''
  boot.hidden=!!page
  $('#desktop').hidden=false
  document.title=page?names[page]+' · BennyPan OS':'BennyPan OS · 潘新宙'
  help(false)
  if(!page){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){finishBoot();return}
    buildPicker()
    $$('.page').forEach(el=>el.hidden=el.id!=='projects')
    $$('nav a').forEach(a=>a.removeAttribute('aria-current'))
    $('#path').textContent='BennyPan@studio — zsh'
    input.placeholder='ls ~/projects'
    pane.scrollTop=0
    boot.scrollTop=0
    window.scrollTo(0,0)
    bootTimer=setTimeout(finishBoot,3820)
    return
  }
  $('#path').textContent='~/portfolio/'+page
  input.placeholder='open '+page
  $$('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+page?'page':'false'))
  $$('.page').forEach(el=>el.hidden=el.id!==(projects[page]?'deck':page))
  if(page==='projects')buildPicker()
  if(projects[page]){
    if(prev!==page)makeDeck()
    showCard(slug)
  }
  if(page==='notes')readNote(slug)
  pane.scrollTop=0
  if(!auto && prev!==page){
    window.scrollTo(0,0)
    if(!prev || document.activeElement===document.body)pane.focus({preventScroll:true})
  }
}
window.addEventListener('hashchange',()=>render())
render()
