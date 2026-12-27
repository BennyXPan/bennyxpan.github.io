'use strict'
const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const symbols = {
  down:'M12 3v17m-7-7 7 7 7-7',
  user:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 10a4 4 0 1 1-8 0 4 4 0 1 1 8 0M5 19q7-9 14 0',
  folder:'M3 19 2 5h7l3 3h8v3M3 19l3-8h16l-3 8Z',
  tools:'M10 7a6 6 0 0 0 7 7l5-5-1 5-4 4-5-1-5 5a3 3 0 0 1-4-4l5-5-1-5 4-4 5-1Z',
  pen:'M12 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-7M17 3l4 4-10 10-5 1 1-5Z M15 5l4 4',
  mail:'M3 5h18v14H3ZM3 6l9 7 9-7',
  external:'M5 19 19 5M6 5h13v13',
  message:'M4 4h16q1 0 1 2v10q0 2-2 2H9l-6 4V6q0-2 1-2ZM8 9h8m-8 4h5',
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
const names = {projects:'全部项目',about:'个人桌面',product:'产品',tool:'工具',notes:'公众号文章',contact:'联系我'}
const pane = $('#pane')
let page = ''
const num = n => String(n+1).padStart(2,'0')

function buildPicker() {
  const list = $('.project-list')
  if (list.childElementCount) return
  const actions = {
    yunfan:'查看报销进度和审批记录', shiyi:'检索笔记，回到原文', playdraft:'修改游戏规则，直接试玩',
    localize:'核对译文与商品规格', draftline:'整理需求文档和验收清单', kaigao:'比较两种预约流程'
  }
  list.innerHTML = [...projects.product, ...projects.tool].map(([slug,name,type],i) => `
    <li><a class="project-link" href="../work/${slug}/">
      <span class="index" aria-hidden="true">${num(i)}</span>
      <strong>${name}</strong>
      <span class="description">${actions[slug]}</span>
      <span class="category">${type}</span>
      ${icon('external')}
    </a></li>`).join('')
}

function showGroup(slug) {
  $('#group-title').textContent=names[page]
  $('#work-list').innerHTML=projects[page].map(([id,name,type,body,scope])=>
    `<a class="work-row" href="../work/${id}/"${id===slug?' aria-current="true"':''}>
      <div><strong>${name}</strong><span>${type}</span>${icon('external')}</div>
      <p>${body}</p><small>${scope}</small>
    </a>`).join('')
}

// Both the desktop and the article index use the same three local editions.
const channelLink = `<a href="../wx/" class="sub">全部文章 ${icon('external')}</a>`
for (const block of $$('.features')) {
  const tag = block.closest('#about') ? 'h2' : 'h1'
  block.innerHTML = `<header><${tag}>Ask Benny <span>公众号精选</span></${tag}>${channelLink}</header>
    <ul>${articles.map(post=>`<li><a class="article-row" href="#notes/${post.id}">
    <span>${post.kind}</span><strong>${post.title}</strong>${icon('right')}</a></li>`).join('')}</ul>`
}

function readArticle(slug) {
  const post=articles.find(item=>item.id===slug)
  const view=$('#reading')
  $('#notes .features').hidden=!!post
  view.hidden=!post
  if (!post) { view.replaceChildren();return }
  document.title=post.title+' · Ask Benny'
  $('#path').textContent='~/articles/'+post.id
  const next=articles[(articles.indexOf(post)+1)%articles.length]
  view.innerHTML=`<header><a href="#notes" class="sub">${icon('left')} 公众号精选</a>${channelLink}</header>
    <h1>${post.title}</h1>
    <p class="byline">潘新宙　·　Ask Benny　·　${post.kind}</p>
    <div class="prose">${post.body}</div>
    <a class="next-post" href="#notes/${next.id}"><span>下一篇</span>${next.title}${icon('right')}</a>`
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
  if(cmd==='articles'){input.value='';input.blur();help(false);location.hash='notes';return}
  if(cmd==='portfolio'){input.value='';input.blur();help(false);location.hash='about';return}
  const target=$$('nav a, #commands a').find(a=>a.hash==='#'+cmd||a.getAttribute('aria-label')?.split(' ')[0]===cmd)
  if(target){input.value='';input.blur();help(false);location.hash=target.hash;return}
  help(true, (!cmd||cmd==='help')?'选择要打开的页面':'没有这个命令，请从下面选择')
  input.select()
}
const boot = $('#boot')
let bootTimer
function finishBoot() {
  if (page) return
  history.replaceState(history.state,'','#about')
  render(true)
}
$('#launch').addEventListener('click',finishBoot)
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
})
function render(auto = false) {
  clearTimeout(bootTimer)
  const [key,slug]=location.hash.slice(1).split('/')
  const prev=page
  page=Object.hasOwn(names,key)?key:''
  boot.hidden=!!page
  $('#desktop').hidden=!page
  document.title=page?names[page]+' · BennyPan OS':'BennyPan OS · 潘新宙'
  help(false)
  if(!page){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){finishBoot();return}
    window.scrollTo(0,0)
    bootTimer=setTimeout(finishBoot,5000)
    return
  }
  $('#path').textContent='~/portfolio/'+(page==='notes'?'articles':page)
  input.placeholder='open '+(page==='about'?'portfolio':page)
  $$('nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+page?'page':'false'))
  $$('.page').forEach(el=>el.hidden=el.id!==(projects[page]?'deck':page))
  if(page==='projects')buildPicker()
  if(projects[page])showGroup(slug)
  if(page==='notes')readArticle(slug)
  pane.scrollTop=0
  if(auto)window.scrollTo(0,0)
  if(!auto && (prev!==page || page==='notes')){
    window.scrollTo(0,0)
    if(!prev || document.activeElement===document.body || document.activeElement.closest('[hidden]'))pane.focus({preventScroll:true})
  }
}
window.addEventListener('hashchange',()=>render())
render()
