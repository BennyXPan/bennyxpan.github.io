export const labels = {time:'时间优先',doctor:'医生优先',ask:'需要追问',other:'范围外'};
export const routes = { A:'time', B:'doctor' };
export const plans = {
  A: {
    title: '时间优先', reason: '宠主希望尽快就诊，可以接受其他医生接诊。',
    first: '首屏按日期展示可约时段，时间升序排列，逐行标明医生。',
    flow: '选日期 → 选时段与医生 → 核对并确认',
    full: '林医生今天约满，仍展示陈医生 09:30 等可选时段。由宠主主动选择其他医生。如果当天全部约满，提示切换日期。',
    cost: '指定医生的熟客可能要查找多个日期。',
    test: '今天选择陈医生 09:30，确认栏显示今天、09:30 和陈医生。改选明天后，旧时段失效。返回今天重选并确认，结果应为今天 09:30 陈医生。'
  },
  B: {
    title: '医生优先', reason: '宠主重视复诊连续性，愿意等熟悉的医生有号。',
    first: '首屏列出医生、今日状态和各自最早可约时间。',
    flow: '选医生 → 选日期 → 选该医生的时段 → 核对并确认',
    full: '林医生今天约满时保留医生，提供明天 10:00 的号源入口。不得自动换人，只有宠主主动点击“换医生”才返回列表。',
    cost: '即使今天还有其他医生，宠主也可能需要等到次日。',
    test: '选择林医生，今天显示已约满，点“查看明天 10:00 的号源”。仍只显示林医生，手动选中 10:00 后确认，结果应为明天 10:00 林医生。'
  }
};
export const sourceLabel = r => r.source==='history'?'历史回放 · 样例 '+r.id:
  r.source==='live'?'本机实时推理 · '+r.seconds+' 秒':'纯规则 · '+r.reason;
export const blocked = r => r.keyword==='other'||r.model==='other';
export function finding(r) {
  if (blocked(r)) return ['范围外','本版仅支持宠物医院面向宠主的新建预约。'];
  if (!r.model) return ['仅规则',r.reason+'，请自行核对优先级。'];
  if (!r.verbatim) return ['引文未核实','模型摘录无法在原文中定位，请人工核对。'];
  if (r.model!==r.keyword) return ['判断有分歧',
    r.keyword==='ask' ? '请确认约满时能否换医生。' : '请核对原文中的限制条件。'];
  if (r.model==='ask') return ['待确认','请确认约满时能否换医生。'];
  return ['判断一致','两者都建议'+labels[r.model]+'，仍需你确认。'];
}

// Keep user text inside a fenced block even if it contains backticks or HTML.
const block = value => {
  const fence = '`'.repeat(Math.max(3,...(value.match(/`+/g)||[]).map(x=>x.length+1)));
  return [fence+'text',value,fence].join('\n');
};
export function markdown(r, correction, choice, reason) {
  const selected = plans[choice], other = plans[choice==='A'?'B':'A'];
  const parts = [
    '# 宠物医院预约页 · '+choice+' 版 · '+selected.title,
    '## 人工选择 · '+choice+' 版',
    '当熟悉的医生今天已约满，宠主愿意换医生，还是改天就诊？',
    block(reason), '采用'+selected.title+'。'+selected.cost,
    '另一方案为'+other.title+'。'+other.first+other.cost,
    '## 移动端页面与交互',
    selected.first,selected.flow,selected.full,
    '日期改变后清空旧时段。时段使用文字区分可约和已选，约满提供下一步。支持键盘操作和可见焦点。',
    '页面使用浅薄荷色插画页头、白色内容区和深青色确认按钮。',
    '## 验收场景',
    '- [ ] '+selected.test,
    '- [ ] 未选择有效时段时禁用确认。切换日期后重新选择。确认前后都能核对日期、时间、医生。',
    '- [ ] 确认仅产生一次模拟结果，可以重试，不创建真实订单。',
    '## 需求与决策依据',block(r.brief),
    '- 分析来源为'+sourceLabel(r),
    '- 关键词规则判断为'+labels[r.keyword]+'（时间线索 '+(r.hits.time.join('、')||'无')+'，医生线索 '+(r.hits.doctor.join('、')||'无')+'）',
    r.model?'- Qwen3 4B 判断为'+labels[r.model]:'- 本次没有模型输出',
    r.verbatim?'模型引用的原文\n\n'+block(r.quote):r.model?'模型引文未通过逐字校验，未采用。':'',
    correction?'人工校正为“'+labels[correction.route]+'”，依据如下。\n\n'+block(correction.quote):'',
    '## 实现边界',
    '固定的三天虚构排班，仅验证宠主新建门诊预约流程。原文中未在上述流程体现的条件需单独确认。无真实挂号、病历、支付或排班接口。',
    '设计参考为 UI UX Pro Max 的 Veterinary Clinic、Booking & Appointment App、Empty States、Color Only 和 Keyboard Navigation。方案和验收项来自预设模板与人工选择。'
  ];
  return parts.filter(Boolean).join('\n\n')+'\n';
}
