// Each X permalink has a second, readable source. Keep the project maintainer
// separate from the author of the original idea.
export const creatorFlows = [
 {
  id:'serial', category:'小说创作', role:'连载作者', color:'#7450ce',
  title:'停更小说怎么续写下一章', tool:'武行网文创作 Skill', author:'武行', account:'@AIGCwuhang',
  skills:['wuhang-novel'],
  chain:['已有章节','核对伏笔','新章草稿'], icons:['book','list','edit'],
  about:'把旧稿整理成人物状态和未解伏笔，先看下一章怎么接，再决定是否写正文。',
  reference:'武行的项目支持接入旧稿、维护角色状态、制定章纲和逐章审稿。这里只取恢复连载这一段。',
  attribution:'X 链接由 SkillsMP 条目列出。功能依据武行的仓库说明整理，示例为 OpenFDE 原创。',
  links:[['GitHub · 武行原项目','https://github.com/AIGCwuhang/wuhang-novel-skill'],['X · @AIGCwuhang','https://x.com/AIGCwuhang/status/2118578208534843639'],['武行 · Skill 原文','https://github.com/AIGCwuhang/wuhang-novel-skill/blob/main/skills/wuhang-novel/SKILL.md'],['SkillsMP · 来源索引','https://skillsmp.com/creators/aigcwuhang/wuhang-novel-skill/skills-wuhang-novel']],
  steps:[
   ['从停更处倒着读','把最后两章、早期伏笔所在的段落和人物设定放在一起。标清章节号。先把叙述者知道的事和角色亲眼见过的事分开。'],
   ['核对下一章能写什么','为主要人物各列一行，记录所处位置、已知信息、随身物品和眼前目标。给每个未解问题附上章号。设定与正文冲突时，请作者选择版本。'],
   ['只推进一章','如果已经配置武行的工具，指定旧稿目录并从章纲接续。也可以直接用下方指令。作者选定方向后再试写开头，列出新增伏笔与兑现的线索。']
  ],
  sample:'第 2 章｜林遥把父亲留下的怀表锁进车站 17 号柜。\n第 6 章｜末班车停运，林遥第一次见到值班员。对方递来一张写着 17 的旧车票。\n作者要求｜本章不揭开值班员的身份。',
  result:'现状｜林遥在车站。怀表最后出现于柜内，尚未确认是否还在。【第 2、6 章】\n未解｜车票数字和柜号是否有关？值班员知道什么？\n方向 A｜林遥先核对车票日期，发现那天车站尚未启用。\n方向 B｜林遥回到柜前，听到柜门里传来两种走时声。两者都是备选剧情。',
  prompt:'请作为连载编辑接读我的原稿。先交付人物状态表、未解伏笔表和冲突清单，每条注明章号，区分已发生事实、角色推测和你的新建议。提出两种情节走向，分别标出伏笔如何推进、哪条线暂缓。等我选定后再写一章的开头与更新记录。不要自行改动原稿或一次续写多章。',
  check:'对照原文，人物没有凭空获得消息或物品。新增情节都标为备选，保留作者明确要求暂缓的揭示。',
  related:['下一步，把片段改成六格图文','workflows/storyboard/']
 },
 {
  id:'storyboard',category:'小说创作',role:'故事创作者',color:'#bc4a35',
  title:'从小说片段到六格图文分镜',tool:'AI 漫剧一点通',author:'Shun1989',account:'项目整理者',
  skills:['produce-ai-manga-drama'],
  chain:['故事片段','六格分镜','配图指令'],icons:['text','gallery','edit'],
  about:'把情节拆成六个可以画出来的动作，让人物衣着、道具和空间位置前后连贯。',
  reference:'Shun1989 在仓库中把 @ponyodong 的 X 帖列为研究起点，整理了角色一致性、场景调度和六格分镜的方法。',
  attribution:'项目面向漫剧制作。OpenFDE 将其改为静态图文练习，沿用原创的车站故事，未搬运原帖或项目素材。',
  links:[['GitHub · Shun1989 方法库','https://github.com/Shun1989/ai-manga-drama-guide'],['X · 研究起点 @ponyodong','https://x.com/ponyodong/status/2076865124238061911']],
  steps:[
   ['固定角色与空间','只选一段自有或获准改编的情节。写下人物服装、标志物、道具在哪只手、镜头朝向。原文没有的细节标成创作选择。'],
   ['每一格只推进一件事','把关键变化拆成六个画面。先用文字检查因果关系，再给每格配景别、主体动作和短旁白。内心独白尽量用动作承载。'],
   ['先核对首尾两格','把不变的视觉设定和每格独有的动作分开。先确认首尾构图再补中间四格。票面、柜号等重要文字留给排版阶段，避免图像模型写错。']
  ],
  sample:'原创片段｜林遥穿深蓝雨衣，左手攥着一张旧车票。她走到 17 号柜前，将耳朵贴在柜门上。门后竟有两种走时声。她没有打开柜子。',
  result:'固定项｜深蓝雨衣，左手旧票，17 号柜始终关闭。\n① 空车站远景。② 左手票根特写。③ 林遥停在柜前。④ 侧脸贴上铁门。⑤ 两种节奏的拟声字，留待后期添加。⑥ 右手停在锁孔前。\n第 4 格提示｜侧面近景，深蓝雨衣的林遥贴耳听门，左手仍握票根，冷白灯光，画面右上留白。',
  prompt:'把我有权使用的小说片段改编成六格静态图文。先提炼不变的角色、道具与空间位置，再逐格给出景别、可见动作、旁白、中文配图提示和排版留白。所有新增设定标成建议。逐格核对角色所知和道具位置，不提前揭示结局。交付文字分镜与生图提示后停下。',
  check:'去掉旁白仍能看懂事件顺序。人物位置、衣着和道具可连续追踪，结尾没有越过原稿。',
  related:['下一步，设计小红书系列图文','workflows/xhs-series/']
 },
 {
  id:'wechat-draft',category:'图文发布',role:'公众号作者',color:'#078669',
  title:'给旧文章配图，排成公众号草稿',tool:'宝玉 Skills',author:'宝玉',account:'@dotey',
  skills:['baoyu-article-illustrator','baoyu-post-to-wechat'],
  chain:['原稿','配图规划','微信排版'],icons:['text','gallery','news'],
  about:'把配图点位、插图说明和发布前检查放进同一份稿子，最后由作者预览。',
  reference:'宝玉分享过用 Agent 给文章配图的方法。仓库提供 baoyu-article-illustrator 和 baoyu-post-to-wechat，后者包含 Markdown 到微信 HTML 的转换。',
  attribution:'配图方法参考宝玉的文章及项目说明。下面的图文排版与发布前复核由 OpenFDE 补充。',
  links:[['GitHub · 宝玉 Skills','https://github.com/JimLiu/baoyu-skills'],['X · @dotey 文章配图','https://x.com/dotey/status/2011907793520116215'],['文章配图 · Skill 原文','https://github.com/JimLiu/baoyu-skills/blob/main/skills/baoyu-article-illustrator/SKILL.md'],['公众号草稿 · Skill 原文','https://github.com/JimLiu/baoyu-skills/blob/main/skills/baoyu-post-to-wechat/SKILL.md'],['可读转载 · 觉醒 AI 知识库','https://www.jxxy.net/ai/articles/dotey-2011907793520116215/']],
  steps:[
   ['找出读者会卡住的段落','用 Markdown 旧稿，保留原文标题、引用和段落编号。让 AI 标出最难用文字说清的位置，例如旅行路线和停留时间。'],
   ['先出配图清单','给每张图一个明确任务。用 baoyu-article-illustrator 的思路标出插图位置、主体、图注和必需数据。没有可用的生图工具时，先交付插图说明。'],
   ['检查公众号预览','已有排版工具的用户可以把确认后的 Markdown 转成适合微信的 HTML。未连接公众号时先生成本地预览；将草稿写入公众号和对外发布分别交给作者决定。']
  ],
  sample:'标题｜周末半日散步路线\n第 1 段｜从车站步行 10 分钟到书店，逛 30 分钟，再走 15 分钟到河边。时间均为模拟。\n第 2 段｜河边适合拍落日。',
  result:'图 1｜第 1 段后放一张路线图，依次标出车站、书店和河边，用两段箭头注明步行时间。\n图注｜步行 25 分钟，书店停留 30 分钟，合计 55 分钟（模拟）。\n预览检查｜手机上能区分步行和停留时间。',
  prompt:'为下方文章制作公众号图文草稿。先找最多三个真正需要图解的位置，按段号列出读者难点、构图、图注、配图提示、图片替代文本。然后输出含配图占位符的 Markdown 和一份可预览的简洁内联样式 HTML。保留原有来源、数字与适用条件。没有图片时明确标注占位，不要伪造图片地址，不要登录或调用发布接口。',
  check:'每张图都能解释一个正文难点。数字、图注和原文相符。检查窄屏换行、外链和图片占位，再决定是否上传。',
  related:['把这篇文章拆成图文卡片','workflows/article-cards/']
 },
 {
  id:'xhs-series',category:'图文发布',role:'个人运营者',color:'#bd3c69',
  title:'把一期内容排成小红书连载',tool:'WorkBuddy XHS Skills',author:'lvecho',account:'项目整理者',
  skills:['wb-xhs-topic-bank','wb-xhs-schedule-review'],
  chain:['素材库','系列拆页','发布排期'],icons:['files','layers','list'],
  about:'将一份旧稿和读者问题拆成三篇各自独立的笔记，留下排期与复盘表。',
  reference:'lvecho 的项目注明了 @Eejoylove 的 X 文章来源，并整理出定位、选题、拆页和复盘等技能，适合复用已有内容。',
  attribution:'X 文章作者与技能仓库维护者分别署名。三篇连载示例由 OpenFDE 设计，不承诺阅读量或涨粉效果。',
  links:[['GitHub · lvecho 工作流','https://github.com/lvecho/workbuddy-xhs-skills'],['X · @Eejoylove 小红书实践','https://x.com/Eejoylove/status/2074028317498601870']],
  steps:[
   ['挑选三种读者问题','把原稿、读者真实提问和能公开的截图说明放在一起。没有评论时允许提出假设，但别把假设写成真实反馈。'],
   ['拆成三条独立笔记','第一篇讲现象，第二篇给操作步骤，第三篇拆失败案例。每篇都给出封面、分页文案、所需证据和结尾提问，不要求读者先看上一篇。'],
   ['排期后再审核','把候选稿填入排期表，给每篇设置素材状态、复核人和待发布渠道。发布后由作者补录真实的收藏、评论和新问题，决定下一篇。']
  ],
  sample:'旧稿｜停更多日的小说如何找回写作状态。素材有前六章原稿、人物表、一个提前泄露悬念的废稿。目标读者是第一次连载的作者。',
  result:'第 1 篇｜停更后先读哪两章？附选择依据。\n第 2 篇｜用一张人物表找回角色记忆。附填表示例。\n第 3 篇｜废稿里谁提前知道了秘密？对照原文说明。\n复盘栏｜计划日、稿件、缺失素材、状态、发布后反馈。初始状态均为待复核。',
  prompt:'按指定读者和我提供的原始素材，策划三篇互不重复的小红书笔记。每篇交付读者问题、标题、四页分镜、配文、结尾提问和原文依据。再给一份可粘贴到表格的 TSV 排期，包含稿件、相对日期、缺失素材、复核人、状态和反馈。未提供的数据留空，不编造用户反馈，所有笔记停在待复核状态。',
  check:'读者只看其中一篇也能有收获。三篇都有不同的素材依据，文案和插图上的数字、署名一致。',
  related:['单篇图文怎么拆页','workflows/article-cards/']
 }
];
