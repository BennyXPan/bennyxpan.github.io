// The descending sort is adapted from PM_Agent_Team's RequirementTable (MIT).
export function byPriority(requirements) {
  return [...requirements].sort((a,b) => (b.rice_score ?? 0) - (a.rice_score ?? 0));
}
export function score(r) {
  const {reach, impact, confidence, effort} = r;
  if (![reach,impact,confidence,effort].every(Number.isFinite) ||
      reach<0 || impact<0 || confidence<0 || confidence>100 || effort<=0) {
    throw new RangeError("Invalid RICE inputs");
  }
  return reach*impact*(confidence/100)/effort;
}
export function review(rows) {
  const fields = [["quote","访谈原话"], ["jtbd","验收条件"], ["who","访谈来源"]];
  const issues=[], strengths=[];
  const scores=fields.map(([key,label])=>{
    const missing=rows.filter(row=>!row[key].trim());
    if(missing.length) issues.push(label+"缺失 "+missing.map(r=>r.id).join("、"));
    else if(rows.length) strengths.push(label+"齐全");
    return rows.length ? (rows.length-missing.length)*10/rows.length : 0;
  });
  return {
    fact_score:scores[0], coverage_score:scores[1], citation_score:scores[2],
    overall_score:scores.reduce((a,b)=>a+b)/3,
    verdict:!scores[0]?"reject":issues.length?"revise":"accept", issues, strengths, iteration:1
  };
}
const safe = input=>String(input).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))
  .replace(/([\\\[\]*_!~`#|])/g,'\\$1').replace(/\r?\n/g," ");
export function markdown(rows) {
  const check = review(rows);
  return ["# 拾证 · 需求评审单",
    "记录完整度 "+check.overall_score.toFixed(1)+" / 10。仅检查字段是否填写，不评估真实性。",
    ...check.issues, "RICE = 月覆盖人数 × 影响程度 × 信心比例 ÷ 投入人月",
    ...byPriority(rows).map(r=>[
      "## "+r.id+" · "+safe(r.title),
      "RICE "+r.rice_score.toFixed(1)+" = "+r.reach+" × "+r.impact+" × "+r.confidence+"% ÷ "+r.effort+"　Kano · "+r.kano_type,
      "来源　"+safe(r.who.trim()||"待补充"),"> "+safe(r.quote.trim()||"待补充"),
      "验收条件　"+safe(r.jtbd.trim()||"待补充")
    ].join("\n\n"))].join("\n\n");
}
