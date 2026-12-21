import { useState } from "react";
import { createRoot } from "react-dom/client";
import { RequirementTable, ReviewCard, downloadMarkdown } from "./ReportPreview";
import { score, review, markdown } from "./scoring.mjs";
import type { Requirement } from "./types";

const empty: Requirement = { id:"", title:"", quote:"", jtbd:"", who:"", reach:100, impact:1, confidence:80, effort:2, rice_score:0, kano_type:"basic" };
const seed: Requirement[] = [
  {...empty, id:"R1", title:"勾选后批量下载", who:"模拟访谈 · 店铺运营", quote:"十几张图，现在得一张一张点下载。", jtbd:"只打包选中的图片，提交前显示张数。",reach:120,impact:2,confidence:80,effort:3},
  {...empty, id:"R2", title:"按货号命名", who:"模拟访谈 · 品牌负责人", quote:"文件名全是数字，还要对着货号重新整理。", jtbd:"按货号和序号命名每张图片。",reach:75,impact:1,confidence:60,effort:1,kano_type:"performance"},
  {...empty, id:"R3", title:"保留单张下载", who:"模拟访谈 · 兼职店主", quote:"我在手机上分享单张图，先解压就很麻烦。", jtbd:"",reach:52,impact:1,confidence:70,effort:2}
];

function Workbench() {
  const [rows,setRows] = useState(seed);
  const [focus,setFocus] = useState("R1");
  const [next,setNext] = useState(4);
  const [fresh,setFresh] = useState(false);
  const [notice,say] = useState("");
  const active = rows.find(r=>r.id===focus)!;
  const scored = rows.map(r=>({...r,rice_score:score(r)}));
  const update=(patch:Partial<Requirement>)=>{
    setRows(rows.map(r=>r.id===focus?{...r,...patch}:r));
    say("");
  };
  function add(){
    const id="R"+next;
    setRows([...rows,{...empty,id}]);setFocus(id);setNext(next+1);say("已新增 "+id);
  }
  function remove(){
    const rest=rows.filter(r=>r.id!==focus);
    if(!rest.length)return;
    setRows(rest);setFocus(rest[0].id);say("已移除 "+focus);
  }
  function restart(example:boolean){
    if(!window.confirm("将替换当前清单，未导出的改动会丢失。继续吗？"))return;
    setRows(example?seed:[{...empty,id:"R1"}]);setNext(example?4:2);setFocus("R1");setFresh(!example);say("");
  }
  function field(key:"title"|"who"|"quote"|"jtbd",label:string,placeholder:string){
    const attrs={value:active[key],placeholder,onChange:(e:{target:{value:string}})=>update({[key]:e.target.value})};
    return <label>{label}{key==="quote"||key==="jtbd"?<textarea rows={2} maxLength={1500} {...attrs}/>:<input type="text" maxLength={90} {...attrs}/>}</label>;
  }
  function range(key:"reach"|"impact"|"confidence"|"effort",label:string,min:number,max:number,step:number,unit:string){
    return <label>{label} <output>{active[key]}{unit}</output>
      <input type="range" min={min} max={max} step={step} value={active[key]} onChange={e=>update({[key]:+e.target.value})}/>
    </label>;
  }
  const incomplete=rows.some(r=>!r.title.trim());
  return <>
    <header><b>拾证 / 需求评审</b><span>本地工具 · 刷新前请导出</span></header>
    <div className="trace-actions">
      <button onClick={()=>restart(fresh)}>{fresh?"恢复示例":"新建空白清单"}</button>
      <button onClick={add} disabled={incomplete}>＋ 添加需求</button>
      <button className="primary" disabled={incomplete} onClick={()=>{
        downloadMarkdown({title:"拾证-需求评审",markdown:markdown(scored)});say("已导出当前清单");
      }}>导出 Markdown</button>
    </div>
    <div className="trace-grid">
      <div className="edit-need">
        <div className="line"><h3>编辑 {focus}</h3><button disabled={rows.length===1} onClick={remove}>移除这条</button></div>
        {field("title","需求名称","请先填写名称")}
        {field("who","访谈来源","建议填写匿名访谈编号")}
        {field("quote","用户原话","粘贴一段原始访谈")}
        {field("jtbd","验收条件","怎样判断问题已经解决？")}
        <label>需求类型 · Kano<select value={active.kano_type} onChange={e=>update({kano_type:e.target.value as Requirement["kano_type"]})}>
          <option value="basic">基本需求</option><option value="performance">期望需求</option><option value="excitement">魅力需求</option><option value="indifferent">无差异需求</option>
        </select></label>
        <div className="rice">
          {range("reach","月覆盖",0,1000,1," 人")}
          {range("impact","影响",0.25,3,0.25,"")}
          {range("confidence","信心",0,100,5,"%")}
          {range("effort","投入",0.5,12,0.5," 人月")}
        </div>
      </div>
      <div className="results">
        <RequirementTable requirements={scored.map(r=>({...r,title:r.title.trim()||"未命名需求"}))} selected={focus} onSelect={id=>{setFocus(id);say("")}}/>
        <p className="footnote">点需求名称切换编辑。RICE = 月覆盖人数 × 影响 × 信心比例 ÷ 投入人月。示例分值为演示估算。</p>
        <ReviewCard review={review(rows)}/>
        <p className="footnote">按原话、验收条件、来源的填写比例计分，仅用于排查缺项。内容留在当前页面，不上传访谈数据。</p>
        <p role="status">{incomplete?"请填写需求名称后再新增或导出。":notice}</p>
      </div>
    </div>
  </>;
}
window.mountTrace=(el:HTMLElement)=>createRoot(el).render(<Workbench/>);
declare global { interface Window { mountTrace: (el:HTMLElement)=>void } }
