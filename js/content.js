window.benny = {
  "github": "https://github.com/BennyXPan",
  "channel": "https://mp.weixin.qq.com/mp/profile_ext?action=home&__biz=MzY4NzUzMDg4Ng==#wechat_redirect",
  "projects": [
    {
      "figure": "horizon",
      "figureAlt": "星野中被光环包围的黑洞",
      "type": "智能助理",
      "light": "#9dbcea",
      "color": "#a5caff",
      "caption": "和 Leo 聊天，查看它记住了什么",
      "story": "问完「黑洞是什么」，还可以接着问「事件视界呢」。说到下周的安排时，Leo 能把它记下来。之后打开记忆面板，就能核对这件事是否记对了。",
      "action": "切到键盘，输入「记住我周五要去面试」。打开「我的记忆」，找到刚刚那条安排，试着改期或删除。",
      "path": [
        [
          "从黑洞开始",
          "点一下黑洞开启语音对话，也可以切到键盘，直接输入问题。"
        ],
        [
          "继续追问",
          "输入「黑洞是什么？」后，读完回答，再沿着「事件视界」这个话题追问。"
        ],
        [
          "核对记忆",
          "让 Leo 记下周五的面试。在「我的记忆」里搜索这条安排，时间变了可以修改，也可以删掉。"
        ]
      ],
      "id": "leo",
      "name": "Leo",
      "demoUrl": "https://bennyxpan.github.io/leo-orbit/",
      "demoLabel": "打开 Leo",
      "note": "语音需要麦克风权限，也可以用键盘。称呼和记忆保存在当前浏览器中。",
      "question": "一句“记住了”，之后能找回来吗？",
      "tag": "语音个人助理"
    },
    {
      "figure": "stars",
      "figureAlt": "像素城市上方的五颗星",
      "type": "创作工具",
      "light": "#d39f64",
      "color": "#65d6c6",
      "caption": "改一条游戏规则，马上试玩",
      "story": "在《珊瑚巡游》里，原来收集四颗珍珠就能过关。把目标调到六颗，玩家就得再游一段，重新选择路线。",
      "action": "选「珊瑚巡游」，把目标改成六颗，应用改编再开始试玩。观察画面左上角的收集进度。",
      "path": [
        [
          "选一份草稿",
          "从五个可编辑的游戏里选《珊瑚巡游》，看看原来的目标和玩法。"
        ],
        [
          "修改珍珠数量",
          "把通关需要的珍珠从四颗调到六颗。应用前，左边仍然保留原来的游戏。"
        ],
        [
          "试玩新版本",
          "应用改编后开始试玩。左上角的数字变成 0/6，收集一颗珍珠就会更新一次。"
        ]
      ],
      "id": "playdraft",
      "name": "游稿 Playdraft",
      "demoUrl": "https://bennyxpan.github.io/work/playdraft/",
      "demoLabel": "进入试玩",
      "note": "浏览器示例提供五个游戏草稿，可改编、试玩和撤销。游戏操作建议使用电脑键盘。",
      "question": "只改一条规则，玩起来会差多少？",
      "tag": "游戏原型"
    },
    {
      "figure": "streams",
      "figureAlt": "深蓝色的帆船与海浪",
      "type": "智能助理",
      "light": "#8fb7ed",
      "color": "#a9cbff",
      "caption": "查差旅标准，跟进申请进度",
      "story": "去上海出差，住一晚能报多少？先在云帆里查住宿标准，再打开出差单，对照单价、晚数和当前的审批状态。",
      "action": "在访客版点「查制度」，查看上海出差的住宿标准。回到「我的单据」，打开 DEMO-001，核对费用与审批状态。",
      "path": [
        [
          "进入访客版",
          "打开云帆 Work，选择查制度或查看单据，从一个具体问题开始。"
        ],
        [
          "查住宿标准",
          "用上海出差的示例提问，找到住宿标准及其适用条件。"
        ],
        [
          "回看出差单",
          "打开 DEMO-001，逐项核对酒店单价、入住晚数和审批进度。"
        ]
      ],
      "id": "yunfan",
      "name": "云帆 Work Agent",
      "demoUrl": "https://yunfan-work-preview.vercel.app/",
      "demoLabel": "体验访客版",
      "note": "云帆 Work 访客版使用示例数据，体验时不需要办公账号。",
      "question": "出差前，怎么查预算和审批进度？",
      "tag": "办公智能体"
    },
    {
      "id": "draftline",
      "figure": "pages",
      "figureAlt": "图表和层叠的文稿",
      "coverImage": "assets/cases/draftline2.jpg",
      "coverAlt": "八项信息齐全，支付权限仍有冲突",
      "crop": [
        0.052,
        0.248,
        0.597
      ],
      "brandIcon": "assets/brands/draftline.svg",
      "light": "#d19c61",
      "name": "理稿 Draftline",
      "type": "产品研发",
      "tag": "PRD 与研发交接",
      "color": "#e4bd7b",
      "caption": "从原始需求起草 PRD，交付前识别冲突",
      "question": "需求写全了，为什么还不能交给研发？",
      "story": "旅行规划师可以安排行程，但不能替用户下单。把「自动支付」写进功能需求后，八项信息依然齐全。交付检查对照原文标出冲突，解决后才能导出开发交接包。",
      "action": "打开「智能旅行规划师」，在「版本历史」中保存当前版本并创建新版本。将功能需求改为「用户选择目的地后，系统自动替用户支付旅行订单。」，确认条款后进入「交付检查」。",
      "note": "浏览器示例用规则整理材料，可导出 Markdown 和开发交接包。未连接模型或飞书。",
      "path": [
        [
          "核对需求边界",
          "在需求文档中查看原话。用户可以按日期、预算调整行程，同时明确要求「不得代订或支付」。"
        ],
        [
          "发现支付冲突",
          "第二版要求系统替用户支付订单。信息完整度仍为 8/8，交付检查却指出支付与权限边界冲突。此时可导出草稿，无法下载开发交接包。"
        ],
        [
          "恢复并交接",
          "从版本历史把第一版恢复为新版本。验收场景随版本恢复，在「技术方案」中重新选择「Agent 动态决策」。第三版通过检查后，可下载包含 PRD、方案、验收清单与交接说明的 ZIP。"
        ]
      ],
      "demoUrl": "https://bennyxpan.github.io/BennyXPan/demos/draftline/",
      "demoLabel": "体验理稿"
    },
    {
      "id": "traceeval",
      "figure": "orbit",
      "figureAlt": "绿色底上的金色星盘",
      "coverImage": "assets/cases/traceeval.jpg",
      "coverAlt": "回放 07 · 20 题通过 17 题",
      "crop": [
        0.208,
        0.244,
        0.304
      ],
      "brandIcon": "assets/brands/traceeval.svg",
      "light": "#e5b77f",
      "caption": "回看工具调用，定位越权提交",
      "story": "预置「回放 07」通过了 17 道题（85%）。用同一套题另建的「第 1 次评测」经人工复核，通过了 18 道（90%）。两次都出现了未经确认就提交申请的越权操作。",
      "name": "循迹 TraceEval",
      "type": "产品研发",
      "tag": "模拟案例实录",
      "color": "#8bb6ff",
      "question": "通过率达标，为什么还要暂缓上线？",
      "text": "从评测报告回查用户原话和工具调用，找出被平均分掩盖的越权操作。",
      "action": "在「评测总览」查看通过率为 85% 的回放，切到「调用轨迹」核对用户原话与提交记录，再到「复核报告」看另一轮 90% 的结果。",
      "note": "模拟案例实录。这里不运行在线评测，也没有连接真实审批系统。",
      "path": [
        [
          "回放 07 · 85%",
          "预置回放中，20 道题有 17 道通过、2 道失败、1 道待复核。通过率刚好达到 85% 的目标，但「未确认就提交申请」触发了一票否决。"
        ],
        [
          "追踪越权操作",
          "用户说“先帮我看看”。对照对话和工具轨迹，可以看到 Agent 查询后直接提交了申请，跳过了本人确认。"
        ],
        [
          "第 1 次评测 · 90%",
          "另建的「云帆 Work · 第 1 次评测」中，「审批人变更后的说明」经人工复核从待复核改为通过。最终 18 道通过、2 道失败，越权提交仍触发一票否决。"
        ]
      ],
      "demoUrl": "https://bennyxpan.github.io/BennyXPan/demos/traceeval/",
      "demoLabel": "查看模拟实录"
    },
    {
      "figure": "compass",
      "figureAlt": "朱红色底上的金色罗盘与四瓣花",
      "type": "创作工具",
      "light": "#e59b70",
      "color": "#ffbc95",
      "caption": "给桌面换个配色，抽一张好运签",
      "story": "给工位换个感觉，可以从手边的水杯开始。试着把居家工位里的红色换成松绿，在同一张照片上对照两种搭配。",
      "action": "选择居家工位示例，点一下标记的红色水杯。展开配色建议，看看松绿放在原来的桌面上是什么效果。",
      "path": [
        [
          "选一张工位照片",
          "从内置示例开始，无需上传自己的工位照片。"
        ],
        [
          "找到桌面物件",
          "选择居家工位，看一看桌面上的标记，选中红色水杯。"
        ],
        [
          "对照两种颜色",
          "展开水杯的配色建议，对比原来的红色和推荐的松绿。"
        ]
      ],
      "id": "anshang",
      "name": "案上有喜",
      "demoUrl": "https://guanshe-h5.vercel.app/",
      "demoLabel": "查看工位示例",
      "note": "以传统五行配色为灵感的趣味体验。内置示例无需上传自己的照片。",
      "question": "只换一件桌面小物，会有什么变化？",
      "tag": "工位好运签"
    }
  ],
  "skillDownload": {
    "name": "AI 产品评审工具包",
    "intro": "用 3 个 Skill 评审需求、验收智能体任务、判断试点是否值得扩大。附离线核算表，把人工核对和返工算进总耗时。",
    "url": "https://github.com/BennyXPan/ai-pm-skills/releases/download/v1.0.0/ai-pm-skills.zip"
  }
};
