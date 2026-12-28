const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const canvas=$('#board'),ctx=canvas.getContext('2d');
const GM_KEY='star-gomoku-course-v2',XQ_KEY='star-xiangqi-course-v1',GO_KEY='star-go-course-v1',CUBE_KEY='star-cube-course-v1';

const GM_CURRICULUM=[
 {emoji:'🔎',rank:'棋形侦探',title:'看见关键点',hero:'先发现危险，再抓住机会',desc:'复习连五、堵四和一步获胜。',lesson:'关键点',lessonText:'每次落子前，沿着横、竖、两条斜线各看一遍。四个方向都看完，才不会漏掉好棋。',rule:'先找“马上能赢”的位置；没有时，再找“对手马上会赢”的位置。',puzzleTitle:'胜负关键点',battle:'挑战小鸡棋手',level:'easy'},
 {emoji:'⚡',rank:'进攻先锋',title:'连续进攻',hero:'让对手一直忙着防守',desc:'认识活三和冲四，开始思考下一步。',lesson:'活三与冲四',lessonText:'活三的两头都能继续，冲四会逼对手马上防守。高手会用一次进攻，为下一次进攻铺路。',rule:'下完以后问自己：对手挡住一边，我还能从哪里继续？',puzzleTitle:'两步连续进攻',battle:'挑战狐狸棋手',level:'medium'},
 {emoji:'🌟',rank:'威胁魔法师',title:'双重威胁',hero:'一颗棋子，同时进攻两个方向',desc:'学习双三、四三和交叉进攻。',lesson:'一子两用',lessonText:'最厉害的棋子会同时连接两个方向。对手只能挡一次，你就能从另一个方向继续。',rule:'寻找两条棋线的交叉点，让同一颗棋子同时参加两次进攻。',puzzleTitle:'双线夹击',battle:'挑战狮子棋手',level:'hard'},
 {emoji:'🛡️',rank:'防守队长',title:'防守反击',hero:'守住危险，还要抢回主动权',desc:'识别唯一防守点，学会带着进攻去防守。',lesson:'带刺的防守',lessonText:'只是堵住对手还不够。好的防守棋落下后，也会连接自己的棋子，让下一回合有机会反击。',rule:'先排除不能防住的点，再比较：哪一个防守点还能帮助自己的棋？',puzzleTitle:'唯一防守与反击',battle:'挑战大师狮子',level:'hard'},
 {emoji:'👑',rank:'小小棋星',title:'棋局规划',hero:'提前想两步，像小棋手一样计划',desc:'综合运用进攻、防守和双重威胁。',lesson:'候选点思考法',lessonText:'先找三个候选点：能赢、要防、能制造双重威胁。再想对手最强的回答，最后才落子。',rule:'每步棋都用“三问”：我能赢吗？他要赢吗？哪里能一子两用？',puzzleTitle:'高手综合题',battle:'挑战星星大师',level:'hard'}
];
const XQ_CURRICULUM=[
 {emoji:'🗺️',rank:'棋盘探险家',title:'棋盘与车',hero:'认识楚河汉界，开动第一辆车',desc:'知道红方先走，学会“车走直线”。',lesson:'棋盘和车',lessonText:'象棋盘有九条竖线、十条横线，中间是楚河汉界。红方先走。车像小火车，只能沿直线前进。',rule:'车走直线，能走多远都可以，但不能跳过别的棋子。',pieces:['車'],puzzleTitle:'开动车轮',battle:'第一次完整对局',level:'easy'},
 {emoji:'🐴',rank:'灵活小骑士',title:'马和炮',hero:'学会拐弯的马，会跳打的炮',desc:'认识马腿和炮架，掌握两种特别走法。',lesson:'马走日，炮翻山',lessonText:'马走一个“日”字，但马腿被挡就不能跳。炮平时像车一样走，吃子时必须隔着一个棋子当炮架。',rule:'马走日、怕蹩腿；炮吃子时，中间必须刚好隔一个棋子。',pieces:['馬','炮'],puzzleTitle:'马炮训练营',battle:'挑战小鸡将军',level:'easy'},
 {emoji:'🏯',rank:'王宫守护者',title:'象、仕与帅',hero:'守住九宫，保护自己的帅',desc:'学习守护棋子的活动范围。',lesson:'王宫守护队',lessonText:'帅和仕不能走出九宫。象走“田”字、不能过河；田字中心被堵住时，象也走不了。',rule:'帅走一格直线，仕走一格斜线，象走田字且不能过河。',pieces:['相','仕','帥'],puzzleTitle:'守住大本营',battle:'挑战狐狸将军',level:'medium'},
 {emoji:'🌊',rank:'过河小勇士',title:'兵的成长',hero:'小兵过河以后，会学会左右走',desc:'认识最小却很勇敢的棋子。',lesson:'兵只向前',lessonText:'兵没过河时只能向前一步；过河以后，还能向左或向右一步。兵永远不能后退。',rule:'没过河：只向前。过河后：向前或左右。任何时候都不能后退。',pieces:['兵'],puzzleTitle:'小兵向前冲',battle:'挑战过河守卫',level:'medium'},
 {emoji:'⚔️',rank:'将军侦察兵',title:'将军与应将',hero:'发现危险，也学会给对手出难题',desc:'认识“将军”，学习躲、挡、吃三种应对。',lesson:'将军警报',lessonText:'当对方下一步能吃到你的帅，就是“将军”。被将军时必须立刻处理：把帅移开、用棋子挡住，或吃掉进攻的棋。',rule:'听到“将军”，先找三种办法：躲开、挡住、吃掉进攻者。',pieces:['將','帥'],puzzleTitle:'解除将军警报',battle:'挑战狮子将军',level:'hard'},
 {emoji:'👑',rank:'小小象棋手',title:'一步制胜',hero:'看准将帅，完成第一次战术胜利',desc:'综合棋子走法，寻找一击制胜。',lesson:'吃掉将帅',lessonText:'象棋的目标是把对方将帅逼到无处可逃。入门练习先从“找到一步就能吃到将帅的位置”开始。',rule:'落子前先问：我能将军吗？对方能怎么躲？我还有下一步吗？',pieces:['車','炮','帥'],puzzleTitle:'一步制胜挑战',battle:'挑战星星大将军',level:'hard'}
];
const GO_CURRICULUM=[
 {emoji:'💨',rank:'气息观察员',title:'气与提子',hero:'找到棋子的气，完成第一次提子',desc:'认识交叉点、气和没有气的棋子。',lesson:'棋子的气',lessonText:'围棋下在交叉点上。棋子紧挨着的上下左右空点叫作“气”。一块棋最后一口气被堵住，就会被提走。',rule:'数气只看上下左右，不看斜线；堵住最后一口气，就能提子。',puzzleTitle:'找到最后一口气',battle:'第一次 9 路小对局',level:'easy'},
 {emoji:'🔔',rank:'打吃小哨兵',title:'发现打吃',hero:'让对方只剩一口气',desc:'学会提前发现下一步可以提子的机会。',lesson:'什么是打吃',lessonText:'当一颗棋或一块棋只剩一口气时，就叫“被打吃”。看见打吃，就要想：下一步能不能提子？',rule:'先数对方的气。落子后只剩一口气，就是一次打吃。',puzzleTitle:'打吃警报',battle:'挑战小鸡棋手',level:'easy'},
 {emoji:'🏃',rank:'逃生小队长',title:'逃子与接回',hero:'被打吃时，给自己的棋增加气',desc:'学习逃跑、连接和反提。',lesson:'被打吃怎么办',lessonText:'自己的棋被打吃时，可以向外逃，让它得到更多气；也可以和附近的伙伴连在一起，共享更多气。',rule:'先找最后一口气，再看往外走能增加几口新气。',puzzleTitle:'救出危险棋子',battle:'挑战狐狸棋手',level:'medium'},
 {emoji:'🤝',rank:'连接工程师',title:'连接与切断',hero:'让伙伴手拉手，把对方分开',desc:'认识棋块，学习连接自己的棋。',lesson:'连成一块棋',lessonText:'上下左右相邻的同色棋会连成一块，共同拥有气。连接自己会更强；从中间落子，也能切断对方的联系。',rule:'自己的棋要连牢；对方想连接时，找到中间的关键点。',puzzleTitle:'连接关键点',battle:'挑战连接高手',level:'medium'},
 {emoji:'👀',rank:'地盘设计师',title:'眼与地盘',hero:'围出安全的家，认识真正的眼',desc:'开始理解围棋为什么要围地。',lesson:'眼是棋的家',lessonText:'被同色棋包围的空点像一只“眼”。有两只真正的眼，一块棋通常就不会被吃。围住的空地也会成为地盘。',rule:'别只顾吃子：让自己的棋有空间、有眼，也是在赢棋。',puzzleTitle:'围出安全小家',battle:'挑战地盘守卫',level:'hard'},
 {emoji:'🏝️',rank:'九路小棋手',title:'小棋盘实战',hero:'综合气、连接和地盘，完成 9 路对局',desc:'学会停一手和数子，体验完整围棋。',lesson:'围棋三问',lessonText:'每次落子前问三件事：我的棋安全吗？能攻击对方吗？这一步能帮助我围出地盘吗？双方都不想再下时，可以停一手并数子。',rule:'先照顾危险的棋，再寻找提子，最后比较哪里最能围地。',puzzleTitle:'综合手筋挑战',battle:'挑战星星岛主',level:'hard'}
];
const CUBE_CURRICULUM=[
 {emoji:'🎨',rank:'颜色观察员',title:'认识六个面',hero:'先认识颜色，再转动第一下',desc:'认识中心块、棱块、角块和六个固定中心。',lesson:'魔方的三种小队员',lessonText:'中心块决定这一面的颜色，棱块有两种颜色，角块有三种颜色。无论怎么转，六个中心的相对位置不会改变。',rule:'先找中心，再找同色伙伴。白对黄、红对橙、蓝对绿。',puzzleTitle:'让颜色回家',battle:'三步记忆还原',level:'easy'},
 {emoji:'🔤',rank:'转动翻译官',title:'看懂转动符号',hero:'R、U、F，变成手上的动作',desc:'学习顺时针、逆时针和公式阅读方向。',lesson:'魔方字母密码',lessonText:'R 是右面，U 是上面，F 是前面。单独字母表示顺时针转，带撇号的小尾巴表示逆时针转。',rule:'面对要转的那一面判断方向；R\' 就是右面逆时针。',puzzleTitle:'符号动作配对',battle:'四步公式挑战',level:'easy'},
 {emoji:'✚',rank:'白色小队长',title:'搭好白色十字',hero:'先让四条白色棱块对准中心',desc:'认识白十字不只看白色，还要对齐侧面中心。',lesson:'白十字的两个条件',lessonText:'白色十字要有四片白色棱块，而且棱块侧面的颜色也要和侧面中心一致。先观察，再把目标棱块转到正确轨道。',rule:'白色朝上只是第一步；侧面颜色对准中心才算真正完成。',puzzleTitle:'白十字训练',battle:'五步十字挑战',level:'medium'},
 {emoji:'🏠',rank:'第一层建筑师',title:'送回白色角块',hero:'用“小鱼动作”盖好第一层',desc:'学习右手公式 R U R\' U\'。',lesson:'右手小鱼动作',lessonText:'把目标角块放在右前方，重复 R U R\' U\'，观察它怎样一点点回到白色这一层。',rule:'公式不是一口气背完：右手上、上层转、右手下、上层回。',puzzleTitle:'白角回家',battle:'六步第一层挑战',level:'medium'},
 {emoji:'🛗',rank:'二层搬运师',title:'完成中间一层',hero:'把没有黄色的棱块送到左边或右边',desc:'学习二层左右插入公式的节奏。',lesson:'寻找没有黄色的棱块',lessonText:'顶层找到不含黄色的棱块，先让正面颜色对准中心，再判断它应该去左边还是右边。',rule:'先对中心，再看另一种颜色要去哪里；方向判断对了再开始公式。',puzzleTitle:'二层电梯',battle:'八步二层挑战',level:'medium'},
 {emoji:'☀️',rank:'黄色魔法师',title:'做好黄色顶层',hero:'从小点到十字，再让黄色角块归位',desc:'学习 F R U R\' U\' F\' 和顶层观察。',lesson:'黄色十字公式',lessonText:'顶层可能是小点、小拐角或一字。摆好方向后使用 F R U R\' U\' F\'，黄色十字会逐步出现。',rule:'先观察顶层形状和朝向，再做公式；不要只顾转得快。',puzzleTitle:'点、线、十字',battle:'十步顶层挑战',level:'hard'},
 {emoji:'🏆',rank:'魔方大神',title:'完整复原与提速',hero:'会复原，更要会观察下一步',desc:'把分层法串起来，练习少停顿和稳定节奏。',lesson:'观察—计划—执行',lessonText:'高手不是盲目转得快，而是转动这一组时已经在寻找下一块。先稳定完成，再记录时间，最后减少停顿。',rule:'慢而不断，比快一下、停很久更好；每次只挑战自己的最好成绩。',puzzleTitle:'完整公式接力',battle:'魔方大神计时赛',level:'hard'}
];

const GM_BASES=[
 [{black:[[2,5],[3,5],[4,5],[5,5]],white:[[3,4],[5,6],[7,7]],steps:[[6,5]],coach:'先找能马上连成五的位置。'},{black:[[3,3],[4,4],[5,5],[6,6]],white:[[3,6],[6,3],[7,4]],steps:[[7,7]],coach:'斜线也要从头数到尾。'}],
 [{black:[[3,5],[4,5],[5,5]],white:[[4,3],[6,3],[7,7]],steps:[[6,5],[7,5]],replies:[[2,5]],coach:'先接成两头都空的四颗。对手挡住一头后，再完成连五。'},{black:[[5,3],[5,4],[5,5]],white:[[3,4],[7,6],[3,7]],steps:[[5,6],[5,7]],replies:[[5,2]],coach:'别急着只看这一手，要提前看见对手挡完以后的位置。'}],
 [{black:[[3,5],[4,5],[5,3],[5,4]],white:[[3,3],[7,7],[6,8]],steps:[[5,5],[5,6]],replies:[[2,5]],coach:'找到横线和竖线的交叉点，一颗棋子同时帮助两条线。'},{black:[[3,3],[4,4],[3,7],[4,6]],white:[[7,3],[7,6],[2,5]],steps:[[5,5],[6,6]],replies:[[2,8]],coach:'两条斜线在哪里相遇？先制造双重威胁。'}],
 [{black:[[2,5],[4,4],[5,4],[6,4]],white:[[3,5],[4,5],[5,5],[6,5]],steps:[[7,5],[7,4]],replies:[[3,6]],coach:'白棋只差一步。先找到唯一防守点，再顺势从旁边反击。'},{black:[[5,1],[4,6],[6,6]],white:[[5,2],[5,3],[5,4],[5,5],[3,7]],steps:[[5,6],[7,6]],replies:[[3,6]],coach:'先封住竖线危险，再观察自己的横线。'}],
 [{black:[[2,5],[3,5],[5,4],[5,3],[6,6]],white:[[4,5],[5,5],[3,3],[7,7]],steps:[[4,4],[6,2]],replies:[[6,5]],coach:'两颗黑棋之间空了一格。先补上它，让斜线两头都能进攻。',afterReply:'白棋忙着连三，漏防了！看看黑棋的斜线，怎样让两头都能赢？'},{black:[[3,4],[4,4],[5,3],[5,4],[6,6]],white:[[3,5],[4,5],[6,4],[7,3]],steps:[[5,5],[7,7]],replies:[[5,2]],coach:'先想对手最强的回答，再选择不会失去主动的一步。'}]
];
const gmTransforms=[([x,y])=>[x,y],([x,y])=>[10-y,x],([x,y])=>[10-x,y]];
function gmPuzzle(stage,index){const b=GM_BASES[stage][index%2],tf=gmTransforms[Math.floor(index/2)%3],map=(a=[])=>a.map(tf);return{...b,black:map(b.black),white:map(b.white),steps:map(b.steps),replies:map(b.replies)}}

const P=(t,c,y,x)=>({t,c,y,x});
const XQ_PUZZLES=[
 [
  {pieces:[P('r','r',9,0),P('p','b',4,0),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[9,0],to:[4,0],coach:'选中红车，沿直线吃掉黑卒。'},
  {pieces:[P('r','r',9,8),P('p','b',5,8),P('k','r',9,4),P('k','b',0,3)],from:[9,8],to:[5,8],coach:'车可以走很远，只要中间没有棋子。'},
  {pieces:[P('r','r',7,2),P('p','b',7,6),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[7,2],to:[7,6],coach:'同一横线上没有阻挡，车可以横着吃子。'},
  {pieces:[P('r','r',8,1),P('p','r',5,1),P('k','r',9,4),P('k','b',0,3)],from:[8,1],to:[6,1],coach:'红兵挡住了路，车要停在它前面。'}
 ],
 [
  {pieces:[P('n','r',9,1),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[9,1],to:[7,2],coach:'马走一个“日”字：两格再拐一格。'},
  {pieces:[P('n','r',7,4),P('p','b',5,5),P('k','r',9,4),P('k','b',0,3)],from:[7,4],to:[5,5],coach:'这次让马跳过去吃掉黑卒。'},
  {pieces:[P('c','r',7,1),P('p','r',5,1),P('p','b',3,1),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[7,1],to:[3,1],coach:'红兵是炮架。隔着刚好一颗棋，炮就能吃子。'},
  {pieces:[P('c','r',7,7),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[7,7],to:[4,7],coach:'炮不吃子时和车一样，沿直线走。'}
 ],
 [
  {pieces:[P('b','r',9,2),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[9,2],to:[7,4],coach:'相走一个“田”字，中心没有被堵住。'},
  {pieces:[P('b','r',9,6),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[9,6],to:[7,4],coach:'相不能过河，这一步仍在自己的半边。'},
  {pieces:[P('a','r',9,3),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[9,3],to:[8,4],coach:'仕在九宫里斜着走一格。'},
  {pieces:[P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[9,4],to:[9,5],coach:'帅只能在九宫里沿直线走一格。'}
 ],
 [
  {pieces:[P('p','r',6,0),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[6,0],to:[5,0],coach:'还没过河的兵，只能向前一步。'},
  {pieces:[P('p','r',4,2),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[4,2],to:[4,3],coach:'这个兵已经过河，可以向旁边走一步。'},
  {pieces:[P('p','r',3,6),P('p','b',2,6),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[3,6],to:[2,6],coach:'兵勇敢向前，吃掉挡路的黑卒。'},
  {pieces:[P('p','r',4,8),P('p','b',4,7),P('k','r',9,4),P('k','b',0,4),P('p','r',5,4)],from:[4,8],to:[4,7],coach:'过河兵能横着走，也能横着吃子。'}
 ],
 [
  {pieces:[P('r','r',5,0),P('k','r',9,4),P('k','b',0,4),P('p','r',6,4)],from:[5,0],to:[5,4],coach:'把车移到将的正下方，喊一声“将军”！'},
  {pieces:[P('c','r',5,4),P('p','r',3,4),P('k','r',9,4),P('k','b',0,4)],from:[5,4],to:[4,4],coach:'炮和将之间有一个炮架，这一步形成将军。'},
  {pieces:[P('a','r',9,3),P('k','r',9,4),P('r','b',5,4),P('k','b',0,3)],from:[9,3],to:[8,4],coach:'黑车正在将军。让仕走到中间，把攻击路线挡住。'},
  {pieces:[P('r','r',8,0),P('r','b',9,0),P('k','r',9,4),P('k','b',0,3)],from:[8,0],to:[9,0],coach:'吃掉正在横线将军的黑车，警报解除。'}
 ],
 [
  {pieces:[P('r','r',1,0),P('k','b',0,0),P('k','r',9,4),P('p','r',5,4)],from:[1,0],to:[0,0],coach:'黑将就在车的前面，一步拿下！'},
  {pieces:[P('r','r',0,8),P('k','b',0,4),P('k','r',9,4),P('p','r',5,4)],from:[0,8],to:[0,4],coach:'横线畅通，用车吃掉黑将。'},
  {pieces:[P('c','r',4,4),P('p','r',2,4),P('k','b',0,4),P('k','r',9,4)],from:[4,4],to:[0,4],coach:'红兵是炮架，炮可以翻过它吃掉黑将。'},
  {pieces:[P('r','r',3,4),P('k','b',0,4),P('k','r',9,3)],from:[3,4],to:[0,4],coach:'最后一题：车沿直线完成胜利。'}
 ]
];
const GO_PUZZLES=[
 [
  {black:[[3,4],[4,3],[5,4]],white:[[4,4]],to:[4,5],coach:'白棋只剩下面这一口气。堵住它，就能完成第一次提子。'},
  {black:[[1,0]],white:[[0,0]],to:[0,1],coach:'角上的棋只有两口气。黑棋已经堵住一口，再找到最后一口。'},
  {black:[[3,0],[5,0]],white:[[4,0]],to:[4,1],coach:'边上的白棋只剩棋盘里面这一口气。'},
  {black:[[3,3],[4,3],[2,4],[3,5],[4,5]],white:[[3,4],[4,4]],to:[5,4],coach:'两颗相连的白棋共用气。堵住右边最后一口，一起提走。'}
 ],
 [
  {black:[[3,4],[4,3]],white:[[4,4]],to:[5,4],coach:'落在右边后，白棋只剩下面一口气，这就是“打吃”。'},
  {black:[[3,3],[4,3],[2,4],[4,5]],white:[[3,4],[4,4]],to:[5,4],coach:'观察整块白棋的气，把它压缩到只剩一口。'},
  {black:[[3,0],[4,1]],white:[[4,0]],to:[5,0],coach:'边上的棋气更少。找到能直接完成提子的点。'},
  {black:[[1,0]],white:[[0,0]],to:[0,1],coach:'角上的棋最容易被包围，堵住最后一口气。'}
 ],
 [
  {black:[[4,4]],white:[[3,4],[4,3],[5,4]],to:[4,5],coach:'黑棋只剩一口气。向外逃，马上会得到新的气。'},
  {black:[[3,4],[4,4]],white:[[2,4],[3,3],[4,3],[5,4],[4,5]],to:[3,5],coach:'整块黑棋在危险中，从下面的出口逃出去。'},
  {black:[[4,0]],white:[[3,0],[4,1]],to:[5,0],coach:'边上的黑棋被打吃，沿着边向外逃。'},
  {black:[[3,3],[5,3]],white:[[3,2],[5,2],[3,4],[5,4]],to:[4,3],coach:'把两边的黑棋接在一起，它们就能共享气。'}
 ],
 [
  {black:[[3,4],[5,4]],white:[[4,3]],to:[4,4],coach:'落在两颗黑棋中间，让它们手拉手连成一块。'},
  {black:[[4,3],[4,5]],white:[[3,4]],to:[4,4],coach:'这一点能同时连接上下两颗黑棋。'},
  {black:[[3,3],[5,3]],white:[[4,2],[4,4]],to:[4,3],coach:'抢到中间的关键点，切断白棋的联系。'},
  {black:[[3,3],[4,4]],white:[[2,4],[5,3]],to:[3,4],coach:'斜着并不算连接。补在这里，才能真正连成一块。'}
 ],
 [
  {black:[[3,4],[4,3],[5,4]],white:[[2,2]],to:[4,5],coach:'补上下面的缺口，中央就会出现一个被黑棋围住的眼。'},
  {black:[[1,0],[0,1]],white:[[3,3]],to:[1,1],coach:'守住角部，让两颗黑棋互相帮助，保护角里的空间。'},
  {black:[[2,3],[3,2],[4,3]],white:[[6,6]],to:[3,4],coach:'补齐最后一面，围出自己的小小地盘。'},
  {black:[[5,3],[4,4],[6,4]],white:[[2,2]],to:[5,5],coach:'别急着追白棋，先把自己的家围完整。'}
 ],
 [
  {black:[[2,4],[3,3],[4,4]],white:[[3,4]],to:[3,5],coach:'先检查能不能提子。白棋只剩下面这一口气。'},
  {black:[[2,2],[3,1],[4,2],[2,3],[4,3]],white:[[3,2],[3,3]],to:[3,4],coach:'找到两颗白棋共同的最后一口气。'},
  {black:[[4,2],[3,3],[5,3]],white:[[4,3],[4,4]],to:[3,4],coach:'从侧面压缩白棋的气，为下一步提子做准备。'},
  {black:[[2,4],[3,3],[4,4],[5,3]],white:[[3,4],[4,3]],to:[3,5],coach:'综合题：先数白棋的气，再堵住最紧迫的最后一口。'}
 ]
];
const CUBE_PUZZLES=[
 [
  {solution:["R'"],coach:'找到 R\'：让右面逆时针回到原位。'},
  {solution:["U'"],coach:'找到 U\'：让上面逆时针回到原位。'},
  {solution:["F'"],coach:'找到 F\'：让前面逆时针回到原位。'},
  {solution:["L'"],coach:'找到 L\'：让左面逆时针回到原位。'}
 ],
 [
  {solution:["U'","R'"],coach:'公式要倒着还原：先撤销最后一次 U，再撤销 R。'},
  {solution:["F'","U'"],coach:'看清撇号。先还原前面，再还原上面。'},
  {solution:["R","U'"],coach:'R\' 的反动作是 R；然后再做 U\'。'},
  {solution:["L'","F"],coach:'每次只看一个字母，做完再看下一个。'}
 ],
 [
  {solution:["U'","R'","F'"],coach:'从最后一次转动开始倒着走，让白色棱块逐个对齐。'},
  {solution:["F","U'","L'"],coach:'先看中心颜色，再按顺序把棱块送回去。'},
  {solution:["R'","U","F'","U'"],coach:'白色朝上还不够，侧面的颜色也要对准中心。'},
  {solution:["L","U'","F","R'"],coach:'稳稳做四步，观察每条白色棱块的位置。'}
 ],
 [
  {solution:["R","U","R'","U'"],coach:'右手小鱼：右上、顶转、右下、顶回。'},
  {solution:["R","U","R'","U'","R","U"],coach:'保持同一个正面，连续做动作时不要转动整个魔方。'},
  {solution:["L'","U'","L","U"],coach:'这是左手镜像动作，慢慢看清方向。'},
  {solution:["R","U2","R'","U'","R","U","R'"],coach:'U2 表示上面转两格，等于连续做两次 U。'}
 ],
 [
  {solution:["U","R","U'","R'","U'","F'","U","F"],coach:'右边插入：先对中心，再跟着八步节奏。'},
  {solution:["U'","L'","U","L","U","F","U'","F'"],coach:'左边插入和右边像照镜子，注意每个撇号。'},
  {solution:["U","R","U'","R'","U'","F'","U","F"],coach:'先慢后快，八步都正确比抢速度更重要。'},
  {solution:["U'","L'","U","L","U","F","U'","F'"],coach:'读一个、做一个、检查一个，不要跳步。'}
 ],
 [
  {solution:["F","R","U","R'","U'","F'"],coach:'黄色十字公式：前、右、上、右回、上回、前回。'},
  {solution:["U","F","R","U","R'","U'","F'"],coach:'先用 U 调整顶层朝向，再做黄色十字公式。'},
  {solution:["F","R","U","R'","U'","F'","U"],coach:'完成公式后再转 U，观察黄色形状的变化。'},
  {solution:["R","U","R'","U","R","U2","R'"],coach:'小鱼公式会改变黄色角块朝向，U2 要转两次。'}
 ],
 [
  {solution:["R","U","R'","U'","F","R","U","R'","U'","F'"],coach:'把两个熟悉公式连起来，中间不停顿。'},
  {solution:["U","R","U'","R'","U'","F'","U","F","U2","R","U","R'"],coach:'先观察下一组，再完成手里的这一组。'},
  {solution:["F","R","U","R'","U'","F'","R","U","R'","U","R","U2","R'"],coach:'黄色十字接小鱼，保持稳定节奏。'},
  {solution:["R","U","R'","U'","R","U","R'","U'","F","R","U","R'","U'","F'"],coach:'大神挑战：十四步接力，少停顿比乱加速更重要。'}
 ]
];

function blankProgress(n){return Array.from({length:n},()=>({lesson:false,solved:0}))}
function loadGM(){try{const p=JSON.parse(localStorage.getItem(GM_KEY));if(p?.course?.length===5)return p}catch{}return{stars:0,streak:1,unlocked:0,currentStage:0,course:blankProgress(5)}}
function loadXQ(){try{const p=JSON.parse(localStorage.getItem(XQ_KEY));if(p?.course?.length===6)return p}catch{}return{stars:0,streak:1,unlocked:0,currentStage:0,course:blankProgress(6)}}
function loadGo(){try{const p=JSON.parse(localStorage.getItem(GO_KEY));if(p?.course?.length===6)return p}catch{}return{stars:0,streak:1,unlocked:0,currentStage:0,course:blankProgress(6)}}
function loadCube(){try{const p=JSON.parse(localStorage.getItem(CUBE_KEY));if(p?.course?.length===7)return p}catch{}return{stars:0,streak:1,unlocked:0,currentStage:0,course:blankProgress(7)}}
const state={game:null,mode:null,stage:0,board:[],turn:'r',over:false,sound:true,level:'easy',selected:null,legal:[],hint:null,mistakes:0,moves:0,puzzleIndex:0,puzzleStep:0,puzzle:null,nextAction:'course',goHistory:[],passes:0,cube:[],cubeSequence:[],cubeStartedAt:0,gm:loadGM(),xq:loadXQ(),go:loadGo(),cubeProgress:loadCube()};

function gameProgress(game=state.game){return game==='gomoku'?state.gm:game==='xiangqi'?state.xq:game==='go'?state.go:state.cubeProgress}
function curriculum(game=state.game){return game==='gomoku'?GM_CURRICULUM:game==='xiangqi'?XQ_CURRICULUM:game==='go'?GO_CURRICULUM:CUBE_CURRICULUM}
function puzzleTotal(){return state.game==='gomoku'?6:4}
function currentStage(){return curriculum()[state.stage]}
function stageProgress(i=state.stage){return gameProgress().course[i]}
function stagePercent(i=state.stage){const p=stageProgress(i),n=puzzleTotal();return Math.round((p.lesson?20:0)+Math.min(p.solved,n)/n*80)}
function isStageDone(i){const p=stageProgress(i);return p.lesson&&p.solved>=puzzleTotal()}
function storeProgress(key,value){
  try{localStorage.setItem(key,JSON.stringify(value))}
  catch{$('#storageWarning').classList.remove('hidden')}
}
function levelForGame(){
  const preferred=gameProgress().preferredLevel;
  return Object.hasOwn(LEVEL_NAMES,preferred)?preferred:currentStage().level;
}
function confirmRestart(active){
  return !active||window.confirm('重新开始会清空这一局。要重新开始吗？');
}
function save(){if(state.game){const p=gameProgress();p.currentStage=state.stage;const key=state.game==='gomoku'?GM_KEY:state.game==='xiangqi'?XQ_KEY:state.game==='go'?GO_KEY:CUBE_KEY;storeProgress(key,p)}updateHub();updateCourse()}
function speak(text){if(!state.sound||!('speechSynthesis'in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='zh-CN';u.rate=.9;u.pitch=1.08;speechSynthesis.speak(u)}
let pendingBoardAction=null;
function cancelBoardAction(){
  if(pendingBoardAction!==null)clearTimeout(pendingBoardAction);
  pendingBoardAction=null;
}
function scheduleBoardAction(action,delay){
  cancelBoardAction();
  const timer=setTimeout(()=>{
    if(pendingBoardAction!==timer)return;
    pendingBoardAction=null;
    action();
  },delay);
  pendingBoardAction=timer;
}
function showView(id){if(id!=='gameView')cancelBoardAction();$$('.view').forEach(v=>v.classList.toggle('active',v.id===id));$('#hallBtn').classList.toggle('hidden',id==='hubView');window.scrollTo({top:0,behavior:'instant'})}

function overall(game){const old=state.game;state.game=game;const all=curriculum(),sum=all.reduce((a,_,i)=>a+stagePercent(i),0);state.game=old;return Math.round(sum/all.length)}
function updateHub(){const gp=overall('gomoku'),xp=overall('xiangqi'),op=overall('go'),cp=overall('cube');$('#gomokuHubProgress').textContent=gp+'%';$('#gomokuHubBar').style.width=gp+'%';$('#xiangqiHubProgress').textContent=xp+'%';$('#xiangqiHubBar').style.width=xp+'%';$('#goHubProgress').textContent=op+'%';$('#goHubBar').style.width=op+'%';$('#cubeHubProgress').textContent=cp+'%';$('#cubeHubBar').style.width=cp+'%';$('#totalStars').textContent=(state.gm.stars||0)+(state.xq.stars||0)+(state.go.stars||0)+(state.cubeProgress.stars||0)}
function openGame(game){state.game=game;state.stage=Math.min(gameProgress().currentStage||0,curriculum().length-1);updateCourse();showView('courseView')}
function guardExit(root,active,selectors){
  document.addEventListener?.('click',e=>{
    if(root.classList.contains('active')&&active()&&e.target.closest('#brandHome,#hallBtn,'+selectors)
      &&!window.confirm('离开会结束这一局，学习进度会保留。确定离开吗？')){
      e.preventDefault();e.stopImmediatePropagation();
    }
  },true);
}
guardExit($('#gameView'),leavingMatch,'#backCourse');
function goHub(){state.game=null;window.speechSynthesis?.cancel();updateHub();showView('hubView')}
function updateCourse(){if(!state.game)return;const c=currentStage(),p=stageProgress(),total=puzzleTotal(),isGM=state.game==='gomoku',isXQ=state.game==='xiangqi',isGo=state.game==='go',isCube=state.game==='cube';$('#courseHero').classList.toggle('gomoku',isGM);$('#courseHero').classList.toggle('cube',isCube);$('#courseBadge').textContent=`第 ${state.stage+1} 阶段 · ${c.rank}`;$('#courseTitle').textContent=c.hero;$('#courseDesc').textContent=c.desc;$('#courseSymbol').textContent=isCube?'▦':isGM||isGo?'●':(c.pieces?.[0]||'帥');$('#gameLabel').textContent=isGM?'五子棋冒险':isXQ?'中国象棋学堂':isGo?'围棋启蒙岛':'魔方成长营';$('#stagePercent').textContent=stagePercent();$('#lessonCardTitle').textContent=c.lesson;$('#lessonCardDesc').textContent=c.rule;$('#puzzleCardTag').textContent=`互动闯关 · ${Math.min(p.solved,total)}/${total}`;$('#puzzleCardTitle').textContent=c.puzzleTitle;$('#puzzleCardDesc').textContent=isGM?'在变化棋形中找到关键手':isXQ?'在棋盘上亲手走出正确答案':isGo?'数清每一口气，找到关键落点':'看公式、动手转，让颜色一步步回家';$('#battleCardTitle').textContent=isCube?'魔方记忆挑战':'挑战电脑 · '+LEVEL_NAMES[levelForGame()];
$('#startJourney').textContent=!p.lesson?'学一招 · '+c.lesson:p.solved<total?'继续第 '+(p.solved+1)+' 题':state.stage<gameProgress().unlocked?'学习下一站':'复习这一站';
$('#battleCardTag').textContent=isCube?'记忆还原 · 随时可玩':'自由对战 · 随时可玩';$('#battleCardDesc').textContent=isCube?'选择步数难度，练习稳定复原和少停顿':'把学会的招式用进棋局';$('#battleCardAction').textContent=isCube?'去挑战':'去对战';$('#roadTitle').textContent=isGM?'五段棋力冒险':isXQ?'六站象棋启蒙':isGo?'六站围棋启蒙':'七站魔方成长路线';const cards=$$('.mission-card');cards[0].classList.toggle('complete',p.lesson);cards[1].classList.toggle('complete',p.solved>=total);const prog=gameProgress();$('#stagePath').innerHTML=curriculum().map((s,i)=>{const locked=i>prog.unlocked,done=isStageDone(i),active=i===state.stage;return`<button class="stage-node ${done?'done':''} ${active?'active':''}" data-stage="${i}" ${locked?'disabled':''}><span class="stage-emoji">${locked?'🔒':s.emoji}</span><b>${i+1}. ${s.title}</b><small>${s.rank}<br>${done?'已完成，可复习':locked?'完成上一站后开启':stagePercent(i)+'% 完成'}</small><span class="node-status">${done?'✓':active?'正在学':locked?'未解锁':'可学习'}</span></button>`}).join('');$$('.stage-node:not(:disabled)').forEach(b=>b.onclick=()=>{state.stage=+b.dataset.stage;save();$('.today-section').scrollIntoView({behavior:'smooth'})})}

const roundHistory=[];
function rememberRound(){
  roundHistory.push({board:state.board.map(row=>row.slice()),moves:state.moves,passes:state.passes,
    historyLength:state.goHistory.length,last:state.last});
  $('#undoBtn').disabled=false;
}
function undoRound(){
  if(state.mode!=='battle'||state.over||!roundHistory.length)return;
  cancelBoardAction();
  const old=roundHistory.pop();
  state.board=old.board;state.moves=old.moves;state.passes=old.passes;state.last=old.last;
  state.goHistory.length=old.historyLength;
  state.turn=state.game==='xiangqi'?'r':1;state.selected=null;state.legal=[];state.hint=null;
  $('#undoBtn').disabled=!roundHistory.length;
  $('#coachText').textContent='已回到你上一步之前。换个走法试试吧！';
  updateTurn();draw();
}
function clearBoard(){cancelBoardAction();roundHistory.length=0;state.last=null;
$('#undoBtn').disabled=true;$('#undoBtn').classList.toggle('hidden',state.mode!=='battle'||state.game==='cube');
$('#gameView').dataset.mode=state.mode;
$('#gameView').dataset.game=state.game;
$('#hintBtn').disabled=false;$('#resetBtn').disabled=false;
state.selected=null;state.legal=[];state.hint=null;state.mistakes=0;state.moves=0;state.passes=0;state.goHistory=[];state.cubeSequence=[];state.over=false;state.turn=state.game==='xiangqi'?'r':1;$('#celebration').classList.remove('show');$('#lessonPanel').classList.remove('show');$('#passBtn').classList.add('hidden');$('#goEndBtn').classList.add('hidden');$('#cubeControls').classList.add('hidden')}
function setupMode(mode,battleLevel){state.mode=mode;if(mode==='battle')state.level=battleLevel||levelForGame();clearBoard();$('.level-card').style.display=mode==='battle'?'block':'none';$('#levelKicker').textContent=state.game==='cube'?'训练难度':'电脑难度';$('#levelTitle').textContent=state.game==='cube'?'选择还原步数':'选择挑战伙伴';$('#boardWrap').classList.toggle('xiangqi-board',state.game==='xiangqi');$('#boardWrap').classList.toggle('cube-board',state.game==='cube');if(state.game==='gomoku')setupGM(mode);else if(state.game==='xiangqi')setupXQ(mode);else if(state.game==='go')setupGo(mode);else setupCube(mode);showView('gameView');draw();speak(mode==='lesson'?currentStage().lessonText+currentStage().rule:$('#coachText').textContent)}
function setupGM(mode){canvas.width=660;canvas.height=660;state.board=Array.from({length:11},()=>Array(11).fill(0));const c=currentStage();$('#coachAvatar').textContent='★';$('#tinyRule').innerHTML='<b>专业思考：</b>先看连五，再看冲四、活三和双重威胁。蓝圈标出对手刚下的棋。';if(mode==='lesson'){const d=gmPuzzle(state.stage,0);gmPut(d.black,1);gmPut(d.white,2);showLesson(c);$('#moveCount').textContent='知识卡';$('#puzzleProgress').textContent='理解方法比记住答案更重要'}else if(mode==='puzzle'){const p=stageProgress();state.puzzleIndex=p.solved<6?p.solved:Math.floor(Math.random()*6);state.puzzle=gmPuzzle(state.stage,state.puzzleIndex);state.puzzleStep=0;gmPut(state.puzzle.black,1);gmPut(state.puzzle.white,2);$('#modeKicker').textContent=`第 ${state.stage+1} 阶段 · 第 ${state.puzzleIndex+1} 题`;$('#modeTitle').textContent=c.puzzleTitle;$('#coachText').textContent=state.puzzle.coach;gmPuzzleProgress();updateTurn()}else{['会找一步胜负点','会比较进攻与防守','会连想三步'].forEach((t,i)=>$$('[data-level] small')[i].textContent=t);syncLevel();$('#modeKicker').textContent=`第 ${state.stage+1} 阶段 · 自由对战`;$('#modeTitle').textContent=`五子棋实战 · 挑战${LEVEL_NAMES[state.level]}棋手`;const notes={easy:'小鸡会看一步连五和防守，适合练习基本棋形。',medium:'狐狸会比较活三、冲四和防守价值。',hard:'狮子会连想几步，小心它同时进攻两个方向。'};$('#coachText').textContent=`当前对手：${LEVEL_NAMES[state.level]}。${notes[state.level]}`;$('#moveCount').textContent='已走 0 步';$('#puzzleProgress').textContent='先连成 5 颗就获胜';updateTurn()}}
function setupXQ(mode){canvas.width=594;canvas.height=660;const c=currentStage();$('#coachAvatar').textContent='帥';$('#tinyRule').innerHTML='<b>记住：</b>红方先走。选中棋子后，绿色圆点就是可以走的位置。';if(mode==='lesson'){state.board=xqFromPieces(XQ_PUZZLES[state.stage][0].pieces);showLesson(c);$('#moveCount').textContent='知识卡';$('#puzzleProgress').textContent='先学规则，再亲手走棋'}else if(mode==='puzzle'){const p=stageProgress();state.puzzleIndex=p.solved<4?p.solved:Math.floor(Math.random()*4);state.puzzle=XQ_PUZZLES[state.stage][state.puzzleIndex];state.board=xqFromPieces(state.puzzle.pieces);$('#modeKicker').textContent=`第 ${state.stage+1} 站 · 第 ${state.puzzleIndex+1} 题`;$('#modeTitle').textContent=c.puzzleTitle;$('#coachText').textContent=state.puzzle.coach;$('#moveCount').textContent=`第 ${state.puzzleIndex+1} / 4 题`;$('#puzzleProgress').textContent='先选中红棋，再选择落点';updateTurn()}else{state.board=xqInitial();['会漏看好棋，适合热身','会算你下一步的反击','会推演四层并保护重要棋子'].forEach((t,i)=>$$('[data-level] small')[i].textContent=t);syncLevel();$('#modeKicker').textContent=`第 ${state.stage+1} 站 · 完整对局`;$('#modeTitle').textContent=`象棋实战 · 挑战${LEVEL_NAMES[state.level]}将军`;const notes={easy:'小鸡多数时候随意走，也会漏掉好棋。',medium:'狐狸会先想你下一步怎样吃子或将军，再决定自己的走法。',hard:'狮子会连续推演双方四层走法，重视防守、兑子和将军。'};$('#coachText').textContent=`当前对手：${LEVEL_NAMES[state.level]}。${notes[state.level]}`;$('#moveCount').textContent='已走 0 步';$('#puzzleProgress').textContent='目标：保护帅，捉住对方的将';updateTurn()}}
function setupGo(mode){canvas.width=660;canvas.height=660;const c=currentStage();$('#coachAvatar').textContent='○';$('#tinyRule').innerHTML='<b>专业思考：</b>先看打吃和逃子，再比较连接、厚薄与地盘。狮子会模拟许多后续变化。';if(mode==='lesson'){state.puzzle=GO_PUZZLES[state.stage][0];state.board=goFromPuzzle(state.puzzle);showLesson(c);$('#pieceDemo').innerHTML='<span class="stone black"></span><span class="stone white"></span>';$('#moveCount').textContent='知识卡';$('#puzzleProgress').textContent='先学会数气，再到棋盘上试一试'}else if(mode==='puzzle'){const p=stageProgress();state.puzzleIndex=p.solved<4?p.solved:Math.floor(Math.random()*4);state.puzzle=GO_PUZZLES[state.stage][state.puzzleIndex];state.board=goFromPuzzle(state.puzzle);$('#modeKicker').textContent=`第 ${state.stage+1} 岛 · 第 ${state.puzzleIndex+1} 题`;$('#modeTitle').textContent=c.puzzleTitle;$('#coachText').textContent=state.puzzle.coach;$('#moveCount').textContent=`第 ${state.puzzleIndex+1} / 4 题`;$('#puzzleProgress').textContent='你执黑棋，找到关键交叉点';updateTurn()}else{state.board=goEmpty();state.goHistory=[goSerial(state.board)];['认识气与合法落点','会算打吃、逃子和连接','会试算多种围地方法'].forEach((t,i)=>$$('[data-level] small')[i].textContent=t);syncLevel();$('#passBtn').classList.remove('hidden');$('#goEndBtn').classList.remove('hidden');$('#modeKicker').textContent=`第 ${state.stage+1} 岛 · 9 路对战`;$('#modeTitle').textContent=`围棋实战 · 挑战${LEVEL_NAMES[state.level]}岛主`;const notes={easy:'小鸡重视合法落子和气，偶尔会漏看大场。',medium:'狐狸会比较打吃、逃子、连接和地盘。',hard:'狮子会试着往后下很多次，看看哪里能围出更多地盘。'};$('#coachText').textContent=`当前对手：${LEVEL_NAMES[state.level]}。${notes[state.level]}`;$('#moveCount').textContent='已走 0 手';$('#puzzleProgress').textContent='双方连续停一手后数子';updateTurn()}}
const CUBE_FACES=['U','R','F','D','L','B'];
const CUBE_NORMAL={U:[0,1,0],D:[0,-1,0],F:[0,0,1],B:[0,0,-1],R:[1,0,0],L:[-1,0,0]};
const CUBE_COLORS={U:'#f5f6f2',D:'#ffd43b',F:'#35ad68',B:'#4778dc',R:'#eb5147',L:'#f39235'};
function cubeSpec(face,r,c){if(face==='U')return{p:[c-1,1,r-1],n:[0,1,0]};if(face==='D')return{p:[c-1,-1,1-r],n:[0,-1,0]};if(face==='F')return{p:[c-1,1-r,1],n:[0,0,1]};if(face==='B')return{p:[1-c,1-r,-1],n:[0,0,-1]};if(face==='R')return{p:[1,1-r,1-c],n:[1,0,0]};return{p:[-1,1-r,c-1],n:[-1,0,0]}}
function cubeSolvedState(){const out=[];CUBE_FACES.forEach(face=>{for(let r=0;r<3;r++)for(let c=0;c<3;c++)out.push({...cubeSpec(face,r,c),color:face})});return out}
function cubeVectorTurn(v,a){const d=a[0]*v[0]+a[1]*v[1]+a[2]*v[2],cross=[a[1]*v[2]-a[2]*v[1],a[2]*v[0]-a[0]*v[2],a[0]*v[1]-a[1]*v[0]];return[a[0]*d-cross[0],a[1]*d-cross[1],a[2]*d-cross[2]]}
function cubeMove(token){const face=token[0],a=CUBE_NORMAL[face],times=token.includes('2')?2:token.includes("'")?3:1;for(let t=0;t<times;t++)state.cube.forEach(s=>{if(s.p[0]*a[0]+s.p[1]*a[1]+s.p[2]*a[2]===1){s.p=cubeVectorTurn(s.p,a);s.n=cubeVectorTurn(s.n,a)}})}
function cubeSticker(face,r,c){const q=cubeSpec(face,r,c);return state.cube.find(s=>s.p.every((v,i)=>v===q.p[i])&&s.n.every((v,i)=>v===q.n[i]))?.color||face}
function cubeExpand(seq){return seq.flatMap(t=>t.includes('2')?[t[0],t[0]]:[t])}
function cubeInverse(seq){return[...seq].reverse().map(t=>t.includes('2')?t:t.includes("'")?t[0]:t+"'")}
function cubeIsSolved(){return CUBE_FACES.every(face=>{const colors=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)colors.push(cubeSticker(face,r,c));return colors.every(x=>x===colors[4])})}
function cubeInstruction(token){
  const face={U:'上',D:'下',R:'右',L:'左',F:'前',B:'后'}[token[0]];
  return face+'面'+(token.endsWith("'")?'逆时针':'顺时针');
}
function highlightCube(){
  const next=state.cubeSequence[state.puzzleStep];
  for(const button of document.querySelectorAll('[data-cube-move]'))button.classList.toggle('suggested',button.dataset.cubeMove===next);
}
function cubeRenderControls(){const tokens=['U',"U'",'R',"R'",'F',"F'",'L',"L'",'D',"D'",'B',"B'"];$('#cubeControls').innerHTML=tokens.map(t=>`<button data-cube-move="${t}" aria-label="${t}，${cubeInstruction(t)}">${t}<small>${cubeInstruction(t).slice(0,1)}${t.endsWith("'")?' ↺':' ↻'}</small></button>`).join('')+'<span class="cube-help">没有撇号＝顺时针　有撇号＝逆时针（面对那一面看）</span>';$('#cubeControls').classList.remove('hidden');$$('[data-cube-move]').forEach(b=>b.onclick=()=>cubeChoose(b.dataset.cubeMove))}
function cubePrepare(sequence){state.cube=cubeSolvedState();state.cubeSequence=cubeExpand(sequence);cubeInverse(state.cubeSequence).forEach(cubeMove);state.puzzleStep=0;state.moves=0;state.cubeStartedAt=Date.now()}
function cubeBattleSequence(){const length=state.level==='easy'?3:state.level==='medium'?6:10,faces=state.level==='easy'?['U','R','F']:state.level==='medium'?['U','R','F','L']:CUBE_FACES,out=[];while(out.length<length){const face=faces[Math.floor(Math.random()*faces.length)];if(out.at(-1)?.[0]===face)continue;out.push(face+(Math.random()<.48?"'":''))}return out}
function setupCube(mode){canvas.width=660;canvas.height=465;const c=currentStage();$('#coachAvatar').textContent='▦';$('#tinyRule').innerHTML='<b>魔方三步：</b>先观察目标块，再读一个动作，最后检查颜色有没有更接近中心。';if(mode==='lesson'){state.cube=cubeSolvedState();showLesson(c);const demo=state.stage===0?['white','yellow','green','blue','red','orange'].map(x=>`<i class="cube-color-demo ${x}"></i>`).join(''):CUBE_PUZZLES[state.stage][0].solution.slice(0,6).map(x=>`<span class="cube-move-demo">${x}</span>`).join('');$('#pieceDemo').innerHTML=demo;$('#turnBanner').innerHTML='<b>先观察，再动手</b><small>今天只学一个新本领</small>';$('#moveCount').textContent='知识卡';$('#puzzleProgress').textContent='理解颜色和方向，比转得快更重要'}else if(mode==='puzzle'){const p=stageProgress();state.puzzleIndex=p.solved<4?p.solved:Math.floor(Math.random()*4);state.puzzle=CUBE_PUZZLES[state.stage][state.puzzleIndex];cubePrepare(state.puzzle.solution);cubeRenderControls();$('#modeKicker').textContent=`第 ${state.stage+1} 站 · 第 ${state.puzzleIndex+1} 题`;$('#modeTitle').textContent=c.puzzleTitle;$('#coachText').textContent=state.puzzle.coach;$('#turnBanner').innerHTML='<b>轮到你转魔方</b><small>从左到右完成动作</small>';$('#moveCount').textContent=`第 ${state.puzzleIndex+1} / 4 题`;cubeProgressText()}else{cubePrepare(cubeBattleSequence());cubeRenderControls();['3 步热身，有提示','6 步接力，练习少停顿','10 步挑战，考验稳定记忆'].forEach((t,i)=>$$('[data-level] small')[i].textContent=t);syncLevel();$('#modeKicker').textContent=`第 ${state.stage+1} 站 · 记忆还原`;$('#modeTitle').textContent=`魔方挑战 · ${LEVEL_NAMES[state.level]}级`;$('#coachText').textContent=`记住这组 ${state.cubeSequence.length} 步还原动作。每一步做对，颜色都会更接近整齐。`;$('#turnBanner').innerHTML='<b>记忆还原开始</b><small>稳稳转，不着急</small>';cubeProgressText()}}
function cubeProgressText(){for(const b of document.querySelectorAll('[data-cube-move]'))b.classList.remove('suggested');$('#moveCount').textContent=state.mode==='battle'?`已完成 ${state.puzzleStep} / ${state.cubeSequence.length} 步`:`第 ${state.puzzleIndex+1} / 4 题 · ${state.puzzleStep}/${state.cubeSequence.length} 步`;const next=state.cubeSequence[state.puzzleStep];$('#puzzleProgress').textContent=next?`下一步：${next}`:'检查复原结果'}
function cubeChoose(token){if(state.over)return;const expected=state.cubeSequence[state.puzzleStep];if(token!==expected){state.mistakes++;if(state.mistakes>=2)highlightCube();$('#coachText').textContent=state.mistakes>=2?`再看一眼：下一步是 ${expected}。撇号表示逆时针。`:'方向还差一点。面对要转的那一面，再判断顺时针或逆时针。';speak($('#coachText').textContent);return}cubeMove(token);state.puzzleStep++;state.moves++;draw();cubeProgressText();if(state.puzzleStep===state.cubeSequence.length){if(!cubeIsSolved()){$('#coachText').textContent='动作都完成了，再检查一次中心和同色伙伴。';return}state.over=true;scheduleBoardAction(()=>state.mode==='battle'?finishCubeBattle():finishPuzzle(),280)}else $('#coachText').textContent=`做对了！下一步是 ${state.cubeSequence[state.puzzleStep]}。`}
function finishCubeBattle(){const seconds=Math.max(1,Math.round((Date.now()-state.cubeStartedAt)/1000)),reward=state.level==='hard'?4:state.level==='medium'?3:2;gameProgress().stars+=reward;state.nextAction='restartBattle';save();showResult('魔方复原成功！',`${state.moves} 步全部正确，用时 ${seconds} 秒。下一次试着更少停顿。`,reward)}
function drawCube(){ctx.fillStyle='#eef3ff';ctx.fillRect(0,0,canvas.width,canvas.height);const pos={U:[201,12],L:[69,144],F:[201,144],R:[333,144],B:[465,144],D:[201,276]},size=38,gap=4;CUBE_FACES.forEach(face=>{const[x,y]=pos[face];ctx.fillStyle='#202b35';ctx.fillRect(x-7,y-7,3*size+2*gap+14,3*size+2*gap+14);for(let r=0;r<3;r++)for(let c=0;c<3;c++){ctx.fillStyle=CUBE_COLORS[cubeSticker(face,r,c)];ctx.fillRect(x+c*(size+gap),y+r*(size+gap),size,size);ctx.strokeStyle='rgba(20,30,39,.28)';ctx.lineWidth=2;ctx.strokeRect(x+c*(size+gap)+1,y+r*(size+gap)+1,size-2,size-2)}});ctx.fillStyle='#34465a';ctx.font='700 15px Microsoft YaHei';ctx.textAlign='center';ctx.fillText('上 U',264,139);ctx.fillText('左 L',132,271);ctx.fillText('前 F',264,271);ctx.fillText('右 R',396,271);ctx.fillText('后 B',528,271);ctx.fillText('下 D',264,403);ctx.fillStyle='#738198';ctx.font='13px Microsoft YaHei';const done=state.cubeSequence.length?`${state.puzzleStep} / ${state.cubeSequence.length} 步`:'六个中心决定六面的颜色';ctx.fillText(done,330,445)}

function showLesson(c){$('#modeKicker').textContent=`第 ${state.stage+1} 阶段 · 新本领`;$('#modeTitle').textContent=c.lesson;$('#coachText').textContent='先看懂方法，再到互动区亲手试一试。';$('#lessonTitle').textContent=c.lesson;$('#learnedBtn').textContent=stageProgress().solved<puzzleTotal()?'我学会了，去闯关':state.stage<curriculum().length-1?'我学会了，去下一站':'完成学习，返回课程';$('#lessonText').textContent=c.lessonText;$('#lessonRule').textContent=c.rule;$('#pieceDemo').innerHTML=(c.pieces||[]).map(x=>`<span class="demo-piece">${x}</span>`).join('');$('#turnBanner').innerHTML=state.game==='xiangqi'?'<span class="demo-piece" style="width:28px;height:28px;font-size:15px;border-width:2px">帥</span><b>红方先行</b><small>棋子走在线的交叉点</small>':`<span class="stone black"></span><b>${state.game==='go'?'黑棋先行':state.game==='cube'?'观察颜色':'你执黑棋'}</b><small>${state.game==='go'?'棋下在交叉点上':state.game==='cube'?'先找中心，再找伙伴':'先连成五颗'}</small>`;$('#lessonPanel').classList.add('show')}
const LEVEL_NAMES={easy:'小鸡',medium:'狐狸',hard:'狮子'};
function syncLevel(){$$('[data-level]').forEach(b=>{const active=b.dataset.level===state.level;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active?'true':'false');const s=b.querySelector('small');if(s){const text=s.textContent.replace(/^✓ 当前 · /,'');s.textContent=active?`✓ 当前 · ${text}`:text}})}

// Gomoku engine
function gmPut(points,v){points.forEach(([x,y])=>state.board[y][x]=v)}
function drawGM(){const W=660,pad=42,cell=(W-pad*2)/10,grad=ctx.createLinearGradient(0,0,W,W);grad.addColorStop(0,'#e7be7c');grad.addColorStop(1,'#c99552');ctx.fillStyle=grad;ctx.fillRect(0,0,W,W);ctx.strokeStyle='rgba(87,54,22,.68)';ctx.lineWidth=2;for(let i=0;i<11;i++){ctx.beginPath();ctx.moveTo(pad,pad+i*cell);ctx.lineTo(W-pad,pad+i*cell);ctx.stroke();ctx.beginPath();ctx.moveTo(pad+i*cell,pad);ctx.lineTo(pad+i*cell,W-pad);ctx.stroke()}[[3,3],[7,3],[5,5],[3,7],[7,7]].forEach(([x,y])=>{ctx.beginPath();ctx.arc(pad+x*cell,pad+y*cell,5,0,Math.PI*2);ctx.fillStyle='#714c27';ctx.fill()});for(let y=0;y<11;y++)for(let x=0;x<11;x++)if(state.board[y][x])drawStone(pad+x*cell,pad+y*cell,cell*.39,state.board[y][x]);for(const [x,y] of state.hint?.points||[]){ctx.beginPath();ctx.arc(pad+x*cell,pad+y*cell,cell*.34,0,Math.PI*2);ctx.strokeStyle='#ff5148';ctx.lineWidth=6;ctx.setLineDash([10,8]);ctx.stroke();ctx.setLineDash([])}}
function drawStone(x,y,r,v){ctx.save();ctx.shadowColor='rgba(52,35,17,.35)';ctx.shadowBlur=9;ctx.shadowOffsetY=5;const g=ctx.createRadialGradient(x-r*.35,y-r*.45,r*.08,x,y,r);if(v===1){g.addColorStop(0,'#718088');g.addColorStop(.45,'#26353b');g.addColorStop(1,'#10181c')}else{g.addColorStop(0,'#fff');g.addColorStop(.55,'#f5f2ea');g.addColorStop(1,'#c9c6bd')}ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.restore()}
function gmCoords(e){const r=canvas.getBoundingClientRect(),s=canvas.width/r.width,p=42,c=(660-p*2)/10;return{x:Math.round(((e.clientX-r.left)*s-p)/c),y:Math.round(((e.clientY-r.top)*s-p)/c)}}
function gmClick(e){if(state.over||state.turn!==1||state.mode==='lesson')return;const{x,y}=gmCoords(e);if(x<0||y<0||x>10||y>10)return;if(state.board[y][x]){$('#coachText').textContent='这里有棋子啦，请选一个空的交叉点。';return}if(state.mode==='puzzle')return gmPuzzleMove(x,y);rememberRound();state.last=null;state.board[y][x]=1;state.moves++;draw();if(gmWin(x,y,1))return finishBattle(true);if(!state.board.some(row=>row.includes(0))){state.over=true;state.nextAction='restartBattle';showResult('和棋！','棋盘下满啦，双方都没有连成五颗。',0);return}state.turn=2;updateTurn();scheduleBoardAction(gmAI,380)}
// Check immediate threats before the lesson's planned move. Every indicated
// point is graded by the same rule, including after a rotation or reflection.
function gmWinningPoints(board,color){
  return gmAvail(board).filter(({x,y})=>gmWinOn(board,x,y,color)).map(({x,y})=>[x,y]);
}
function gmTask(board,planned){
  const wins=gmWinningPoints(board,1);
  if(wins.length)return {kind:'win',points:wins,tip:'黑棋差一颗就赢啦。选红色虚线圈里的空点连成五颗。'};
  const danger=gmWinningPoints(board,2);
  if(danger.length===1)return {kind:'block',points:danger,tip:'白棋下一手就能连五！先下在红色虚线圈里，堵住它。'};
  const fours=gmAvail(board).filter(({x,y})=>gmPattern(board,x,y,1).openFour>0).map(({x,y})=>[x,y]);
  if(fours.length)return {kind:'four',points:fours,tip:'找两头都空的四颗，这叫活四。红色虚线圈任选一处就能做到。'};
  return {kind:'lesson',points:[planned],tip:'试试红色虚线圈。看看这里能连起哪几颗黑棋。'};
}
function gmCurrentTask(){
  return gmTask(state.board,state.puzzle.steps[state.puzzleStep]);
}
function gmShowHint(task){
  const [x,y]=task.points[0];
  state.hint={x,y,points:task.points};
  $('#coachText').textContent=task.tip;
}
function gmPuzzleMove(x,y){
  if(state.over||state.turn!==1||state.board[y][x])return;
  const task=gmCurrentTask();
  const correct=task.points.some(([a,b])=>a===x&&b===y);
  state.hint=null;
  state.board[y][x]=1;
  draw();
  if(!correct){
    state.mistakes++;state.turn=2;
    scheduleBoardAction(()=>{
      state.board[y][x]=0;state.turn=1;
      if(state.mistakes>=2)gmShowHint(task);
      else $('#coachText').textContent={
        win:'有一步能直接连五，再找一找！',
        block:'这一步让白棋有机会连五。先堵住白棋的缺口。',
        four:'还没有形成活四。找三颗相连的黑棋，接上第四颗后，两头都要空着。',
        lesson:state.puzzle.coach
      }[task.kind];
      draw();speak($('#coachText').textContent);
    },350);
    return;
  }
  if(task.kind==='win'||state.puzzleStep===state.puzzle.steps.length-1){
    return finishPuzzle(task.kind==='four'?'连成活四了！白棋只能挡住一头，下一手你就能从另一头连五。':'');
  }
  // If either end was extended, block an actual winning point on this line.
  const planned=state.puzzle.replies[state.puzzleStep];
  const threats=gmWinningPoints(state.board,1);
  const reply=threats.find(([a,b])=>a===planned[0]&&b===planned[1])||threats[0]||planned;
  state.turn=2;updateTurn();
  scheduleBoardAction(()=>{
    state.board[reply[1]][reply[0]]=2;
    state.puzzleStep++;state.mistakes=0;state.turn=1;
    const next=gmCurrentTask();
    $('#coachText').textContent=state.puzzle.afterReply||(
      next.kind==='win'?'白棋挡住了一头，快从另一头连五！':
      next.kind==='four'?'看看哪条线还能连成两头都空的四颗？':
      '白棋挡住了一头，试试从另一头冲四，让它必须防守。');
    gmPuzzleProgress();updateTurn();draw();speak($('#coachText').textContent);
  },430);
}
function gmPuzzleProgress(){$('#moveCount').textContent=`第 ${state.puzzleIndex+1} / 6 题`;$('#puzzleProgress').textContent=state.puzzle.steps.length>1?`连续题：第 ${state.puzzleStep+1} / ${state.puzzle.steps.length} 步`:'找到这一题的关键手'}
function gmCountOn(b,x,y,dx,dy,v){let n=0;for(let i=1;i<5;i++){const a=x+dx*i,c=y+dy*i;if(a<0||c<0||a>10||c>10||b[c][a]!==v)break;n++}return n}
function gmWinOn(b,x,y,v){return[[1,0],[0,1],[1,1],[1,-1]].some(([a,c])=>1+gmCountOn(b,x,y,a,c,v)+gmCountOn(b,x,y,-a,-c,v)>=5)}
function gmWin(x,y,v){return gmWinOn(state.board,x,y,v)}
function gmCount(x,y,dx,dy,v){return gmCountOn(state.board,x,y,dx,dy,v)}
function gmAvail(b=state.board){const a=[];for(let y=0;y<11;y++)for(let x=0;x<11;x++)if(!b[y][x])a.push({x,y});return a}
function gmWould(x,y,v){state.board[y][x]=v;const w=gmWin(x,y,v);state.board[y][x]=0;return w}
function gmCandidates(b){let stones=0;const set=new Set();for(let y=0;y<11;y++)for(let x=0;x<11;x++)if(b[y][x]){stones++;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const a=x+dx,c=y+dy;if(a>=0&&a<11&&c>=0&&c<11&&!b[c][a])set.add(a+','+c)}}if(!stones)return[{x:5,y:5}];return[...set].map(k=>{const[x,y]=k.split(',').map(Number);return{x,y}})}
function gmPattern(b,x,y,v){if(b[y][x])return{score:-Infinity,openFour:0,openThree:0};b[y][x]=v;let score=0,openFour=0,openThree=0;for(const[dx,dy]of[[1,0],[0,1],[1,1],[1,-1]]){const left=gmCountOn(b,x,y,-dx,-dy,v),right=gmCountOn(b,x,y,dx,dy,v),n=1+left+right;const lx=x-dx*(left+1),ly=y-dy*(left+1),rx=x+dx*(right+1),ry=y+dy*(right+1);const open=(lx>=0&&lx<11&&ly>=0&&ly<11&&!b[ly][lx]?1:0)+(rx>=0&&rx<11&&ry>=0&&ry<11&&!b[ry][rx]?1:0);if(n>=5)score+=10000000;else if(n===4&&open===2){score+=900000;openFour++}else if(n===4&&open===1)score+=180000;else if(n===3&&open===2){score+=52000;openThree++}else if(n===3&&open===1)score+=8000;else if(n===2&&open===2)score+=1400;else score+=n*n*(open+1)*12}b[y][x]=0;if(openFour>=1&&openThree>=1)score+=700000;if(openThree>=2)score+=420000;return{score,openFour,openThree}}
function gmScore(x,y,v){return gmPattern(state.board,x,y,v).score}
function gmRank(b,v){const enemy=v===1?2:1;return gmCandidates(b).map(c=>{const own=gmPattern(b,c.x,c.y,v),opp=gmPattern(b,c.x,c.y,enemy);return{...c,s:own.score*1.12+opp.score,threat:own.openFour+own.openThree>=2?'双重威胁':own.openFour?'活四':own.openThree?'活三':'布局'}}).sort((a,c)=>c.s-a.s)}
function gmEvaluate(b){const mine=gmRank(b,2).slice(0,2),theirs=gmRank(b,1).slice(0,2);return(mine[0]?.s||0)+(mine[1]?.s||0)*.28-(theirs[0]?.s||0)*1.04-(theirs[1]?.s||0)*.24}
let gmSearchNodes=0;
function gmSearch(b,turn,depth,alpha,beta,ply){gmSearchNodes++;if(depth<=0)return gmEvaluate(b);const ranked=gmRank(b,turn).slice(0,depth>1?8:6);if(turn===2){let best=-Infinity;for(const m of ranked){const n=b.map(r=>[...r]);n[m.y][m.x]=2;if(gmWinOn(n,m.x,m.y,2))return 9000000-ply;best=Math.max(best,gmSearch(n,1,depth-1,alpha,beta,ply+1));alpha=Math.max(alpha,best);if(beta<=alpha)break}return best}let best=Infinity;for(const m of ranked){const n=b.map(r=>[...r]);n[m.y][m.x]=1;if(gmWinOn(n,m.x,m.y,1))return-9000000+ply;best=Math.min(best,gmSearch(n,2,depth-1,alpha,beta,ply+1));beta=Math.min(beta,best);if(beta<=alpha)break}return best}
function gmHardMove(b){gmSearchNodes=0;const ranked=gmRank(b,2).slice(0,12);let best=ranked[0],bestScore=-Infinity;for(const m of ranked){const n=b.map(r=>[...r]);n[m.y][m.x]=2;if(gmWinOn(n,m.x,m.y,2))return m;const score=gmSearch(n,1,2,-Infinity,Infinity,1);if(score>bestScore){bestScore=score;best=m}}return best}
function gmAI(){if(state.over)return;const candidates=gmCandidates(state.board);let p=candidates.find(c=>{state.board[c.y][c.x]=2;const w=gmWin(c.x,c.y,2);state.board[c.y][c.x]=0;return w})||candidates.find(c=>{state.board[c.y][c.x]=1;const w=gmWin(c.x,c.y,1);state.board[c.y][c.x]=0;return w});if(!p){if(state.level==='easy')p=Math.random()<.6?candidates[Math.floor(Math.random()*candidates.length)]:gmRank(state.board,2)[0];else if(state.level==='medium')p=gmRank(state.board,2)[0];else p=gmHardMove(state.board)}state.last={x:p.x,y:p.y};state.board[p.y][p.x]=2;state.moves++;draw();if(gmWin(p.x,p.y,2))return finishBattle(false);state.turn=1;updateTurn();if(state.level==='hard')$('#coachText').textContent='看看蓝圈旁边，有没有白棋快连成五颗了？';else if(state.level==='medium')$('#coachText').textContent=`狐狸选择了“${p.threat||'进攻与防守平衡'}”候选点。轮到你啦！`}

// Xiangqi engine
const XQ_TEXT={r:{r:'車',n:'馬',b:'相',a:'仕',k:'帥',c:'炮',p:'兵'},b:{r:'車',n:'馬',b:'象',a:'士',k:'將',c:'砲',p:'卒'}};
function xqEmpty(){return Array.from({length:10},()=>Array(9).fill(null))}
function xqFromPieces(ps){const b=xqEmpty();ps.forEach(p=>b[p.y][p.x]={t:p.t,c:p.c});return b}
function xqInitial(){return xqFromPieces([P('r','b',0,0),P('n','b',0,1),P('b','b',0,2),P('a','b',0,3),P('k','b',0,4),P('a','b',0,5),P('b','b',0,6),P('n','b',0,7),P('r','b',0,8),P('c','b',2,1),P('c','b',2,7),...[0,2,4,6,8].map(x=>P('p','b',3,x)),P('r','r',9,0),P('n','r',9,1),P('b','r',9,2),P('a','r',9,3),P('k','r',9,4),P('a','r',9,5),P('b','r',9,6),P('n','r',9,7),P('r','r',9,8),P('c','r',7,1),P('c','r',7,7),...[0,2,4,6,8].map(x=>P('p','r',6,x))])}
function xqClone(b){return b.map(r=>r.map(p=>p?{...p}:null))}
function inPalace(c,y,x){return x>=3&&x<=5&&(c==='r'?y>=7&&y<=9:y>=0&&y<=2)}
function between(b,y1,x1,y2,x2){let n=0;if(y1===y2){for(let x=Math.min(x1,x2)+1;x<Math.max(x1,x2);x++)if(b[y1][x])n++}else if(x1===x2){for(let y=Math.min(y1,y2)+1;y<Math.max(y1,y2);y++)if(b[y][x1])n++}else return 99;return n}
function xqRaw(b,fy,fx,ty,tx){if(ty<0||ty>9||tx<0||tx>8)return false;const p=b[fy]?.[fx],q=b[ty][tx];if(!p||q?.c===p.c)return false;const dy=ty-fy,dx=tx-fx,ay=Math.abs(dy),ax=Math.abs(dx);if(p.t==='r')return(fy===ty||fx===tx)&&between(b,fy,fx,ty,tx)===0;if(p.t==='c'){const n=between(b,fy,fx,ty,tx);return q?n===1:n===0}if(p.t==='n'){if(!((ay===2&&ax===1)||(ay===1&&ax===2)))return false;const ly=ay===2?fy+dy/2:fy,lx=ax===2?fx+dx/2:fx;return!b[ly][lx]}if(p.t==='b'){if(ay!==2||ax!==2)return false;if(p.c==='r'&&ty<5||p.c==='b'&&ty>4)return false;return!b[fy+dy/2][fx+dx/2]}if(p.t==='a')return ay===1&&ax===1&&inPalace(p.c,ty,tx);if(p.t==='k'){if(q?.t==='k'&&fx===tx&&between(b,fy,fx,ty,tx)===0)return true;return ay+ax===1&&inPalace(p.c,ty,tx)}if(p.t==='p'){const forward=p.c==='r'?-1:1,crossed=p.c==='r'?fy<=4:fy>=5;return(dy===forward&&dx===0)||(crossed&&dy===0&&ax===1)}return false}
function xqCheck(b,c){let ky=-1,kx=-1;for(let y=0;y<10;y++)for(let x=0;x<9;x++)if(b[y][x]?.c===c&&b[y][x].t==='k'){ky=y;kx=x}if(ky<0)return true;for(let y=0;y<10;y++)for(let x=0;x<9;x++)if(b[y][x]&&b[y][x].c!==c&&xqRaw(b,y,x,ky,kx))return true;return false}
function xqLegal(b,fy,fx,ty,tx){if(!xqRaw(b,fy,fx,ty,tx))return false;const c=b[fy][fx].c,n=xqClone(b);n[ty][tx]=n[fy][fx];n[fy][fx]=null;return!xqCheck(n,c)}
function xqMoves(b,c){const m=[];for(let fy=0;fy<10;fy++)for(let fx=0;fx<9;fx++)if(b[fy][fx]?.c===c)for(let ty=0;ty<10;ty++)for(let tx=0;tx<9;tx++)if(xqLegal(b,fy,fx,ty,tx))m.push({fy,fx,ty,tx,capture:b[ty][tx]});return m}
function xqApply(m){const cap=state.board[m.ty][m.tx];state.board[m.ty][m.tx]=state.board[m.fy][m.fx];state.board[m.fy][m.fx]=null;return cap}
function xqTargets(y,x){const a=[];for(let ty=0;ty<10;ty++)for(let tx=0;tx<9;tx++)if(xqLegal(state.board,y,x,ty,tx))a.push({y:ty,x:tx});return a}
function xqCoords(e){const r=canvas.getBoundingClientRect(),sx=canvas.width/r.width,sy=canvas.height/r.height,p=45,c=63;return{x:Math.round(((e.clientX-r.left)*sx-p)/c),y:Math.round(((e.clientY-r.top)*sy-p)/c)}}
function xqClick(e){if(state.over||state.turn!=='r'||state.mode==='lesson')return;const{x,y}=xqCoords(e);if(x<0||x>8||y<0||y>9)return;if(state.mode==='puzzle')return xqPuzzleClick(y,x);const p=state.board[y][x];if(p?.c==='r'){state.selected={y,x};state.legal=xqTargets(y,x);$('#coachText').textContent=state.legal.length?`已选中${XQ_TEXT.r[p.t]}，可以走到绿点或吃掉绿圈里的棋。`:'这颗棋现在不能走。换一颗红棋试试。';draw();return}if(!state.selected){$('#coachText').textContent='先选下方的一颗红棋，再点它要去的位置。';return}const ok=state.legal.some(q=>q.y===y&&q.x===x);if(!ok){$('#coachText').textContent='这个位置不符合走法。看看绿色圆点，再试一次。';speak($('#coachText').textContent);return}rememberRound();state.last=null;const cap=xqApply({fy:state.selected.y,fx:state.selected.x,ty:y,tx:x});state.selected=null;state.legal=[];state.moves++;draw();if(cap?.t==='k')return finishBattle(true);state.turn='b';updateTurn();scheduleBoardAction(xqAI,450)}
function xqPuzzleClick(y,x){const [fy,fx]=state.puzzle.from,[ty,tx]=state.puzzle.to,p=state.board[y][x];if(!state.selected){if(y===fy&&x===fx){state.selected={y,x};state.hint=null;state.legal=xqTargets(y,x);$('#coachText').textContent='选对棋子了！现在选择它要去的位置。';draw()}else{state.mistakes++;$('#coachText').textContent='先找出题目中最关键的红棋。'+(state.mistakes>=2?'黄色圈会给你提示。':'');if(state.mistakes>=2)state.hint={y:fy,x:fx};draw();speak($('#coachText').textContent)}return}if(y===fy&&x===fx){state.selected=null;state.legal=[];state.hint=null;$('#coachText').textContent=state.puzzle.coach;draw();return}if(y===ty&&x===tx){xqApply({fy,fx,ty,tx});state.selected=null;state.legal=[];state.hint=null;state.over=true;draw();return scheduleBoardAction(finishPuzzle,250)}state.mistakes++;$('#coachText').textContent=state.mistakes>=2?'再想想棋子的走法，黄色圈标出了目标位置。':'还差一点。想想这颗棋可以怎样走。';if(state.mistakes>=2)state.hint={y:ty,x:tx};draw();speak($('#coachText').textContent)}
const XQ_VALUE={k:100000,r:1000,c:540,n:500,b:250,a:250,p:120};
function xqAfter(b,m){const n=xqClone(b);n[m.ty][m.tx]=n[m.fy][m.fx];n[m.fy][m.fx]=null;return n}
function xqHasKing(b,c){return b.some(row=>row.some(p=>p?.c===c&&p.t==='k'))}
function xqPieceBonus(p,y,x){const center=4-Math.abs(x-4),forward=p.c==='b'?y:9-y;if(p.t==='p')return forward*12+center*3;if(p.t==='n')return center*11+Math.min(forward,5)*5;if(p.t==='c')return center*6+Math.min(forward,4)*4;if(p.t==='r')return center*3+Math.min(forward,6)*3;if(p.t==='k')return-Math.abs(x-4)*12-forward*5;return center*2}
function xqAttackBalance(b){let score=0;const pieces=[];for(let y=0;y<10;y++)for(let x=0;x<9;x++)if(b[y][x])pieces.push({p:b[y][x],y,x});for(const a of pieces)for(const t of pieces)if(a.p.c!==t.p.c&&xqRaw(b,a.y,a.x,t.y,t.x)){const pressure=XQ_VALUE[t.p.t]*(t.p.t==='k'?0:.045);score+=a.p.c==='b'?pressure:-pressure}return score}
function xqEvaluate(b){if(!xqHasKing(b,'r'))return 1000000;if(!xqHasKing(b,'b'))return-1000000;let score=0;for(let y=0;y<10;y++)for(let x=0;x<9;x++){const p=b[y][x];if(!p)continue;const v=XQ_VALUE[p.t]+xqPieceBonus(p,y,x);score+=(p.c==='b'?1:-1)*v}score+=xqAttackBalance(b);if(xqCheck(b,'r'))score+=150;if(xqCheck(b,'b'))score-=190;return score}
function xqMovePriority(b,m,c){const n=xqAfter(b,m),enemy=c==='b'?'r':'b',side=c==='b'?1:-1;if(!xqHasKing(n,enemy))return 10000000;let score=m.capture?XQ_VALUE[m.capture.t]*18-XQ_VALUE[b[m.fy][m.fx].t]*.12:0;if(xqCheck(n,enemy))score+=420;score+=(5-Math.abs(m.tx-4))*5;score+=side*(xqEvaluate(n)-xqEvaluate(b))*.45;return score}
function xqRankMoves(b,moves,c){return moves.map(m=>({m,score:xqMovePriority(b,m,c)})).sort((a,b)=>b.score-a.score)}
let xqSearchNodes=0;
const xqTT=new Map();
function xqKey(b,c,depth,extension){return c+depth+extension+b.map(row=>row.map(p=>p?p.c+p.t:'--').join('')).join('')}
function xqSearch(b,c,depth,alpha,beta,ply,extension=1){xqSearchNodes++;if(!xqHasKing(b,'r'))return 1000000-ply;if(!xqHasKing(b,'b'))return-1000000+ply;if(depth<=0){if(extension&&xqCheck(b,c)){depth=1;extension=0}else return xqEvaluate(b)}const key=xqKey(b,c,depth,extension),cached=xqTT.get(key);if(cached!==undefined)return cached;const moves=xqMoves(b,c);if(!moves.length)return c==='r'?900000-ply:-900000+ply;const limit=depth>=3?10:depth===2?8:6,ranked=xqRankMoves(b,moves,c).slice(0,limit);let cut=false;if(c==='b'){let best=-Infinity;for(const {m} of ranked){best=Math.max(best,xqSearch(xqAfter(b,m),'r',depth-1,alpha,beta,ply+1,extension));alpha=Math.max(alpha,best);if(beta<=alpha){cut=true;break}}if(!cut)xqTT.set(key,best);return best}let best=Infinity;for(const {m} of ranked){best=Math.min(best,xqSearch(xqAfter(b,m),'b',depth-1,alpha,beta,ply+1,extension));beta=Math.min(beta,best);if(beta<=alpha){cut=true;break}}if(!cut)xqTT.set(key,best);return best}
function xqEasyMove(moves,b=state.board){const win=moves.find(m=>m.capture?.t==='k');if(win)return win;const ranked=xqRankMoves(b,moves,'b'),start=Math.min(ranked.length-1,Math.max(1,Math.floor(ranked.length*.35))),pool=ranked.slice(start);return pool[Math.floor(Math.random()*pool.length)].m}
function xqMediumMove(moves,b=state.board){xqTT.clear();let best=moves[0],bestScore=-Infinity;for(const m of moves){const next=xqAfter(b,m);if(!xqHasKing(next,'r'))return m;const score=xqSearch(next,'r',1,-Infinity,Infinity,1,0)+xqMovePriority(b,m,'b')*.04;if(score>bestScore){bestScore=score;best=m}}return best}
function xqHardMove(moves,b=state.board){xqSearchNodes=0;xqTT.clear();const ranked=xqRankMoves(b,moves,'b');if(ranked[0]?.m.capture?.t==='k')return ranked[0].m;const candidates=ranked.slice(0,Math.min(26,ranked.length));let best=candidates[0].m,bestScore=-Infinity;for(const {m} of candidates){const score=xqSearch(xqAfter(b,m),'r',3,-Infinity,Infinity,1,1);if(score>bestScore){bestScore=score;best=m}}return best}
function xqAI(){if(state.over)return;const moves=xqMoves(state.board,'b');if(!moves.length)return finishBattle(true);let pick;if(state.level==='easy')pick=xqEasyMove(moves);else if(state.level==='medium')pick=xqMediumMove(moves);else pick=xqHardMove(moves);state.last={x:pick.tx,y:pick.ty};const cap=xqApply(pick);state.moves++;draw();if(cap?.t==='k'||!xqMoves(state.board,'r').length)return finishBattle(false);state.turn='r';updateTurn();if(xqCheck(state.board,'r')){$('#coachText').textContent=`${LEVEL_NAMES[state.level]}将军了！请用躲、挡、吃来保护自己的帅。`;speak('将军警报，请保护自己的帅')}else if(state.level==='hard')$('#coachText').textContent='看看狮子刚走的棋，哪颗红棋需要保护？';else if(state.level==='medium')$('#coachText').textContent='狐狸已经想过你下一步最可能的反击。轮到你啦！'}
window.__STAR_XQ_DEBUG__={initial:xqInitial,moves:xqMoves,evaluate:xqEvaluate,choose:(b,level)=>{const moves=xqMoves(b,'b');return level==='easy'?xqEasyMove(moves,b):level==='medium'?xqMediumMove(moves,b):xqHardMove(moves,b)},after:xqAfter,get nodes(){return xqSearchNodes}};
if(new URLSearchParams(location.search).has('xqtest'))setTimeout(()=>{const e=window.__STAR_XQ_DEBUG__,b=e.initial(),fmt=m=>`${m.fy},${m.fx}->${m.ty},${m.tx}`,run=level=>{const started=performance.now(),move=e.choose(b,level);return{move:fmt(move),ms:Math.round(performance.now()-started),nodes:e.nodes}},easy=new Set();for(let i=0;i<10;i++)easy.add(run('easy').move);document.documentElement.dataset.xqAiTest=JSON.stringify({easy:[...easy],medium:run('medium'),hard:run('hard')})},0);
function drawXQ(){const W=594,H=660,p=45,c=63;ctx.fillStyle='#e4b86f';ctx.fillRect(0,0,W,H);const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(255,238,192,.45)');g.addColorStop(1,'rgba(126,71,24,.12)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);ctx.strokeStyle='#6e431f';ctx.lineWidth=2.3;for(let y=0;y<10;y++){ctx.beginPath();ctx.moveTo(p,p+y*c);ctx.lineTo(p+8*c,p+y*c);ctx.stroke()}for(let x=0;x<9;x++){ctx.beginPath();ctx.moveTo(p+x*c,p);ctx.lineTo(p+x*c,p+4*c);ctx.stroke();ctx.beginPath();ctx.moveTo(p+x*c,p+5*c);ctx.lineTo(p+x*c,p+9*c);ctx.stroke()}ctx.beginPath();ctx.moveTo(p,p+4*c);ctx.lineTo(p,p+5*c);ctx.moveTo(p+8*c,p+4*c);ctx.lineTo(p+8*c,p+5*c);ctx.stroke();[[0,3,2,5],[0,5,2,3],[7,3,9,5],[7,5,9,3]].forEach(([y1,x1,y2,x2])=>{ctx.beginPath();ctx.moveTo(p+x1*c,p+y1*c);ctx.lineTo(p+x2*c,p+y2*c);ctx.stroke()});ctx.fillStyle='rgba(91,49,18,.74)';ctx.font='32px KaiTi,STKaiti,serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('楚 河',p+2*c,p+4.5*c);ctx.fillText('漢 界',p+6*c,p+4.5*c);state.legal.forEach(q=>{ctx.beginPath();ctx.arc(p+q.x*c,p+q.y*c,state.board[q.y][q.x]?25:10,0,Math.PI*2);ctx.fillStyle=state.board[q.y][q.x]?'rgba(75,177,105,.22)':'#43a967';ctx.fill();if(state.board[q.y][q.x]){ctx.strokeStyle='#43a967';ctx.lineWidth=5;ctx.stroke()}});for(let y=0;y<10;y++)for(let x=0;x<9;x++)if(state.board[y][x])drawXQPiece(p+x*c,p+y*c,state.board[y][x],state.selected?.y===y&&state.selected?.x===x);
for(const q of state.legal)if(state.board[q.y][q.x]){
 ctx.beginPath();ctx.arc(p+q.x*c,p+q.y*c,28,0,Math.PI*2);ctx.strokeStyle='#148547';ctx.lineWidth=5;ctx.stroke()
}
if(state.hint){ctx.beginPath();ctx.arc(p+state.hint.x*c,p+state.hint.y*c,29,0,Math.PI*2);ctx.strokeStyle='#ffdf12';ctx.lineWidth=7;ctx.setLineDash([8,5]);ctx.stroke();ctx.setLineDash([])}
}
function drawXQPiece(x,y,piece,selected){ctx.save();ctx.shadowColor='rgba(61,35,14,.35)';ctx.shadowBlur=7;ctx.shadowOffsetY=4;ctx.beginPath();ctx.arc(x,y,27,0,Math.PI*2);ctx.fillStyle='#f7e2b7';ctx.fill();ctx.shadowColor='transparent';ctx.strokeStyle=piece.c==='r'?'#ba3f36':'#27393b';ctx.lineWidth=selected?6:4;ctx.stroke();ctx.beginPath();ctx.arc(x,y,21,0,Math.PI*2);ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle=piece.c==='r'?'#b93632':'#253537';ctx.font='700 28px KaiTi,STKaiti,serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(XQ_TEXT[piece.c][piece.t],x,y+1);ctx.restore()}

// 9x9 Go engine
function goEmpty(){return Array.from({length:9},()=>Array(9).fill(0))}
function goFromPuzzle(p){const b=goEmpty();p.black.forEach(([x,y])=>b[y][x]=1);p.white.forEach(([x,y])=>b[y][x]=2);return b}
function goSerial(b){return b.map(r=>r.join('')).join('/')}
function goNeighbors(x,y){return[[x-1,y],[x+1,y],[x,y-1],[x,y+1]].filter(([a,b])=>a>=0&&a<9&&b>=0&&b<9)}
function goGroup(b,x,y){const color=b[y][x],stack=[[x,y]],seen=new Set(),stones=[],libs=new Set();while(stack.length){const[a,c]=stack.pop(),key=a+','+c;if(seen.has(key))continue;seen.add(key);stones.push([a,c]);goNeighbors(a,c).forEach(([nx,ny])=>{if(!b[ny][nx])libs.add(nx+','+ny);else if(b[ny][nx]===color&&!seen.has(nx+','+ny))stack.push([nx,ny])})}return{stones,libs}}
function goTry(b,x,y,color){if(x<0||x>8||y<0||y>8||b[y][x])return null;const n=b.map(r=>[...r]);n[y][x]=color;let captured=0;goNeighbors(x,y).forEach(([nx,ny])=>{if(n[ny][nx]&&n[ny][nx]!==color){const g=goGroup(n,nx,ny);if(!g.libs.size){captured+=g.stones.length;g.stones.forEach(([a,c])=>n[c][a]=0)}}});if(!goGroup(n,x,y).libs.size)return null;return{board:n,captured}}
function goKo(result){return state.goHistory.length>=2&&goSerial(result.board)===state.goHistory[state.goHistory.length-2]}
function goCoords(e){const r=canvas.getBoundingClientRect(),s=canvas.width/r.width,p=50,c=70;return{x:Math.round(((e.clientX-r.left)*s-p)/c),y:Math.round(((e.clientY-r.top)*s-p)/c)}}
function goClick(e){if(state.over||state.turn!==1||state.mode==='lesson')return;const{x,y}=goCoords(e);if(x<0||x>8||y<0||y>8)return;if(state.mode==='puzzle'){const[tx,ty]=state.puzzle.to;if(x!==tx||y!==ty){state.mistakes++;$('#coachText').textContent=state.mistakes>=2?'黄色圈标出了关键交叉点。先数一数周围还有几口气。':'这一步还不是最紧迫的。先数上下左右的气。';if(state.mistakes>=2)state.hint={x:tx,y:ty};draw();speak($('#coachText').textContent);return}const r=goTry(state.board,x,y,1);if(!r)return;state.board=r.board;state.hint=null;state.over=true;draw();scheduleBoardAction(finishPuzzle,250);return}const r=goTry(state.board,x,y,1);if(!r||goKo(r)){$('#coachText').textContent=!r?'这里不能落子：可能没有气，或已经有棋子。':'不能马上回到刚才完全一样的局面，这叫“打劫”。';speak($('#coachText').textContent);return}rememberRound();state.last=null;state.board=r.board;state.passes=0;state.goHistory.push(goSerial(state.board));state.moves++;state.turn=2;$('#coachText').textContent=r.captured?`漂亮！你提走了 ${r.captured} 颗白棋。`:'落子后看看：这颗棋有几口气？';draw();updateTurn();scheduleBoardAction(goAI,430)}
function goHeuristic(b,x,y,color,r){const enemy=color===1?2:1,libs=goGroup(r.board,x,y).libs.size,center=8-(Math.abs(x-4)+Math.abs(y-4)),friends=new Set(),ataris=new Set();let saves=0;goNeighbors(x,y).forEach(([nx,ny])=>{if(b[ny][nx]===color){const g=goGroup(b,nx,ny),key=g.stones.map(s=>s.join(',')).sort()[0];friends.add(key);if(g.libs.size===1)saves++}if(r.board[ny][nx]===enemy){const g=goGroup(r.board,nx,ny);if(g.libs.size===1)ataris.add(g.stones.map(s=>s.join(',')).sort()[0])}});return r.captured*95+saves*38+ataris.size*28+friends.size*9+libs*5+center-(libs===1&&!r.captured?42:0)}
function goMoves(b,color,koBan){const moves=[];for(let y=0;y<9;y++)for(let x=0;x<9;x++){const r=goTry(b,x,y,color);if(r&&goSerial(r.board)!==koBan)moves.push({x,y,r,score:goHeuristic(b,x,y,color,r)})}return moves.sort((a,c)=>c.score-a.score)}
function goAreaScore(b){const seen=new Set();let black=0,white=5.5;for(let y=0;y<9;y++)for(let x=0;x<9;x++){if(b[y][x]===1)black++;else if(b[y][x]===2)white++;else if(!seen.has(x+','+y)){const stack=[[x,y]],area=[],border=new Set();while(stack.length){const[a,c]=stack.pop(),k=a+','+c;if(seen.has(k))continue;seen.add(k);area.push([a,c]);goNeighbors(a,c).forEach(([nx,ny])=>{if(!b[ny][nx]){if(!seen.has(nx+','+ny))stack.push([nx,ny])}else border.add(b[ny][nx])})}if(border.size===1){if(border.has(1))black+=area.length;else white+=area.length}}}return{black,white}}
function goEvaluateWhite(b){const area=goAreaScore(b),seen=new Set();let strength=0;for(let y=0;y<9;y++)for(let x=0;x<9;x++)if(b[y][x]&&!seen.has(x+','+y)){const g=goGroup(b,x,y);g.stones.forEach(([a,c])=>seen.add(a+','+c));const value=Math.min(5,g.libs.size)*.45+(g.libs.size===1?-1.8:0);strength+=b[y][x]===2?value:-value}return area.white-area.black+strength}
function goMediumMove(b,moves){let best=moves[0],bestScore=-Infinity;for(const m of moves.slice(0,14)){const replies=goMoves(m.r.board,1,goSerial(b)).slice(0,7);let score=goEvaluateWhite(m.r.board);if(replies.length)score=Math.min(...replies.map(r=>goEvaluateWhite(r.r.board)));score+=m.score*.035;if(score>bestScore){bestScore=score;best=m}}return best}
function goRollout(start,color,koBan,plies){let b=start,turn=color,passes=0;for(let i=0;i<plies&&passes<2;i++){const moves=goMoves(b,turn,koBan);if(!moves.length){passes++;turn=turn===1?2:1;continue}passes=0;const pool=moves.slice(0,Math.min(6,moves.length)),pick=pool[Math.floor(Math.random()*Math.random()*pool.length)],previous=goSerial(b);b=pick.r.board;koBan=previous;turn=turn===1?2:1}return goEvaluateWhite(b)}
let goSearchNodes=0;
function goMCTSMove(b,moves,simulations){const roots=moves.slice(0,Math.min(16,moves.length)).map(m=>({m,visits:0,value:0}));goSearchNodes=0;for(let i=0;i<simulations;i++){const total=i+1;let node=roots.find(n=>!n.visits);if(!node)node=roots.reduce((best,n)=>{const u=n.value/n.visits+1.25*Math.sqrt(Math.log(total)/n.visits);return!best||u>best.u?{node:n,u}:best},null).node;const margin=goRollout(node.m.r.board,1,goSerial(b),12),reward=1/(1+Math.exp(-margin/7));node.visits++;node.value+=reward;goSearchNodes++}return roots.sort((a,c)=>c.visits-a.visits||c.value/c.visits-a.value/a.visits)[0].m}
function goPass(player){
  if(state.over||state.turn!==player)return;
  if(player===1)rememberRound();
  state.goHistory.push(goSerial(state.board));
  state.moves++;
  state.passes++;
  updateTurn();
  if(state.passes===2)return finishGo();
  state.turn=player===1?2:1;
  $('#coachText').textContent=player===1?'黑方停一手，轮到白方。':'白方停一手。你可以继续下，或再停一手进入数子。';
  updateTurn();
  if(player===1)scheduleBoardAction(goAI,430);
}
function goNeutralOrEnemyOpen(b,x,y){
  const seen=new Set(),stack=[[x,y]];
  while(stack.length){
    const [cx,cy]=stack.pop(),key=cy*9+cx;
    if(seen.has(key))continue;
    seen.add(key);
    for(const [nx,ny] of goNeighbors(cx,cy)){
      if(b[ny][nx]===1)return true;
      if(!b[ny][nx]&&!seen.has(ny*9+nx))stack.push([nx,ny]);
    }
  }
  return false;
}
function goAI(){if(state.over||state.turn!==2)return;const koBan=state.goHistory.length>=2?state.goHistory[state.goHistory.length-2]:null,moves=goMoves(state.board,2,koBan);if(!moves.length)return goPass(2);if(state.passes>0&&state.board.some(row=>row.includes(2))){const productive=moves.filter(m=>m.r.captured||goNeutralOrEnemyOpen(state.board,m.x,m.y));if(!productive.length)return goPass(2);moves.splice(0,moves.length,...productive);}let pick;if(state.level==='easy')pick=Math.random()<.68?moves[Math.floor(Math.random()*moves.length)]:moves[0];else if(state.level==='medium')pick=goMediumMove(state.board,moves);else pick=goMCTSMove(state.board,moves,state.moves<30?180:240);state.last={x:pick.x,y:pick.y};state.board=pick.r.board;state.passes=0;state.goHistory.push(goSerial(state.board));state.moves++;state.turn=1;draw();updateTurn();if(pick.r.captured){$('#coachText').textContent=`白棋提走了 ${pick.r.captured} 颗黑棋。别着急，先找危险棋子的气。`;speak($('#coachText').textContent)}else if(state.level==='hard')$('#coachText').textContent='看一看蓝圈旁边，哪一块黑棋的气最少？';else if(state.level==='medium')$('#coachText').textContent='狐狸检查了你的打吃、逃子与连接机会。轮到你啦！';}
function goScore(){return goAreaScore(state.board)}
function finishGo(){if(state.over)return;state.over=true;cancelBoardAction();$('#passBtn').disabled=true;$('#goEndBtn').disabled=true;const s=goScore(),won=s.black>s.white;gameProgress().stars+=won?4:2;state.nextAction='restartBattle';save();showResult(won?'数子获胜！':'完成第一盘！',`黑棋 ${s.black} 分，白棋 ${s.white} 分。${won?'你围出的地盘更多！':'白棋获胜，下一盘试着先照顾危险的棋。'}`,won?4:2)}
function drawGo(){const W=660,p=50,c=70,g=ctx.createLinearGradient(0,0,W,W);g.addColorStop(0,'#e5bb73');g.addColorStop(1,'#c99049');ctx.fillStyle=g;ctx.fillRect(0,0,W,W);ctx.strokeStyle='rgba(72,43,17,.72)';ctx.lineWidth=2.2;for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(p,p+i*c);ctx.lineTo(p+8*c,p+i*c);ctx.stroke();ctx.beginPath();ctx.moveTo(p+i*c,p);ctx.lineTo(p+i*c,p+8*c);ctx.stroke()}[[2,2],[6,2],[4,4],[2,6],[6,6]].forEach(([x,y])=>{ctx.beginPath();ctx.arc(p+x*c,p+y*c,5,0,Math.PI*2);ctx.fillStyle='#69421f';ctx.fill()});if(state.hint){ctx.beginPath();ctx.arc(p+state.hint.x*c,p+state.hint.y*c,29,0,Math.PI*2);ctx.strokeStyle='#ffcb31';ctx.lineWidth=7;ctx.setLineDash([8,6]);ctx.stroke();ctx.setLineDash([])}for(let y=0;y<9;y++)for(let x=0;x<9;x++)if(state.board[y][x])drawStone(p+x*c,p+y*c,29,state.board[y][x])}

function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);if(state.game==='gomoku')drawGM();else if(state.game==='xiangqi')drawXQ();else if(state.game==='go')drawGo();else drawCube();
  if(state.last&&state.mode==='battle'){
    const [pad,step]=state.game==='xiangqi'?[45,63]:state.game==='go'?[50,70]:[42,57.6];
    const x=pad+step*state.last.x,y=pad+step*state.last.y;
    ctx.save();ctx.beginPath();ctx.arc(x,y,state.game==='xiangqi'?29:7,0,2*Math.PI);
    ctx.strokeStyle='#fff';ctx.lineWidth=7;ctx.stroke();ctx.strokeStyle='#1261ad';ctx.lineWidth=4;ctx.stroke();ctx.restore();
  }
}
function updateTurn(){if(state.mode==='lesson')return;$('#hintBtn').disabled=state.over||!['r',1].includes(state.turn);if(state.game==='go'&&state.mode==='battle'){const disabled=state.over||state.turn!==1;$('#passBtn').disabled=disabled;$('#goEndBtn').disabled=disabled;}if(state.game==='gomoku'){const me=state.turn===1;$('#turnBanner').innerHTML=`<span class="stone ${me?'black':'white'}"></span><b>${me?'轮到你啦':state.mode==='battle'?'电脑思考中…':'对手应对中…'}</b><small>${me?'你执黑棋':'请稍等'}</small>`}else if(state.game==='xiangqi'){const me=state.turn==='r';$('#turnBanner').innerHTML=`<span class="demo-piece" style="width:28px;height:28px;font-size:15px;border-width:2px">${me?'帥':'將'}</span><b>${me?'轮到红方啦':'黑方思考中…'}</b><small>${me?'先选棋子，再选位置':'请稍等'}</small>`}else{const me=state.turn===1;$('#turnBanner').innerHTML=`<span class="stone ${me?'black':'white'}"></span><b>${me?'轮到黑棋啦':'白棋思考中…'}</b><small>${me?'你执黑棋':'请稍等'}</small>`}if(state.mode==='battle'){$('#moveCount').textContent=`已走 ${state.moves} ${state.game==='xiangqi'?'步':'手'}`;if(state.last)$('#turnBanner small').textContent='蓝圈是上一步'}}
function advanceStage(){
  if(!isStageDone(state.stage)||state.stage>=curriculum().length-1)return false;
  gameProgress().unlocked=Math.max(gameProgress().unlocked,state.stage+1);
  state.stage++;return true;
}
function finishPuzzle(explanation=''){
  state.over=true;
  const p=stageProgress(),total=puzzleTotal(),fresh=p.solved<total;
  if(fresh)p.solved++;
  const multi=state.game==='gomoku'&&state.puzzle.steps.length>1;
  let reward=multi||state.game==='cube'&&state.cubeSequence.length>=6?3:2;
  let title='第 '+(state.puzzleIndex+1)+' 题完成！';
  let text=state.game==='cube'?'魔方复原啦！':multi?'两步都想对了！':'答对啦！想想这一步为什么有效。';
  state.nextAction='nextPuzzle';
  if(p.solved>=total){
    if(!p.lesson){
      state.nextAction='nextLesson';title='练习完成！';text='再看一遍知识卡，点「我学会了」就能完成这一站。';
    }else if(gameProgress().unlocked<=state.stage&&advanceStage()){
      state.nextAction='nextLesson';reward+=3;title='升级成功！';text='新课程「'+currentStage().title+'」解锁啦！';
    }else{
      state.nextAction='course';title=fresh?'阶段满星！':'复习成功！';text='可以再练一题，也可以试试完整挑战。';
    }
  }
  if(explanation)text=explanation+(p.solved>=total?' '+text:'');
  gameProgress().stars+=reward;save();showResult(title,text,reward);
}
function finishBattle(won){state.over=true;gameProgress().stars+=won?4:1;state.nextAction='restartBattle';save();showResult(won?'实战获胜！':'这盘又进步了！',won?'你把学到的本领用进了真正的对局。':'输棋也是学习。复盘刚才的危险，再挑战一次。',won?4:1)}
function showResult(title,text,reward){
  for(const id of ['hintBtn','resetBtn','undoBtn'])$('#'+id).disabled=true;
  $('#cubeControls').classList.add('hidden');
  $('#turnBanner').innerHTML='<b>本次'+(state.mode==='battle'?'挑战':'练习')+'已完成</b>';
  $('#coachText').textContent=text;
  $('.reward').classList.toggle('hidden',!reward);
$('#resultTitle').textContent=title;$('#resultText').textContent=text;$('#rewardStars').textContent=reward;$('#continueBtn').textContent=state.nextAction==='nextLesson'?'去看知识卡':state.nextAction==='nextPuzzle'?'挑战下一题':state.nextAction==='restartBattle'?(state.game==='cube'?'再挑战一次':'再下一盘'):'回到成长路线';$('#celebration').classList.add('show');$('#continueBtn').focus?.({preventScroll:true});$('#celebration').scrollIntoView({block:'nearest'});speak(title+text)}
function hint(){if(state.over||state.mode!=='lesson'&&!['r',1].includes(state.turn))return;if(state.mode==='lesson'){$('#coachText').textContent=currentStage().rule}else if(state.game==='cube'){$('#coachText').textContent=`试试圈出的按钮。${cubeInstruction(state.cubeSequence[state.puzzleStep])}转一下。`;highlightCube()}else if(state.mode==='battle'){if(state.game==='gomoku')$('#coachText').textContent='先检查电脑有没有四，再找自己的双重威胁。';else if(state.game==='xiangqi')$('#coachText').textContent=state.selected?'绿点都是这颗棋可以走的位置。先看看能不能吃子或将军。':'先检查自己的帅有没有危险，再找能吃子或将军的棋。';else $('#coachText').textContent='先看看有没有只剩一口气的棋，再想哪里能连接自己、围出地盘。'}else if(state.game==='gomoku'){gmShowHint(gmCurrentTask())}else if(state.game==='xiangqi'){state.hint=state.selected?{y:state.puzzle.to[0],x:state.puzzle.to[1]}:{y:state.puzzle.from[0],x:state.puzzle.from[1]};$('#coachText').textContent=state.selected?'黄色圈标出了目标位置。':'黄色圈标出了要先选择的棋子。'}else{const[x,y]=state.puzzle.to;state.hint={x,y};$('#coachText').textContent='黄色圈标出了关键交叉点。数一数落子前后的气。'}draw();speak($('#coachText').textContent)}

canvas.addEventListener('click',e=>state.game==='gomoku'?gmClick(e):state.game==='xiangqi'?xqClick(e):state.game==='go'?goClick(e):null);
$$('[data-open-game]').forEach(b=>b.onclick=()=>openGame(b.dataset.openGame));
$('#brandHome').onclick=goHub;$('#hallBtn').onclick=goHub;$('#backCourse').onclick=()=>{window.speechSynthesis?.cancel();updateCourse();showView('courseView')};
$('#startJourney').onclick=()=>{
  if(isStageDone(state.stage)&&advanceStage()){save();setupMode('lesson');return}
  setupMode(stageProgress().lesson?'puzzle':'lesson');
};
$$('[data-mode]').forEach(b=>b.onclick=()=>setupMode(b.dataset.mode));
$('#learnedBtn').onclick=()=>{if(!stageProgress().lesson){stageProgress().lesson=true;gameProgress().stars++}const next=advanceStage();save();if(!next&&isStageDone(state.stage))showView('courseView');else setupMode(next?'lesson':'puzzle')};
$('#hintBtn').onclick=hint;
$('#undoBtn').onclick=undoRound;
function leavingMatch(){return state.mode==='battle'&&!state.over&&state.moves>0}
$('#resetBtn').onclick=()=>{if(confirmRestart(leavingMatch()||state.mode==='puzzle'&&!state.over&&state.moves>0))setupMode(state.mode,state.mode==='battle'?state.level:undefined)};
function syncSound(){
  $('#soundBtn').textContent=state.sound?'🔊':'🔇';
  $('#soundBtn').setAttribute('aria-pressed',String(state.sound));
  $('#soundBtn').setAttribute('aria-label',state.sound?'关闭朗读':'开启朗读');
}
try{state.sound=localStorage.getItem('star-voice')!=='false'}catch{}
syncSound();
$('#soundBtn').onclick=()=>{
  state.sound=!state.sound;syncSound();
  try{localStorage.setItem('star-voice',String(state.sound))}catch{}
  if(!state.sound)window.speechSynthesis?.cancel();
  else speak(state.over?$('#resultText').textContent:state.mode==='lesson'?currentStage().lessonText+currentStage().rule:$('#coachText').textContent);
};
$('#passBtn').onclick=()=>{if(state.game==='go'&&state.mode==='battle')goPass(1)};
$('#goEndBtn').onclick=()=>{
  if(state.game==='go'&&state.mode==='battle'&&!state.over&&state.turn===1&&window.confirm('现在结束这盘，并按棋盘上的现有棋子数子？'))finishGo();
};
$('#continueBtn').onclick=()=>{const a=state.nextAction;$('#celebration').classList.remove('show');if(a==='nextLesson')setupMode('lesson');else if(a==='nextPuzzle')setupMode('puzzle');else if(a==='restartBattle')setupMode('battle',state.level);else{updateCourse();showView('courseView')}};
$$('[data-level]').forEach(b=>b.onclick=()=>{
  if(state.mode!=='battle'||b.dataset.level===state.level||!confirmRestart(leavingMatch()))return;
  gameProgress().preferredLevel=b.dataset.level;save();setupMode('battle',b.dataset.level);
});
if(new URLSearchParams(location.search).has('aitest'))setTimeout(()=>{const timed=fn=>{const start=performance.now(),value=fn();return{value,ms:Math.round(performance.now()-start)}},gmBoard=Array.from({length:11},()=>Array(11).fill(0));[[5,5],[4,5],[5,6]].forEach(([x,y])=>gmBoard[y][x]=1);[[4,4],[6,5],[6,6]].forEach(([x,y])=>gmBoard[y][x]=2);const gmMedium=timed(()=>gmRank(gmBoard,2)[0]),gmHard=timed(()=>gmHardMove(gmBoard)),gmNodes=gmSearchNodes,goBoard=goEmpty();[[4,4],[3,4],[5,5]].forEach(([x,y])=>goBoard[y][x]=1);[[4,3],[5,4],[3,5]].forEach(([x,y])=>goBoard[y][x]=2);const goCandidates=goMoves(goBoard,2,null),goMedium=timed(()=>goMediumMove(goBoard,goCandidates)),goHard=timed(()=>goMCTSMove(goBoard,goCandidates,180)),goNodes=goSearchNodes,xqBoard=xqInitial(),xqMedium=timed(()=>window.__STAR_XQ_DEBUG__.choose(xqBoard,'medium')),xqHard=timed(()=>window.__STAR_XQ_DEBUG__.choose(xqBoard,'hard')),xqNodes=window.__STAR_XQ_DEBUG__.nodes,fmt=m=>`${m.fy??m.y},${m.fx??m.x}->${m.ty??''},${m.tx??''}`;document.documentElement.dataset.aiTest=JSON.stringify({gomoku:{medium:fmt(gmMedium.value),hard:fmt(gmHard.value),hardMs:gmHard.ms,nodes:gmNodes},go:{medium:`${goMedium.value.x},${goMedium.value.y}`,hard:`${goHard.value.x},${goHard.value.y}`,hardMs:goHard.ms,simulations:goNodes},xiangqi:{medium:fmt(xqMedium.value),hard:fmt(xqHard.value),hardMs:xqHard.ms,nodes:xqNodes}})},0);
if(new URLSearchParams(location.search).has('cubetest'))setTimeout(()=>{const sequences=[["R","U","R'","U'"],["F","R","U","R'","U'","F'"],["U","R","U'","R'","U'","F'","U","F"]],results=sequences.map(seq=>{state.cube=cubeSolvedState();seq.forEach(cubeMove);const changed=!cubeIsSolved();cubeInverse(seq).forEach(cubeMove);return{sequence:seq.join(' '),changed,restored:cubeIsSolved()}});document.documentElement.dataset.cubeTest=JSON.stringify(results)},0);
updateHub();
