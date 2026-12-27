# 潘新宙 · BennyPan

[BennyPan OS](https://bennyxpan.github.io/os/) · [个人网站](https://bennyxpan.github.io/) · [作品目录](https://bennyxpan.github.io/projects.html) · [关于我](https://bennyxpan.github.io/about.html)

这里收录了六个可在浏览器中操作的公开示例。无需登录或启动本地服务。请使用示例材料，避免在共用设备上保存私人信息。

| 项目 | 可以试什么 | 公开版范围 |
| --- | --- | --- |
| [云帆 Work](https://bennyxpan.github.io/work/yunfan/) | 查审批进度、看单据、体验图片编辑 | 模拟办公数据，不访问企业账号 |
| [商品图翻译](https://bennyxpan.github.io/work/localize/) | 切换站点、发现错规格、换图并导出报告 | 合成素材与预先保存的翻译和 OCR 记录 |
| [拾忆](https://bennyxpan.github.io/work/shiyi/) | 从问题检索原文、加星、完成行动 | 12 条示例资料，关键词匹配，进度保存在浏览器 |
| [游稿](https://bennyxpan.github.io/work/playdraft/) | 调整改编规则、试玩和撤销 | 复用五个游戏草稿和 Canvas 引擎，不生成新游戏 |
| [定稿](https://bennyxpan.github.io/work/draftline/) | 提取需求、复核 PRD、检查验收项、导出 Markdown | 浏览器规则版，不连接个人模型和飞书 |
| [开稿](https://bennyxpan.github.io/work/kaigao/) | 对比两套宠物医院预约流程、导出设计说明 | 20 条构造需求的模型历史回放，新输入使用规则分析 |

## 维护

在仓库根目录运行 `python3 -m http.server 8000 --bind 127.0.0.1`，打开 [本地作品目录](http://127.0.0.1:8000/projects.html)。GitHub Pages 从 main 根目录发布。目录和介绍使用静态 HTML，作品截图位于 `assets/previews/`。每个 `work/` 子目录是独立的网页发布版本。部分脚本和样式是构建产物。旧分享地址保留兼容入口。

## 来源

定稿的组件决策逻辑移植自 [Agent Workshop](https://github.com/hubooooooo/agent-workshop)，工作流程参考 [Idea to Launch Kit](https://github.com/hubooooooo/idea-to-launch-kit)。许可随 [定稿](work/draftline/THIRD_PARTY.txt)、[云帆](work/yunfan/)、[开稿](work/kaigao/LUCIDE-LICENSE.txt) 和 [游稿](work/playdraft/ACORN-LICENSE.txt) 一并保留。网站的 Manrope 字体使用 [SIL Open Font License](assets/Manrope-OFL.txt)。


## BennyPan OS

[启动终端](https://bennyxpan.github.io/os/)逐行显示介绍，随后自动进入[个人桌面](https://bennyxpan.github.io/os/#about)。按 Enter 可提前进入。桌面的「全部项目」打开[六个项目的直达列表](https://bennyxpan.github.io/os/#projects)。「产品」和「工具」保留文字介绍和体验链接。[公众号精选](https://bennyxpan.github.io/os/#notes)收录三篇 Ask Benny 文章的站内阅读版，图文来自作者的公众号原稿，与微信后台独立维护。按 `/` 输入 `open notes` 可打开文章目录。底栏只识别站内导航。

GitHub 个人主页的浅色终端自动切换到带侧栏的桌面。左侧菜单通过页内锚点切换首页、产品、工具、Ask Benny 和公众号精选。点文章标题可在原处阅读节选，仅底部「展开」进入完整桌面。各画面的标题、菜单和正文在同一横向滚动区中按行对齐，请保留生成文件中的空格和换行。在仓库根目录运行 `python3 tools/render-profile.py` 可重新生成图形，标准输出是个人主页仓库的 README。上线时先发布本站的资源，再更新个人主页。

终端入口与侧栏布局参考 [HiWhaleW](https://hiwhalew.github.io/)。页面、图标和交互使用本站代码实现，项目演示与个人网站共用。
