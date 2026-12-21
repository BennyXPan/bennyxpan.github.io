import {test} from "node:test";
import assert from "node:assert/strict";
import {score, byPriority, markdown, review} from "../src/scoring.mjs";
const a={id:"R1",title:"导出",quote:"下载",jtbd:"能用",who:"记录 1",reach:100,impact:2,confidence:80,effort:4,kano_type:"basic",rice_score:40};
test("RICE uses a percentage and rejects zero effort",()=>{
 assert.equal(score(a),40);assert.throws(()=>score({...a,effort:0}),RangeError);
});
test("reorder without mutating input",()=>{
 const rows=[a,{...a,id:"R2",rice_score:60}];
 assert.equal(byPriority(rows)[0].id,"R2");assert.equal(rows[0].id,"R1");
});
test("checks missing fields, not credibility",()=>{
 assert.equal(review([a]).overall_score,10);
 assert.equal(review([{...a,quote:" "}]).verdict,"reject");
 assert.equal(review([a,{...a,who:""}]).citation_score,5);
 assert.equal(review([]).overall_score,0);
});
test("safe Markdown preserves sources and ranks",()=>{
 const report=markdown([a,{...a,id:"R2",quote:"<b>hey</b>",rice_score:60}]);
 assert.ok(report.indexOf("## R2")<report.indexOf("## R1"));
 assert.ok(report.includes("&lt;b&gt;"));assert.ok(report.includes("记录 1"));
});
