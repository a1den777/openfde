# OpenFDE

[访问网站](https://a1den777.github.io/openfde/) · [实践工具](https://a1den777.github.io/openfde/reproduce/) · [作品广场](https://a1den777.github.io/openfde/community/) · [AI 创业](https://a1den777.github.io/openfde/interactive/) · [机会广场](https://a1den777.github.io/openfde/opportunities/) · [AI 工作流](https://a1den777.github.io/openfde/workflows/)

OpenFDE 是研究个人 AI 创业和业务落地的开放社区。我们从谁愿意付钱、如何获客和服务交付需要多少成本出发，区分原作者公开的资料与国内可尝试的做法。

## AI 创业案例研究与实践

[创业案例库](src/ventures.mjs) 覆盖一人公司、互动创作、AI 漫剧、家庭回忆录、独立产品出海、AI 写真、数字商品和企业询盘。每篇提供公开出处、证据边界、试单建议和访谈指令。报价不代表销量，作者自述未经独立审计，实践工具的实测也不代表客户付费。

补充案例时请保留原作者与一手来源，将公开信息写入 facts，局限写入 limit。其余栏目用于分析和试验设计。欢迎通过 GitHub Issues 投稿真实尝试和失败经验。

## 实践工具

第一批有旅行纪念票、小说六格分镜、字幕转教程、询盘分流和周报时间轴。每个项目说明借鉴的原作、测试范围和生成偏差。使用自编样例，实测的是文字处理环节。浏览器不会自动向模型发送素材。

- 在 `/reproduce/` 打开项目，可直接修改实测结果或复制指令给你使用的模型，粘贴 JSON 后校验和导出。
- 下载复现包并解压，用 Node.js 22 在解压目录执行 `node run.mjs --example` 重放样例。准备本地 Ollama 和 deepseek-r1:8b 后，可用 `node run.mjs input.txt` 处理自己的素材。两个命令都会覆盖 output 中的同名文件。
- 贡献者在 [projects.mjs](src/reproduce/projects.mjs) 维护来源和样例。`npm run reproduce -- travel` 会用本地 Ollama 重跑指定样例，更新 [实测记录](src/reproduce/results)。省略项目编号将重跑全部。发布前请人工核对结果并同步更新 [复现评价](src/reproduce/library.ts)。
- `npm test` 校验记录与导出规则。先执行 `npm run build`，再运行 `npm run check:site`，在独立目录解压重放每个包并用本机 Chrome 检查页面。

## 作品广场

[社区数据](src/community/inspirations.ts) 汇集作品、图文用法和工作流。可以按内容形式、场景和复用方式筛选，点击「拿走指令」复制任务书，或用「改成我的」补充改编目标。网页只在本地拼接指令。投稿和创作挑战通过 GitHub Issues 收集，经人工核实后收录。

[AI 作品与用法](src/community/showcase.mjs) 分别记录作者、原帖、体验或示例入口、原图地址和图片出处。图文案例的署名与原帖链接依据 [PicoTrex 示例集](https://github.com/PicoTrex/Awesome-Nano-Banana-images) 整理。新增内容时请给出能追溯的来源，使用源站原图，明确标注复用条件。复用步骤和改写指令由 OpenFDE 独立整理。

书签保存在当前浏览器。进入「我的收藏」可导出 Markdown，或分享当前筛选结果的链接。链接只包含作品编号，不包含改编草稿。

[国内外 FDE 招聘观察](src/articles/research.md) 从交付内容和验收方式比较不同岗位。查找招聘信息可以直接访问 [人人都是 FDE](https://www.woshifde.com/jobs) 和 [FDE Times](https://fdetimes.net/zh/)。

## AI 创业

[作品库](src/popular.mjs) 记录原作、作者、热度和变现依据。[项目拆解](src/projects.ts) 按作品 ID 添加原创原型建议、难度和参考项目，构建时生成详情页与 AI 指令。新增作品时请同步补齐这两处数据，区分奖金、获奖记录和未经验证的商业假设。

## AI 工作流

面向一人公司（OPC）、独立创作者和个人服务者。内容覆盖小说续写、六格分镜、公众号配图、小红书连载、长文转图文、录播转教程、客户跟进、个人知识库、RSS 选题和询盘分流。

在首页搜索灵感、项目、工作流和机会，或按使用场景和资料类型筛选。首页精选由 [solutions.mjs](src/solutions.mjs) 中的 `featuredIds` 配置。卡片只使用[来源原图](src/workflow-covers.mjs)，无图或加载失败时显示文字。预览中的输入和产出都是模拟示例，收录状态与独立复现分开标注。

选一条工作流，点击「交给 AI」，粘贴到常用助手。指令包含操作步骤、交付要求、验收标准和原始出处。在详情页填入素材后，复制时会附上该素材。网页仅在本地拼接文字，不调用模型、安装第三方技能或发布内容。

需要让智能体自行选择时，可以给它[工作流索引](https://a1den777.github.io/openfde/workflows/index.json)，按输入和预期输出筛选，再读取对应的 `task` 链接。无法联网的助手可以直接使用下载的 Markdown 任务书。任务书由 OpenFDE 独立编写，原项目及文章归原作者所有。

在 [工作流目录](src/workflows.mjs) 或 [创作工作流](src/creator-flows.mjs) 添加条目即可同步生成详情页、搜索结果、任务书和 Markdown 合集。请给出原作者与可直接阅读的出处，区分公开事实和自己的改编，补上脱敏输入、预期输出与验收标准。构建后合集位于 `dist/workflows/openfde.md`。

## 机会广场

[机会列表](src/opportunities.ts) 收录带出处的需求、悬赏与外包、创作激励和合作渠道。根据原站标注发布日期或参与期限，区分项目与常设平台。条目由人工维护，参与前请核对原帖的最新状态。

## 求职话题

求职讨论和分享海报保留在职业研究页，文案在 `src/community/topics.mjs`。修改后依次执行 `npm run build`、`npm run posters`、`npm test` 和 `npm run build`。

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

- 研究正文位于 `src/articles/research.md`。修改标题时同步更新 `src/data.ts` 中的 research。
- 网站索引位于 [src/resources.mjs](src/resources.mjs)。新增网站时填写名称、用途与直达链接，可选用原站图标。资源导航和全站搜索共用同一份索引。常用网站只保存在当前浏览器。

## 液态玻璃交互

导航、站内搜索、手机菜单和工作流控件通过 Astro 的 React 集成加载。组件源码取自 [Liquid Glass UI](https://liquidglass.onemorethink.dev/docs)，保存在 `src/components/liquid-glass/`，参见 [MIT 许可](public/liquid-glass-LICENSE.txt)。样式调整在 `src/glass.css` 及调用组件中完成。外链原图保留在文章和卡片中，不参与玻璃折射。

工作流的分类和视图支持方向键，站内搜索可按 Ctrl / ⌘ + K 打开。浏览器不支持 WebGL2 时，控件使用 CSS 显示，搜索和复制仍可用。

## 发布到 GitHub Pages

将项目文件推送到自己的 GitHub 仓库，在 Settings → Pages → Build and deployment 中选择 GitHub Actions。进入 Actions → Publish OpenFDE，选择 Run workflow 并在 main 分支运行一次。此后推送到 main 会自动运行测试、构建和部署。

工作流读取 Pages 的域名、基础路径与当前 GitHub 仓库地址，同时启用关于页的源码与投稿链接。通过 GitHub Issues 接收投稿需要在仓库中开启 Issues。未指定 `GITHUB_REPOSITORY` 时，Issue 链接指向 `a1den777/openfde`。

部署参考 [GitHub Pages 自定义工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。
