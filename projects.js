// 项目按数组顺序展示。普通项目可填 link 直接跳转，或用 sections 编写站内案例。
// 交互原型的 id 对应 js/studio.js 中的演示，reference 是参考方向的原仓库。
window.projects = [
  {
    id: 'yingwu', name: 'Yingwu', title: '映物 · 商品图 Agent',
    cover: 'assets/works/yingwu.svg', status: '已上线',
    summary: '上传一张商品照片，选择画幅和场景，生成多版商品图并对比下载。',
    link: 'https://bennykb0824-prog.github.io/yingwu-product-agent/'
  },
  {
    id: 'trace', name: 'Trace', title: '拾证 · 访谈决策台',
    cover: 'assets/works/trace.svg', accent: '#c9b4fb',
    summary: '把访谈原话和需求放在一起，勾选不同意见，看看哪些验收条件需要改。',
    reference: 'PLA-yi/PM_Agent_Team',
    note: '用一组模拟访谈检验商品图批量导出的需求。勾选依据后，本地规则会更新需求草稿。',
    rationale: '产品经理整理访谈时，很容易把一句“想要批量下载”概括成“导出全部图片”。所以我把支持意见和例外情况并排放回决策过程。每条验收条件都保留访谈编号，评审时可以回头核对。'
  },
  {
    id: 'echo', name: 'Echo', title: '回声 · 评论洞察',
    cover: 'assets/works/echo.svg', accent: '#97d6ff',
    summary: '按渠道比较用户在意的问题，点开任意主题，回到支撑判断的评论原文。',
    reference: 'PLA-yi/social-media-scraper',
    note: '切换示例渠道，或粘贴自己的评论。数据仅在当前页面按关键词分组，一条评论只计入首个匹配主题。',
    rationale: '运营同学看到“很多人嫌慢”，下一步往往是确认慢在哪儿。我让主题图表直接充当筛选器，点一下就能读原文。没有匹配到的内容单独保留，方便发现分类遗漏。'
  },
  {
    id: 'relay', name: 'Relay', title: '织序 · 调研任务编排',
    cover: 'assets/works/relay.svg', accent: '#9ce5c9',
    summary: '把一个调研问题拆成按渠道执行的任务，检查样本量，再导出调研清单。',
    reference: 'PLA-yi/Social-Media-Scraper-Skills',
    note: '设置问题、渠道和样本上限，生成可以交给同事或 Agent 的 Markdown 任务单。演示不会访问社交平台。',
    rationale: '同一句“看看大家怎么评价新功能”，可能被理解为完全不同的工作量。我先让发起人看见每个渠道的样本上限，再写清来源记录和去重规则，方便执行前就发现范围偏差。'
  },
  {
    id: 'pulse', name: 'Pulse', title: '听潮 · 直播问答台',
    cover: 'assets/works/pulse.svg', accent: '#ffad83',
    summary: '把重复弹幕归为同一个问题，挑出值得现场回答的内容，整理成提词卡。',
    reference: 'PLA-yi/LiveScope',
    note: '用三段模拟弹幕体验一场耳机直播。推进场次，选择问题，编辑主播提示并标记已答。',
    rationale: '主播需要知道有多少人反复追问，以及刚才有没有答过。我让场控可以从归类结果下钻到原话，编辑简短的提词卡。新一轮出现追问时，已答的话题会重新进入待答队列。'
  },
  {
    id: 'tiles', name: 'Tilekit', title: '造境 · 关卡草图',
    cover: 'assets/works/tiles.svg', accent: '#f4d891',
    summary: '用一句话搭出迷宫，修改墙壁和星星，在同一张地图上直接试玩。',
    reference: 'Innate-Labs/Noobi.ai',
    note: '输入“简单、两颗星”或“困难、三颗星”试试。本地规则生成地图，编辑后会检查起点到星星和出口是否连通。',
    rationale: '一句话生成关卡后，设计者常常只想挪动一堵墙。我把生成、局部编辑和试玩放在同一张图上。改动如果堵住必经路线，试玩前就能看见提示。'
  }
];
