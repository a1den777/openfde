// Static evidence snapshot. Check the work ID, not just the title, when updating an award.
export const checkedOn='2026-12-18';
export const awardPage='https://www.bilibili.com/opus/1245306989922222104';
export const toyRules='https://www.bilibili.com/opus/1241171666570051585';
export const redRules='https://agree.xiaohongshu.com/h5/terms/ZXXY20260630004/-1';
const toyShowcase='https://www.bilibili.com/toy/intro';
const press='https://tech.caijing.com.cn/20260905/5181921.shtml';
const jiemian='https://finance.eastmoney.com/a/202609153875122428.html';
const interview='https://www.xiaoyuzhoufm.com/episode/6b22970fb38cd126ac32c502';
const redSources={
  pearls:{date:'2026-12',links:[['作者访谈',interview],['人次报道','https://timeline.sohu.com/news/YOshiDFA1N']]},
  market:{date:'2026-11-19',links:[['中国青年报','https://www.thepaper.cn/newsDetail_forward_34511656']]},
  bbq:{date:'2026-09-22',links:[['游戏日报访谈','https://timeline.sohu.com/news/FXNSsXZDK3?from=news'],['源Sight 数据','https://4g.stockstar.com/detail/IG2026092200032201']]},
  stars:{date:'2026-11-28',links:[['市象 · 钛媒体','https://www.tmtpost.com/8221347.html']]},
  english:{date:'2026-09-15',links:[['界面新闻',jiemian]]},
  firewater:{date:'2026-09-15',links:[['界面新闻',jiemian]]}
};
// These Toy pages require sign-in. Their counts come from the public showcase.
const showcaseIds=new Set(['GameHub','8DkzedG4BWFyzXfX','MeetVerity','lineage-forest']);
const entries=[
  {id:'project-neko',title:'猫娘计划 · 共创应援榜',author:'W博士与AI猫娘',heat:'5.9 万次玩过',award:'一等奖',
   note:'冠军项目获 100 万元奖金，金额归属《猫娘计划》整体，不能算作应援榜收入。',
   image:'https://i0.hdslb.com/bfs/new_dyn/1b1d8def401ddee330a68d2bbba674031211412540.png@1192w.avif'},
  {id:'pearls',title:'阿珠开蚌直播间',author:'莲子_沉淀中',heat:'180 万人次体验',
   note:'可试首饰图鉴付费版。游戏里的珍珠交易是模拟玩法。',
   image:'https://image.xyzcdn.net/FqSC8WHahQyHQ2Ocy9bonT39lZO1.JPG'},
  {id:'MemeMash',title:'万梗捏 · 赛博捏捏乐',author:'扎克鸡',heat:'236.2 万次玩过',award:'Toy 互动创新奖',
   note:'作者把捏捏乐做成系列视频。比赛确认获奖，单项奖金未核实。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/MemeMash/poster_4741.jpg'},
  {id:'market',title:'清明上河图：我在汴京摆地摊',author:'曲勇旭',heat:'60 万人体验',
   note:'可和博物馆合作定制市集任务，将馆藏细节变成互动线索。',
   image:'https://imgpai.thepaper.cn/pphimage/20261119/be39652a-3356-4bdc-ac62-2becc01fd0ee.jpg'},
  {id:'3avpeuj9fIhdehr3',title:'宇宙无敌超级霹雳咒术回战',author:'超绝可爱无邪酱',heat:'1046.3 万次玩过',
   note:'作品页关联了多期无伤挑战。可将高难度打法剪成攻略视频，争取视频收益。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/3avpeuj9fIhdehr3/poster_47237.jpg@240w_180h_1c.webp'},
  {id:'shushu',title:'三角洲小涛查 · 卡战备模拟器',author:'Orzice小涛查',heat:'188.2 万次玩过',award:'Toy 互动创新奖',
   note:'以「小涛查助手」获奖。配装工具还为赛季更新和攻略视频提供选题。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/shushu/poster_9990.jpg'},
  {id:'bbq',title:'烤肉模拟器',author:'破晓',heat:'超 120 万名玩家',
   note:'可用原创菜单做餐饮品牌定制关卡，按项目收费。',},
  {id:'SBTI',title:'SBTI 人格测试',author:'Q肉儿串儿',heat:'819.1 万次玩过',
   note:'关联介绍视频有 575.9 万次观看。可把测试结果解读做成视频系列。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/SBTI/poster_1772.jpg'},
  {id:'rhythm-vocaloid',title:'节奏术力口',author:'墨白茜兔',heat:'607.4 万次玩过',award:'Toy 互动创新奖',
   note:'已获互动创新奖。关联视频按节日更新曲目，可继续制作授权曲目特辑。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/rhythm-vocaloid/poster_6501.jpg'},
  {id:'stars',title:'折星星',author:'青提盖盖',heat:'18.2 万游玩人次',
   note:'可把自选星纸、祝福卡和纪念日期做成付费主题包。',
   image:'https://images.tmtpost.com/uploads/images/2026/11/2577d13ad503a54b2562a29491d933e4_1795869595.png?imageMogr2/auto-orient/strip/interlace/1/quality/85/format/jpg/thumbnail/1440x2950/gravity/center/crop/!1440x2950&ext=.png'},
  {id:'Dagou-Tap',title:'大狗大狗叫叫叫',author:'马克杯MarkCup',heat:'948.3 万次玩过',award:'Toy 互动创新奖',
   note:'获奖名为「大狗叫模拟器」。关联演示视频有 346 万次观看。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/Dagou-Tap/poster_2719.jpg'},
  {id:'potatoepic',title:'土豆史诗',author:'土豆味小哲',heat:'619.3 万次玩过',
   note:'作者发布了开发与试玩视频。可用版本更新带动系列视频观看。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/potatoepic/poster_79765.jpg@552w_414h_1c.webp'},
  {id:'firewater',title:'森林冰火人 · 小工具版',author:'席洋',heat:'50 万人使用',
   note:'可制作双人协作解说视频。衍生商业合作需要另行确认原作授权。',},
  {id:'GameHub',title:'火山游戏合集',author:'火山哥哥',heat:'274.8 万次游玩',award:'优秀奖',
   note:'获奖名为「火山 Game hub」。合集让旧作品重新被发现，也能承接新视频。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/GameHub/poster_1534.png'},
  {id:'6AF4DstEm8VTOebm',title:'总是 XX · 笔画变形图案',author:'Stand404',heat:'371.6 万次玩过',
   note:'关联演示视频有 208.7 万次观看。可用观众投稿做挑战视频。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/6AF4DstEm8VTOebm/poster_11869.jpg'},
  {id:'english',title:'英语掌机',author:'席洋',heat:'前两天约 5 万次使用',
   note:'可按考试或出行场景制作付费练习版，使用自有或已授权的词库。',},
  {id:'SoulKnight3D',title:'元气骑士 3D 版',author:'扎克鸡',heat:'17.3 万次玩过',award:'二等奖',
   note:'改编项目获公开赛二等奖。未核实奖金数额或其他商业授权。',
   image:'https://i0.hdslb.com/bfs/new_dyn/f6934a95c1840b253d2d17561b13bada1211412540.png@1192w.avif'},
  {id:'8DkzedG4BWFyzXfX',title:'公路之王',author:'二二QvQ',heat:'247.3 万次游玩',
   note:'平台案例记录了作者涨粉。可把驾驶挑战做成品牌合作视频。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/8DkzedG4BWFyzXfX/poster_15906.jpg'},
  {id:'GPTI',title:'游戏玩家人格测试',author:'扎克鸡',heat:'11.7 万次玩过',award:'优秀奖',
   note:'测试与作者的结果解读视频配套发布，已获公开赛优秀奖。',
   image:'https://i0.hdslb.com/bfs/new_dyn/b3f6c3429bd5f42843eb08c05afdbdaf1211412540.png@1192w.webp'},
  {id:'BigDogBark',title:'大狗叫园区',author:'火山哥哥',heat:'225 万次玩过',
   note:'关联制作视频有 101.7 万次观看。可通过开发过程和玩法演示争取视频收益。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/BigDogBark/poster_7303.jpg'},
  {id:'toytoy',title:'ToyToy 平台',author:'MARK__33',heat:'197.5 万次玩过',
   note:'作者通过更新视频展示推荐和探索功能。可持续制作作品评测栏目。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/toytoy/poster_68875.jpg@368w_276h_1c.webp'},
  {id:'lineage-forest',title:'古人经纬 · 家族森林',author:'月小水长',heat:'3.8 万次游玩',award:'优秀奖',
   note:'项目获优秀奖。官方同时记录了姓氏迁徙相关视频的 115 万次播放。',
   image:'https://i0.hdslb.com/bfs/new_dyn/b7c99e307609c8e26cc10ee4716fcec61211412540.png@1192w.webp'},
  {id:'TravelMilkyFrog',title:'旅行奶蛙',author:'扎克鸡',heat:'186.8 万次玩过',
   note:'关联讲解视频有 88.1 万次观看。可用旅途事件征集制作后续视频。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/TravelMilkyFrog/poster_13273.jpg'},
  {id:'anytime-cs',title:'随时随地 CS',author:'蒙哥汗马利',heat:'133.6 万次玩过',
   note:'作者明确写了免费更新。可通过对局解说和地图教学争取视频收益。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/anytime-cs/poster_66978.jpg@368w_276h_1c.webp'},
  {id:'CuTi',title:'傲娇 or 闷骚？来测测你的萌属性吧！',author:'戈蕾道奇',heat:'122.2 万次玩过',
   note:'关联测试视频有 12 万次观看。可用不同结果做观众互动视频。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/CuTi/poster_62443.jpg@368w_276h_1c.webp'},
  {id:'exponential-fist',title:'指数世界',author:'桃天帝不差',heat:'119.5 万次玩过',
   note:'作者把数值翻倍的玩法拆成多期演示。可用系列视频争取创作收益。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/exponential-fist/poster_54739.png@368w_276h_1c.webp'},
  {id:'YmMvNRJDNp6gRKsk',title:'基米斗模拟器 2.0',author:'洪山桥小老板',heat:'110.2 万次玩过',award:'Toy 互动创新奖',
   note:'以「基米斗模拟器」获奖，原作链接和作者均以官方公示为准。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/YmMvNRJDNp6gRKsk/poster_8417.jpg@240w_180h_1c.webp'},
  {id:'21RZfbMGH7S89wQ6',title:'麦块洲行动',author:'小小见打瓦认码打洲花',heat:'104.7 万次玩过',
   note:'关联玩法视频有 57.7 万次观看。可用玩法拆解和观众挑战带动视频收益。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/21RZfbMGH7S89wQ6/poster_79289.jpg@368w_276h_1c.webp'},
  {id:'shinjuku-showdown',title:'咒术回战 · 新宿决战',author:'桃天帝不差',heat:'104 万次玩过',
   note:'作品页关联了角色更新视频。可围绕对战技巧做视频，商业使用需确认授权。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/shinjuku-showdown/poster_21168.png@240w_180h_1c.webp'},
  {id:'MeetVerity',title:'Meet Verity！遇见 Verity！',author:'迷人の成长_C',heat:'188.2 万次游玩',
   note:'可把互动叙事的制作过程做成动画教程，在授权范围内承接制作委托。',
   image:'https://i0.hdslb.com/bfs/static/toy/app/MeetVerity/poster_3481.jpg'},
];

export const popular=entries.map(w=>{
  const red=redSources[w.id];
  const login=showcaseIds.has(w.id);
  const links=red?[...red.links]:[['Toy 原作'+(login?' · 需登录':''),'https://www.bilibili.com/toy/'+w.id+'/index.html']];
  if(login)links.push(['官方数据',toyShowcase]);
  if(w.award)links.push(['获奖公示',awardPage]);
  if(w.id==='project-neko')links.push(['奖金报道',press]);
  return {...w,links,date:red?.date||checkedOn,platform:red?'小红书小工具':'B 站 Toy',
    proof:w.id==='project-neko'?'奖金已披露':w.award?'获奖记录':'变现思路',
    imageSource:red?red.links[0][1]:w.image?.includes('new_dyn')?awardPage:w.image?.includes('@')?'https://www.bilibili.com/toy/toytoy/index.html':toyShowcase};
});
