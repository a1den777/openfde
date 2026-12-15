# OpenFDE

[访问网站](https://a1den777.github.io/openfde/) · [案例库](https://a1den777.github.io/openfde/cases/) · [AI 工作流](https://a1den777.github.io/openfde/workflows/) · [社区话题](https://a1den777.github.io/openfde/community/)

一个关注中国企业 AI 落地的前线部署工程实践社区。我们从公开案例里找出值得讨论的交付问题，邀请工程师与业务团队分享自己的判断。

## 从这里开始

| 企业 | 想验证的问题 | 实践材料 |
| --- | --- | --- |
| 安克创新 | 如何判断邮件该自动回复还是转人工？ | [客服工单拆解](src/articles/cases/anker.md) |
| 广州酒家 | 什么情况下多买一盒反而更便宜？ | [团购报价分析](src/articles/cases/guangzhou.md) |
| 日月重工 | 库存、预留和在途数量怎么区分？ | [物料流转练习](src/articles/cases/riyue.md) |

[国内外 FDE 招聘观察](src/articles/research.md) 从交付内容和验收方式比较不同岗位。查找招聘信息可以直接访问 [人人都是 FDE](https://www.woshifde.com/jobs) 和 [FDE Times](https://fdetimes.net/zh/)。

## AI 工作流

面向一人公司（OPC）、独立创作者和个人服务者。首批整理了长文转图文、录播转教程、客户跟进、个人知识库、RSS 选题和询盘分流。站内可按工具、创作者或用途筛选。提示词在浏览器内拼接，素材不会发送到服务器。实际模型调用由读者在自己的工具中完成。

在 [工作流目录](src/workflows.mjs) 中添加条目即可同步生成详情页、搜索结果和 Markdown 合集。请给出原作者与可直接阅读的出处，区分公开事实和自己的改编，补上脱敏输入、预期输出与验收标准。构建后合集位于 `dist/workflows/openfde.md`。

## 参与社区话题

社区页提供[四组话题文案](public/share/captions.txt)和 [1080 × 1440 配图](public/share/)。欢迎带着原文出处和你的判断发起讨论。可直接通过 GitHub Issue 贡献选题，在公开内容中保留案例与假设的区分。

社区目前为静态话题页。若已有交流渠道，将 GitHub Actions 仓库变量 `PUBLIC_COMMUNITY_URL` 设为其公开 HTTPS 地址，重新部署后网页会显示外部讨论入口。未配置时隐藏该入口。站点无需后端、账号或数据库。

话题编辑入口是 `src/community/topics.mjs`。修改后依次执行 `npm run build`、`npm run posters`、`npm test` 和 `npm run build`。生成海报使用本地 Chrome 与首页插图，生成的文件随仓库提交。发布前请检查中文排版。

## 本地运行

建议使用 Node.js 22.19 或更高版本的 Node.js 22，以及 npm。

```sh
npm ci
npm run dev
```

终端会显示本地地址。静态网站使用 Astro，插图使用 SVG，字体随站点提供，无需 API 密钥或数据库。

- `npm test` 检查话题对应的正文、分享文案和海报尺寸。
- `npm run build` 生成可托管的 `dist/` 目录。
- `npm run preview` 预览已构建的网站。
- `npm run check:site` 在构建后使用本地 Chrome 测试导航、筛选、站内搜索、分享和移动端布局。使用 Edge 时设置环境变量 `BROWSER=msedge`。

## 参与共建

一个带有预期结果的失败样例就可以成为贡献。可参考[投稿模板](public/contribute.md)，通过 Issue 提交选题或通过 Pull Request 修改内容。企业事实需注明公开出处，推演和模拟数据单独标注。请不要上传客户原件、联系人信息、访问密钥或未经授权的内部材料。

- 案例正文位于 `src/articles/cases/<id>.md`。在 `src/data.ts` 的 cases 数组中添加同名 id、标题、来源、行业和标签，案例库与搜索会同步更新。封面绘制逻辑在 `src/components/Cover.astro`。
- 研究正文位于 `src/articles/research.md`。修改标题时同步更新 `src/data.ts` 中的 research。
- 外部资源收录在 `src/data.ts` 的 resources 数组中。岗位信息由原网站维护。

## 发布到 GitHub Pages

将项目文件推送到自己的 GitHub 仓库，在 Settings → Pages → Build and deployment 中选择 GitHub Actions。进入 Actions → Publish OpenFDE，选择 Run workflow 并在 main 分支运行一次。此后推送到 main 会自动运行测试、构建和部署。

工作流读取 Pages 的域名、基础路径与当前 GitHub 仓库地址，同时启用关于页的源码与投稿链接。通过 GitHub Issues 接收投稿需要在仓库中开启 Issues。没有仓库地址的本地构建仅显示可下载的投稿模板。

部署参考 [GitHub Pages 自定义工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。
