import {days,docs,slots,nextDay} from './schedule.js';

export const $ = id => document.getElementById(id);
export const icon = name => `<svg class="icon" aria-hidden="true"><use href="icons.svg#${name}"/></svg>`;
const avatars = [
  ['#ffe6ca','#392f31','<path d="M10 31Q4 9 21 8q15 0 10 24l-6 5H14Z"/><circle cx="19" cy="8" r="6"/>',
    '<path d="M10 17q1-9 10-9t10 10q-8-1-12-6-3 5-8 5Z"/>'],
  ['#d8ebff','#283746','<path d="M10 21Q5 9 16 8l-1-3 6 2q13 1 9 14Z"/>',
    '<path d="M10 16Q8 5 23 8q8 0 7 9l-5-5q-8 4-15 4Z"/>'],
  ['#e9e3fd','#594035','<path d="M8 31q-5-1 0-12Q6 8 19 7q13 0 13 13 6 14-4 13Z"/>',
    '<path d="M9 18Q9 7 20 8q10-1 11 10l-6-4-1 2-3-3q-7 4-12 5Z"/>']
];
function portrait(index) {
  const [bg, hair, back, front] = avatars[index];
  return `<svg class="portrait" viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="${bg}"/>
    <g fill="${hair}">${back}</g>
    <path d="M5 33q15-13 30 0c-7 9-23 9-30 0" fill="#fff"/>
    <path fill="#278f8a" d="m14 28 6 12 6-12"/>
    <path fill="#f4aa79" d="M16 22h8v7l-4 3-4-3"/>
    <rect x="11" y="9" width="18" height="18" rx="8" fill="#ffd0a5"/>
    <g fill="${hair}">${front}<circle cx="16" cy="19" r="1"/><circle cx="24" cy="19" r="1"/></g>
    <g fill="none" stroke="#744834" stroke-width="1" stroke-linecap="round"><path d="M18 23q2 2 4 0"/>
    ${index===1?'<circle cx="16" cy="19" r="3"/><circle cx="24" cy="19" r="3"/><path d="M19 19h2"/>':''}</g>
    <path d="M14 28q-4 2-2 8m14-8q3 1 2 6" fill="none" stroke="#477488" stroke-width="1.2"/>
    <circle cx="28" cy="35" r="1.6" fill="#477488"/></svg>`;
}
const status = `<div class="statusbar" aria-hidden="true">9:41
  <svg width="56" height="12" viewBox="0 0 56 12" fill="currentColor">
    <rect y="7" width="2.6" height="4" rx=".7"/><rect x="4" y="5" width="2.6" height="6" rx=".7"/><rect x="8" y="3" width="2.6" height="8" rx=".7"/><rect x="12" y="1" width="2.6" height="10" rx=".7"/>
    <path d="M18 4q7-6 14 0l-1.5 1.5q-5.5-4.6-11 0Zm2.8 2.6q4.2-3.6 8.4 0l-1.6 1.5q-2.6-2-5.2 0Zm2.6 2.5q1.6-1.5 3.2 0L25 11Z"/>
    <rect x="36" y="2" width="17" height="8" rx="2" fill="none" stroke="currentColor"/><rect x="37.6" y="3.5" width="13.8" height="5" rx="1"/><path d="M54 4q3 2 0 4Z"/>
  </svg></div>`;
const banner = `<div class="clinic">${status}<div class="clinic-name">${icon('paw-print')}小满动物医院</div>
  <h3>预约门诊</h3><img src="pets.svg" alt="" width="165" height="104"></div>`;
const fresh = () => ({doc:null, day:0, slot:null, done:false});
const state = {A:fresh(), B:fresh()};
const summary = d => `${days[d.day]} · ${d.slot[1]} · ${docs[d.slot[0]]}`;
const action = (act, i) => `data-act="${act}" data-idx="${i}"`;

function doctors() {
  return '<h4>选择医生</h4><div class="doctors">' + docs.map((name, i) => {
    const n = nextDay(i,-1), time = slots[n].find(s=>s[0]===i)[1];
    return `<button class="doctor" ${action('doc',i)}>${portrait(i)}
     <span><b>${name}</b><small>最早 ${days[n]} ${time}</small></span>
     ${n ? '<em class="full">今日已满</em>' : '<em>可约</em>'}${icon('chevron-right')}</button>`;
  }).join('') + '</div>';
}

function times(d, byDoctor) {
  const title = byDoctor
    ? `<div class="row"><h4>${docs[d.doc]}</h4><button data-act="change" class="link">换医生</button></div>`
    : '<h4>选择日期</h4>';
  const dates = days.map((day,i)=>`<button ${action('day',i)} aria-pressed="${d.day===i}">${day}</button>`);
  const available = slots[d.day].map(([doctor,time], i) => {
    if (byDoctor && doctor!==d.doc) return '';
    const selected = d.slot===slots[d.day][i];
    return `<button class="slot" ${action('slot',i)} aria-pressed="${selected}">
      <strong>${time}</strong>${docs[doctor]}<em>${selected?'已选':'可约'}</em><span class="radio"></span></button>`;
  }).join('');
  let html = title + '<div class="days">'+dates.join('')+'</div>';
  if (available) return html + '<h4>可约时段</h4><div class="times">'+available+'</div>';
  const next = nextDay(d.doc, d.day);
  const jump = next<0 ? nextDay(d.doc,-1) : next;
  const time = slots[jump].find(s=>s[0]===d.doc)[1];
  return html + `<div class="empty">${icon('calendar-days')}<h4>${days[d.day]}已约满</h4>
    <p>保留${docs[d.doc]}，换个日期试试</p>
    <button class="link" ${action('day',jump)}>查看${days[jump]} ${time} 的号源 ${icon('arrow-right')}</button></div>`;
}

function draw(id, focus) {
  const d = state[id], byDoctor = id==='B', initial = byDoctor && d.doc===null;
  const view = $(id).querySelector('.phone');
  const content = d.done
    ? `<div class="success">${icon('circle-check')}<h4>模拟预约已完成</h4>
       <b>${summary(d)}</b><p>本次试用没有生成订单</p>
       <button class="secondary" data-act="again">${icon('rotate-ccw')}再试一次</button></div>`
    : `${initial?doctors():times(d,byDoctor)}
      <div class="confirm"><button class="book" data-act="book" ${d.slot?'':'disabled'}>
        ${d.slot?'<span>'+summary(d)+'</span>':''}确认预约</button></div>`;
  view.innerHTML = banner + `<div class="phone-body">${content}</div><div class="homebar"></div>`;
  if (focus) (view.querySelector(focus)||view.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
}

for (const id of ['A','B']) {
  $(id).addEventListener('click', e => {
    const btn = e.target.closest('button[data-act]');
    if (!btn || btn.disabled) return;
    $('tipText').textContent='两版共用虚构排班，试约不会产生订单。';
    const {act,idx} = btn.dataset, d = state[id], i = Number(idx);
    if (act==='doc') Object.assign(d,{doc:i, day:0, slot:null});
    if (act==='day' && d.day!==i) Object.assign(d,{day:i, slot:null});
    if (act==='again'||act==='change') state[id]=fresh();
    if (act==='slot') d.slot=slots[d.day][i];
    if (act==='book' && d.slot) d.done=true;
    draw(id,`button[data-act="${act}"][data-idx="${idx}"]`);
    $('announce').textContent = id+' 版，'+(d.done?'已模拟预约 '+summary(d):d.slot?'已选择 '+summary(d):
      act==='doc'? $(id).querySelector('.phone-body').innerText:'已更新可约时段');
  });
}
export function resetPrototypes() {
  for(const id of ['A','B']) { state[id]=fresh(); draw(id); }
  $('tipText').textContent='两版共用虚构排班，试约不会产生订单。';
  $('announce').textContent='试用已重置，方案选择不变';
}

// Stage a comparison, without confirming an appointment or making the PM's choice.
export function tryConflict() {
  state.A={...fresh(),slot:slots[0][0]};
  state.B={...fresh(),doc:0};
  draw('A');draw('B');
  $('announce').textContent=$('tipText').textContent='A 可换陈医生，B 可等林医生。两版均未提交。';
}
