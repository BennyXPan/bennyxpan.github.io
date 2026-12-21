# 拾证 · 需求评审台

[在线使用](https://bennykb0824-prog.github.io/projects.html?id=trace) · [上游 PM Agent Team](https://github.com/PLA-yi/PM_Agent_Team/tree/826fff1323be9aad2a159786f3a3217ca0086d9d) · [MIT 许可](LICENSE.upstream)

基于 PLA-yi 的 [ReportPreview.tsx](https://github.com/PLA-yi/PM_Agent_Team/blob/826fff1323be9aad2a159786f3a3217ca0086d9d/web/src/components/ReportPreview.tsx) 做的浏览器端二次开发。保留了 RICE 排序表、Kano 类型、评审卡、评分条和 Markdown 下载函数。可以对比[原样引入的片段](https://github.com/bennykb0824-prog/bennykb0824-prog.github.io/blob/f1038de1260911a01bb58ec4e2c068b142f77a1d/trace/src/ReportPreview.tsx)和[改造后的组件](src/ReportPreview.tsx)。

## 改了什么

- 在原来的只读报告表格中选择条目，录入匿名访谈出处、原话、需求及验收条件。可以从空白清单开始。
- 新增月覆盖、影响、信心和投入四项输入。前端直接计算 RICE 并重新排序，切换顺序后仍然编辑同一条需求。
- 把原评审卡从模型打分改成可复算的字段完整度。三个字段各占三分之一，分别统计有内容的条目比例。分值不表明访谈真实或需求正确。
- 导出时写入每条需求的参数、原始证据、缺项与验收条件。示例数值和访谈均为模拟数据。

此版本在浏览器内运行，没有部署上游 Go 服务、模型或爬虫。编辑内容不上传，刷新前请导出。

## 开发

在本目录中使用 Node.js 22 或更高版本运行以下命令。

```sh
npm ci
npm test
npm run build
```

构建产物为 `../js/trace.js`。在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1` 后访问 [本地评审台](http://127.0.0.1:8000/projects.html?id=trace)。

上游代码版权归 PLA-yi 所有。React、React DOM 和 Scheduler 的许可文件随附于本目录。
