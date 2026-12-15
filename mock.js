const ASSETS = {
  bagua: "https://chinesefengshui.net/upload/images/resource/home-bagua-seal.svg",
  compass: "https://chinesefengshui.net/upload/images/resource/home-tools-oracle-compass.svg",
  paper: "https://chinesefengshui.net/upload/images/resource/home-bg.png"
};

const TOOL_CATEGORIES = {
  mingli: { name: "命理推演", english: "LIFE PATTERNS", description: "把出生信息转译为可阅读的传统文化结构。" },
  naming: { name: "姓名与关系", english: "NAMES & BONDS", description: "从用字、笔画与双人信息观察名字和关系。" },
  symbols: { name: "卦象与梦境", english: "SIGNS & DREAMS", description: "记录问题与感受，用卦象和意象整理当下。" },
  space: { name: "居住空间", english: "LIVING SYSTEMS", description: "从户型、坐向与年代理解居住环境。" },
  features: { name: "形相观察", english: "FORM OBSERVATION", description: "以图像辅助记录传统手相与面相观察点。" }
};

const RESOURCE_ROOT = "https://chinesefengshui.net/upload/images/resource/";
const TOOLS = [
  {
    id: "ziwei", name: "紫微斗数", english: "ZIWEI DOU SHU", category: "mingli", icon: "tool-ziweidoushu.svg", method: "星曜规则", formType: "birth",
    summary: "以十二宫位与星曜组合，阅读传统命盘结构。",
    description: "将出生时间转换为宫位与星曜分布，逐层展示排盘依据，而不是只给一句结论。",
    result: { title: "命宫结构 · 演示解读", reading: "示例命盘强调自我驱动与长期积累，适合把复杂目标拆成可持续的阶段计划。", points: ["先确认出生历法与时间精度", "宫位结果关联对应星曜依据", "不将性格描述用于确定性预测"] }
  },
  {
    id: "bazi", name: "四柱八字", english: "FOUR PILLARS", category: "mingli", icon: "tool-bazisuanming.svg", method: "干支规则", formType: "birth",
    summary: "拆解年月日时四柱，呈现五行与干支关系。",
    description: "以可校验的干支表和五行规则完成排盘，再用清晰语言解释传统命理中的关系结构。",
    result: { title: "四柱结构 · 演示解读", reading: "当前示例的木火关系较为突出，可作为了解传统五行平衡概念的入口。", points: ["年柱、月柱分别展示换算依据", "五行强弱仅表示规则计算结果", "缺失时间时暂停时柱相关判断"] }
  },
  {
    id: "qiming", name: "八字起名", english: "NAME DESIGN", category: "naming", icon: "tool-baziqiming.svg", method: "用字生成", formType: "naming",
    summary: "结合姓氏、期望与出生信息，生成有依据的用字方案。",
    description: "把音律、字义、使用场景和传统规则放在同一筛选流程里，每个候选名都能回看推荐理由。",
    result: { title: "候选用字 · 知远", reading: "“知远”取见识与长远之意，读音舒缓，适合作为候选方向继续筛选。", points: ["展示字义、读音与常用搭配", "区分语言审美与传统规则评分", "最终选择保留人工确认环节"] }
  },
  {
    id: "hehun", name: "八字合婚", english: "RELATIONSHIP", category: "naming", icon: "tool-bazihehun.svg", method: "双人关系", formType: "match",
    summary: "比较两组干支结构，讨论差异与相处提示。",
    description: "不替关系打分定终身，而是把传统合婚规则转译成可供双方讨论的观察维度。",
    result: { title: "关系观察 · 演示解读", reading: "两组示例信息呈现互补与差异并存，可优先讨论生活节奏和决策方式。", points: ["分别呈现两人的排盘输入", "不把匹配度作为关系唯一依据", "建议仅用于沟通与自我观察"] }
  },
  {
    id: "meihua", name: "梅花易数", english: "PLUM BLOSSOM", category: "symbols", icon: "tool-meihuayishu.svg", method: "起卦推演", formType: "inquiry",
    summary: "记录一个问题，通过时间或数字生成卦象。",
    description: "保留起卦输入、卦象变化和体用关系，让传统推演成为一条可以回看的思考路径。",
    result: { title: "卦象提示 · 演示解读", reading: "示例卦象可理解为先整理条件、再逐步行动，适合把问题拆成可验证的小步骤。", points: ["保留起卦方式与原始问题", "展示本卦、变卦之间的关系", "输出为思考提示而非事件预言"] }
  },
  {
    id: "huxing", name: "户型图风水", english: "ZHAIJING SPACE", category: "space", icon: "tool-huxingtucefengshui.svg", method: "图像 + 规则", formType: "floorplan",
    summary: "识别房间、校准坐向，生成可复核的空间建议。",
    description: "这是观象平台中的“宅镜”工具：多模态识别负责提取候选空间，人工确认方位，规则引擎生成解释。",
    result: { title: "空间结构 · 演示解读", reading: "示例户型轮廓与主要动线清晰，优先确认入户视线与厨房门位。", points: ["房间与门窗均可人工校准", "每条建议关联规则 ID", "不将传统风水表述为科学定论"] }
  },
  {
    id: "zhaixiang", name: "宅向推生年", english: "HOUSE DIRECTION", category: "space", icon: "tool-zhaixiangtuishengnian.svg", method: "方位计算", formType: "direction",
    summary: "从住宅坐向与出生年份观察传统宅命关系。",
    description: "把方位输入和年份计算拆开呈现，清楚说明传统规则如何得到对应结果。",
    result: { title: "宅向关系 · 演示解读", reading: "当前坐向与示例年份已建立规则映射，可继续查看各空间的适用条件。", points: ["坐向由用户明确选择", "年份仅参与指定传统规则", "结果不替代实际居住条件评估"] }
  },
  {
    id: "chenggu", name: "称骨算命", english: "WEIGHT OF LIFE", category: "mingli", icon: "tool-chenggusuanming.svg", method: "数值查表", formType: "birth",
    summary: "按传统数值表换算出生信息，解释计算过程。",
    description: "完整展示年月日时对应数值及求和过程，适合演示确定性规则与传统文本如何连接。",
    result: { title: "称骨数值 · 演示解读", reading: "示例数值已完成查表，对应文本可作为一种传统文化阅读材料。", points: ["每个分项数值均可复算", "原始表格与解释文本分离", "不以数值推断现实人生走向"] }
  },
  {
    id: "xingming", name: "姓名五格", english: "NAME GRID", category: "naming", icon: "tool-xingmingwuge.svg", method: "笔画规则", formType: "name",
    summary: "拆解五格与笔画关系，检查姓名的传统结构。",
    description: "明确采用的字形与笔画口径，逐格展示计算，让姓名分析不再是一个不可见的分数。",
    result: { title: "五格结构 · 演示解读", reading: "示例姓名的天格、人格、地格已按统一笔画口径计算，可逐格查看。", points: ["标注繁简字形与笔画口径", "每格显示公式和对应数值", "同时提供读音与日常使用提示"] }
  },
  {
    id: "shouxiang", name: "中国手相", english: "PALM OBSERVATION", category: "features", icon: "tool-shouxiangshu.svg", method: "图像辅助", formType: "image",
    summary: "辅助标记掌纹观察点，解释传统手相术语。",
    description: "图像只用于定位可见线条与区域，低置信内容交由用户确认，不推断敏感属性或现实命运。",
    result: { title: "掌纹观察 · 演示解读", reading: "示例图像已标记三条主要掌纹，可逐条查看传统称谓和图像位置。", points: ["观察点与原始图像一一对应", "低置信线条必须人工确认", "不推断健康、财富或人生事件"] }
  },
  {
    id: "mianxiang", name: "相面", english: "FACE OBSERVATION", category: "features", icon: "tool-mianxiangshu.svg", method: "图像辅助", formType: "image",
    summary: "定位传统面相观察区域，提供文化术语说明。",
    description: "以文化研究为目的标注面部区域，不做身份识别、性格判定或敏感属性推断。",
    result: { title: "面部区域 · 演示解读", reading: "示例已标注传统三停区域，可查看各区域的文化背景与术语来源。", points: ["只做区域定位与术语解释", "不识别身份或评价美丑", "不推断性格、健康和未来"] }
  },
  {
    id: "jiemeng", name: "周公解梦", english: "DREAM ATLAS", category: "symbols", icon: "tool-zhougongjiemeng.svg", method: "语义检索", formType: "dream",
    summary: "从梦境意象与情绪出发，找到可讨论的线索。",
    description: "先提取梦中的人物、场景和感受，再检索传统意象，避免只凭一个关键词武断解释。",
    result: { title: "梦境意象 · 水与长廊", reading: "水与长廊在传统意象中常与变化和过渡相关，也可结合你醒来时的平静感受继续记录。", points: ["同时考虑场景、情绪与近期经历", "传统释义与个人联想分开呈现", "不将梦境解释为确定事件预兆"] }
  },
  {
    id: "qizheng", name: "七政四余", english: "QIZHENG SIYU", category: "mingli", icon: "tool-qizhengsiyu.svg", method: "星历规则", formType: "birth",
    summary: "以传统星历结构观察七政与四余的位置关系。",
    description: "把星体位置、宫位和计算来源组织成清晰盘面，展示古代天文与命理规则的连接。",
    result: { title: "星历盘面 · 演示解读", reading: "示例盘面已生成七政四余位置索引，可逐项追溯对应的星历数据。", points: ["区分星历数据与传统解释", "盘面元素支持逐项追溯", "缺少精确时间时明确提示误差"] }
  },
  {
    id: "heluo", name: "河洛理数", english: "HE LUO NUMEROLOGY", category: "mingli", icon: "tool-heluo-numerology.svg", method: "河洛数序", formType: "birth",
    summary: "将出生信息转换为河洛数序与卦理结构。",
    description: "逐步展示干支转数、天地数与卦象的形成过程，让复杂数序变得可以检查。",
    result: { title: "河洛数序 · 演示解读", reading: "示例干支已转换为数序，并生成对应卦理索引，可查看每一步换算。", points: ["干支转数过程完整展开", "天地数与卦象分别说明", "传统文本仅作文化研究参考"] }
  }
].map((tool) => ({ ...tool, icon: RESOURCE_ROOT + tool.icon }));

const KNOWLEDGE_CATEGORIES = {
  basics: { name: "风水基础", english: "FENG SHUI BASICS", description: "从气、五行与八卦出发，建立理解环境的共同语言。" },
  space: { name: "居住空间", english: "LIVING SPACE", description: "户型、宅向、罗盘与布局，把传统规则落到真实住所。" },
  mingli: { name: "命理入门", english: "LIFE PATTERNS", description: "八字、紫微与七政四余的基础概念与排盘边界。" },
  symbols: { name: "卦象与梦境", english: "SIGNS & DREAMS", description: "梅花易数的起卦思路，以及记录与解读梦境的方法。" },
  features: { name: "形相文化", english: "FORM OBSERVATION", description: "手相与面相的文化术语、观察点与使用边界。" }
};

const ARTICLES = [
  {
    id: "k-qi", title: "什么是风水：从「气」的流动开始", english: "WHERE FENG SHUI BEGINS",
    category: "basics", icon: "tool-bazisuanming.svg", difficulty: "入门", readTime: "6 分钟",
    relatedTool: "huxing",
    summary: "风水讨论的是环境与人的关系，核心是「气」如何在空间中流动与停留。",
    content: [
      { heading: "一、风水在谈什么", paragraphs: ["风水，字面是「风」与「水」，但它真正关心的是环境如何影响人的状态。古人观察到，同样一间屋子，采光、通风、动线和周边环境不同，人在里面的感受会有明显差别，于是把这些观察整理成一套关于「气」的语言。", "这里的「气」不是某种神秘能量，而是对环境综合体验的概括：空气是否流通、光线是否舒适、动线是否顺畅、视觉是否安定。理解这一点，就不会把风水简化成一句「吉凶」，而是把它当作一种空间观察的方法。"] },
      { heading: "二、先学会看三个基本问题", paragraphs: ["进入一个空间，可以先问三个问题：气从哪里来（门窗、采光与入口）、气如何走（动线与过道）、气在哪里停（主要的停留区域，如客厅与卧室）。这三个问题能覆盖大部分基础判断，也能避免被零散的摆件说法带偏。", "例如入户门正对阳台，传统说法叫「穿堂」，本质讨论的是气流过快、空间缺少停留感。解决思路也不是贴一张符，而是用柜体、绿植或软装形成柔性过渡，让动线更舒缓。"] },
      { heading: "三、保持分寸", paragraphs: ["风水描述的是倾向，不是判决。同一个布局，不同的生活习惯、家庭结构和采光条件会得出完全不同的感受。因此所有结论都应回到「是否让这个空间里的人更舒服」，而不是脱离现实的教条。"] }
    ]
  },
  {
    id: "k-wuxing", title: "五行入门：木火土金水如何进入空间", english: "THE FIVE ELEMENTS",
    category: "basics", icon: "tool-chenggusuanming.svg", difficulty: "入门", readTime: "7 分钟",
    relatedTool: "bazi",
    summary: "五行是一套关系语言，不是五种物质；在空间里，它帮助我们理解材质、色彩与功能的搭配。",
    content: [
      { heading: "一、五行不是五种材料", paragraphs: ["木、火、土、金、水，常被误解为五种具体物质。更准确地说，它们是古人对事物运动状态的五种概括：木是生发与伸展，火是向上与热烈，土是承载与转化，金是收敛与秩序，水是向下与流动。", "在空间里谈五行，不是为了凑齐五种颜色，而是观察这些「状态」是否平衡。比如一个房间全是深色木质、光线又弱，可能偏「滞」；加入浅色、留白和更好的采光，就是在调整这种状态，而不是机械地补某种元素。"] },
      { heading: "二、生克是关系，不是命令", paragraphs: ["五行之间有「生」与「克」的关系，描述的是互相滋养和互相制约。木生火、火生土……是一种链条；木克土、土克水……是另一种平衡关系。它们的意义在于提醒我们：环境中的元素不是孤立的，一个变化会牵动其他。", "运用时要避免把生克当成必须执行的公式。一个空间是否需要补「水」，应该看它的实际感受（是否过于干燥、紧绷），而不是看一张固定的对照表。"] },
      { heading: "三、把五行用在选择上", paragraphs: ["更实用的做法，是把五行当作材质与色彩的提示：想要安静沉稳，可以偏向土与水的质感；想要明亮有活力，可以引入木与火的元素。关键是整体协调，而不是逐项打勾。"] }
    ]
  },
  {
    id: "k-bagua", title: "八卦与方位：一张图看懂八个方向", english: "TRIGRAMS & DIRECTIONS",
    category: "basics", icon: "tool-meihuayishu.svg", difficulty: "入门", readTime: "8 分钟",
    relatedTool: "zhaixiang",
    summary: "八卦把空间分成八个方向，每个方向对应一组意象，是风水与卦象共同的方位语言。",
    content: [
      { heading: "一、八卦是什么", paragraphs: ["八卦由三条阴阳爻组合而成，共有八种基本图形，对应天、地、雷、风、水、火、山、泽等自然意象。在风水中，它们被用来标记八个方位，形成一张「方位地图」。", "理解八卦不需要先背熟所有象征，先知道它是一套「分区系统」就够了：把一个平面分成八个方向，每个方向有自己的传统含义，再结合实际使用场景去讨论。"] },
      { heading: "二、方位不是凭空定的", paragraphs: ["使用八卦方位，第一步是确定「朝向」。住宅的朝向通常以主要采光面或入户方位为参考，不同流派口径略有差异，因此务必先说明采用的是哪种定义，再去对应方位。", "这也是为什么「宅向」需要用户明确输入，而不是由模型猜测。方向一旦偏 45 度，对应的卦位就完全不同，结论也就失去了依据。"] },
      { heading: "三、方位与生活功能", paragraphs: ["把八卦方位和房间功能联系起来看，会比单独讨论某个方位「吉不吉」更有意义。例如安静的休息区域更适合稳定、内敛的方位特质，而活动频繁的公共区域可以容纳更开放的意象。最终仍以居住者的实际使用感受为准。"] }
    ]
  },
  {
    id: "k-luopan", title: "罗盘怎么看：圈层、指针与使用边界", english: "READING THE COMPASS",
    category: "space", icon: "tool-zhaixiangtuishengnian.svg", difficulty: "进阶", readTime: "9 分钟",
    relatedTool: "zhaixiang",
    summary: "罗盘是方位测量工具，圈层越多不代表越准；关键是明确测量口径、排除干扰并说明边界。",
    content: [
      { heading: "一、罗盘的基本结构", paragraphs: ["罗盘的核心是一根指向磁北的指针，外圈叠加了若干圈层，分别对应八卦、二十四山、天干地支等不同方位系统。圈层越多，能表达的传统信息越细，但也越容易让人误以为「更准」。", "对于初学者，真正重要的是指针读数和所采用的方位体系。一个清晰的 24 山方位，比一堆看不懂的圈层更有用。"] },
      { heading: "二、测量时容易出错的地方", paragraphs: ["现代建筑里钢筋、家电和金属结构都会干扰磁针，在室内中心测量往往误差较大。更可靠的做法是在开阔位置多次测量、取稳定读数，并注明测量条件。", "此外，磁北与正北（地理北）之间存在磁偏角，不同地区数值不同。若要与地图或建筑图纸对应，需要说明是否做了磁偏角修正，避免两套坐标混用。"] },
      { heading: "三、工具能做什么，不能做什么", paragraphs: ["罗盘或电子方位工具能给出一个读数，但它不能判断这个方位「好不好」。好与不好取决于房型、采光、周边环境和居住者需求。把读数当作输入，再结合其他信息讨论，才是负责任的用法。"] }
    ]
  },
  {
    id: "k-huxing", title: "户型风水入门：动线、采光与功能分区", english: "FLOOR PLAN BASICS",
    category: "space", icon: "tool-huxingtucefengshui.svg", difficulty: "入门", readTime: "8 分钟",
    relatedTool: "huxing",
    summary: "看户型不必先找「财位」，先看动线是否顺畅、采光是否充分、功能分区是否合理。",
    content: [
      { heading: "一、先看整体，再看细节", paragraphs: ["拿到一张户型图，很多人会立刻寻找「财位」或某个方位的摆件位置。更稳妥的顺序是先看整体：入户后的动线是否清晰，主要活动区与休息区是否分开，采光面是否充足，厨房、卫生间等湿区与卧室的关系是否合理。", "这些基础问题决定了居住体验的下限。只有整体结构清楚，具体的方位建议才有意义。"] },
      { heading: "二、动线是房子的「血管」", paragraphs: ["动线指人在屋子里移动的路径。好的动线简洁、不交叉、不绕远：从入户到厨房、从客厅到卧室、从卧室到卫生间，都应该顺畅。动线混乱的房子，即使方位再好，住起来也会觉得别扭。", "传统风水中「穿堂」「门冲」等说法，很多都可以还原为动线问题——气流或视线过于直接，缺少缓冲。解决的思路也基本一致：用柜体、隔断或家具布置形成过渡。"] },
      { heading: "三、让工具帮你确认，而不是替你决定", paragraphs: ["户型工具可以辅助识别房间、门窗和大致方位，但识别结果需要人工核对。承重墙的改动、实际采光、周边遮挡等信息，工具无法从一张图完全获得。把工具输出当作「需要确认的清单」，比当作「最终结论」更可靠。"] }
    ]
  },
  {
    id: "k-zhaixiang", title: "宅向与出生年份：传统宅命关系怎么读", english: "HOUSE DIRECTION & BIRTH YEAR",
    category: "space", icon: "tool-zhaixiangtuishengnian.svg", difficulty: "进阶", readTime: "7 分钟",
    relatedTool: "zhaixiang",
    summary: "宅命关系把住宅坐向与出生年份对应起来，是一种传统分类框架，适合作为参考而非硬性取舍依据。",
    content: [
      { heading: "一、宅命关系在讨论什么", paragraphs: ["传统风水学中，有一种把住宅坐向（宅卦）与出生年份（命卦）对应起来的方法，用来判断人与住所的「匹配」倾向。它本质是一套分类系统：先按年份把人分到若干组，再看这些组与不同坐向的住宅如何对应。", "这种方法的好处是结构清晰、可以复算；局限是它只用到了年份和方位两个变量，无法反映真实居住条件的复杂差异。"] },
      { heading: "二、计算时要注意年份交界", paragraphs: ["命卦通常以立春作为年份分界，而不是公历 1 月 1 日。出生在年初的人，需要确认是按公历年份还是按立春后的年份计算，否则会被分到错误的组。", "这也是工具应该把计算过程展示出来的原因——每一步换算都可以核对，用户能看到结果是怎么来的，而不是只拿到一个分数。"] },
      { heading: "三、作为参考，而非判决", paragraphs: ["宅命关系提供的是一种「倾向」，不能单独决定一套房子适不适合。实际的采光、噪音、通勤、户型和预算，往往比方位匹配更重要。把它当作众多参考因素之一，才是合理的使用方式。"] }
    ]
  },
  {
    id: "k-bazi", title: "八字入门：四柱、五行与时间精度", english: "FOUR PILLARS BASICS",
    category: "mingli", icon: "tool-bazisuanming.svg", difficulty: "入门", readTime: "8 分钟",
    relatedTool: "bazi",
    summary: "八字把出生时间转成四柱干支，关键是先确认时间精度，再谈五行强弱与结构。",
    content: [
      { heading: "一、四柱是什么", paragraphs: ["八字，正式名称是「四柱」，把出生的年、月、日、时分别用一组天干地支表示，一共八个字。年柱看大的周期，月柱看季节，日柱常作为核心，时柱补充细节。", "它的价值不在于「算准人生」，而在于提供了一套把时间信息结构化的语言。同样的出生时间，在这套系统里有确定的换算结果，可以核对、可以复算。"] },
      { heading: "二、时间精度是第一道关", paragraphs: ["八字对出生时间很敏感，尤其是时柱。一个小时的差异就可能改变时柱，进而影响整体结构。因此使用八字工具前，最重要的是确认时间是否准确。", "如果只能记得「大约早上九点」，就应该把它标注为不确定，而不是随手填一个值再把结果当成精确结论。好的工具会区分「核实的时间」和「演示输入」。"] },
      { heading: "三、读结构，不读判决", paragraphs: ["八字解读常被简化成「五行缺什么补什么」，但实际要复杂得多：五行有强弱、有生克、有季节背景。更有意义的阅读方式是看整体结构的倾向，以及这些倾向在传统文化语境下的含义，而不是把它当成对现实的预测。"] }
    ]
  },
  {
    id: "k-ziwei", title: "紫微斗数入门：十二宫位与星曜组合", english: "ZIWEI DOU SHU BASICS",
    category: "mingli", icon: "tool-ziweidoushu.svg", difficulty: "进阶", readTime: "9 分钟",
    relatedTool: "ziwei",
    summary: "紫微斗数以十二宫位为骨架，星曜为内容，重点是理解盘面结构，而不是背诵单颗星的吉凶。",
    content: [
      { heading: "一、命盘的基本骨架", paragraphs: ["紫微斗数的核心是一张命盘，由十二个宫位组成：命宫、兄弟、夫妻、子女、财帛、疾厄、迁移、交友、事业、田宅、福德、父母。每个宫位对应人生的一个领域。", "理解紫微斗数，第一步是看懂这十二个宫位分别在讨论什么，而不是急着看星曜吉凶。宫位是骨架，星曜是填充进去的内容。"] },
      { heading: "二、星曜要放在组合里看", paragraphs: ["命盘中分布着十余颗主星和众多辅星，每颗星都有传统象征。但单颗星的含义很有限，真正的信息来自星曜之间的组合、落宫位置以及它们与宫位的呼应。", "这也是为什么「某颗星落在某宫就一定怎样」的说法不可靠。脱离整体盘面的单条断语，容易把一个复杂结构压扁成一句话。"] },
      { heading: "三、排盘准确是前提", paragraphs: ["紫微斗数排盘依赖准确的出生时间和所采用的历法体系（如是否使用真太阳时、闰月如何处理）。这些口径必须明确，否则盘面本身就不可靠，后续解读也就失去了基础。工具的责任，是把这些假设展示出来。"] }
    ]
  },
  {
    id: "k-meihua", title: "梅花易数入门：起卦、体用与思考路径", english: "PLUM BLOSSOM BASICS",
    category: "symbols", icon: "tool-meihuayishu.svg", difficulty: "入门", readTime: "7 分钟",
    relatedTool: "meihua",
    summary: "梅花易数从一个问题或一组数字起卦，更适合作为整理思路的方法，而非预测事件的工具。",
    content: [
      { heading: "一、起卦的几种方式", paragraphs: ["梅花易数的特点是起卦灵活：可以按时间起卦，也可以用数字、声音或方位起卦。它不要求复杂的排盘，而是从当下选取一组信息，转换成卦象。", "正因为灵活，起卦的「输入」必须被完整记录。是用什么数字、什么时间起的卦，直接决定了结果，事后无法追溯的起卦过程，结论也就无从核对。"] },
      { heading: "二、体用关系是解读主线", paragraphs: ["梅花易数的解读，核心是「体」与「用」的关系：体代表主体或自身，用代表所问之事或外部因素。通过本卦、互卦、变卦之间的生克关系，来讨论事情的发展倾向。", "这套方法的长处是逻辑链条清晰：输入→起卦→体用→变化，每一步都能回看。把它当作一种结构化思考工具，比当作事件预言更合适。"] },
      { heading: "三、作为思考的镜子", paragraphs: ["梅花易数最有价值的用法，是帮你把一个模糊的问题拆开：我到底在问什么、目前的条件是什么、可能的变化在哪里。它给出的不是答案，而是一个重新审视问题的角度。"] }
    ]
  },
  {
    id: "k-jiemeng", title: "解梦入门：意象、情绪与记录方法", english: "DREAM INTERPRETATION BASICS",
    category: "symbols", icon: "tool-zhougongjiemeng.svg", difficulty: "入门", readTime: "6 分钟",
    relatedTool: "jiemeng",
    summary: "解梦不应只抓一个关键词；场景、情绪和近期经历，比传统释义本身更重要。",
    content: [
      { heading: "一、先记录，再解读", paragraphs: ["梦的内容往往醒来后很快模糊，因此解梦的第一步不是查释义，而是尽快记录：梦见了谁、在哪里、发生了什么、醒来时是什么感受。记录得越具体，后面的解读越有依据。", "传统周公解梦擅长整理意象，但如果脱离了你的具体场景和情绪，只凭一个关键词去查，很容易得到泛泛而谈、甚至相反的解释。"] },
      { heading: "二、情绪是重要线索", paragraphs: ["同样是梦见水，在平静的湖面和在湍急的河流中，感受完全不同。情绪是解梦时非常重要的线索，它往往比具体的物件更能反映你近期的状态。", "一个好的解梦工具，会同时考虑场景、情绪和你近期的经历，而不是把所有「梦见水」都归到同一个解释里。"] },
      { heading: "三、区分传统意象与个人联想", paragraphs: ["同一个意象，在传统文化里有约定俗成的说法，对你个人也可能有特殊含义——比如某座房子是你童年的住所。负责任的解读会把这两层分开呈现，让你自己判断哪一层更贴近真实感受，而不是替你下结论。"] }
    ]
  },
  {
    id: "k-shouxiang", title: "手相入门：三条主线与观察边界", english: "PALMISTRY BASICS",
    category: "features", icon: "tool-shouxiangshu.svg", difficulty: "入门", readTime: "7 分钟",
    relatedTool: "shouxiang",
    summary: "手相讨论的是可见的掌纹与区域，观察要先固定照片条件；它不预测健康、寿命或财富。",
    content: [
      { heading: "一、先看哪几条线", paragraphs: ["传统手相最常讨论的是三条主线：生命线、智慧线、感情线，此外还有事业线等辅线。入门阶段，先把这三条主线的位置和走向看清楚，比记忆大量细碎纹型更重要。", "但要注意，「线的长短」与「寿命长短」之间并没有科学依据。手相描述的是传统象征，不能用来推断健康或寿命。"] },
      { heading: "二、照片条件会改变结果", paragraphs: ["线上工具分析手相，结果高度依赖照片质量。手掌要在均匀自然光下完全摊开，镜头与掌心大致平行，画面同时保留指根和腕横纹。强光、美颜、锐化都可能让浅纹消失或制造假线条。", "如果识别框偏离掌面，或主线标错了位置，先不要解读，应该重新拍摄。一个负责任的工具会提示你确认识别结果，而不是直接给出结论。"] },
      { heading: "三、文化研究，而非判断", paragraphs: ["手相在传统文化中有一套丰富的术语体系，值得作为文化现象了解。但它不能取代医疗、心理或任何专业判断。涉及健康疑虑时，应咨询专业医生，而不是依赖掌纹解读。"] }
    ]
  },
  {
    id: "k-mianxiang", title: "相面入门：三停、五官与文化术语", english: "FACE READING BASICS",
    category: "features", icon: "tool-mianxiangshu.svg", difficulty: "入门", readTime: "6 分钟",
    relatedTool: "mianxiang",
    summary: "相面以面部区域为文化研究对象，只做术语说明与区域定位，不评价美丑、不推断性格或未来。",
    content: [
      { heading: "一、三停是什么", paragraphs: ["相面常把面部纵向分为三停：上停（发际到眉）、中停（眉到鼻底）、下停（鼻底到下巴），用于观察面部比例的传统框架。此外还有五官、十二宫等分区方式。", "这些分区是文化研究中的观察坐标，帮助讨论传统术语时有所指。它们不是评判一个人外貌好坏的标准。"] },
      { heading: "二、工具能做什么", paragraphs: ["图像辅助的相面工具，可以定位面部区域并标注传统术语的位置，帮你了解「三停」「五官」分别指哪里。这是一种文化科普，不是身份识别，也不是性格分析。", "好的工具会明确说明：它不识别身份、不评价美丑、不推断性格或健康。如果一个工具声称能从照片判断你的性格或命运，那就超出了合理边界。"] },
      { heading: "三、保持文化与现实的距离", paragraphs: ["传统相面文献是了解中国文化的一扇窗，但其中很多说法形成于特定的历史与社会背景。阅读时把它当作文化材料，而不是对现实人的判断，才能既尊重传统，又不被其束缚。"] }
    ]
  }
].map((article) => ({ ...article, icon: RESOURCE_ROOT + article.icon }));

const DIRECTIONS = {
  a: {
    key: "a", number: "01", letter: "A", name: "东方留白 · 原木", english: "MODERN ORIENTAL · NATURAL WOOD",
    summary: "以米纸留白、胡桃木色与宋体铺陈完整的风水知识体系，再延展到十四种传统方法，用目录式排版建立温和、可久读的文化平台。",
    fit: "知识体系与服务扩展最均衡",
    tags: ["原木质感", "知识目录", "留白长读"],
    strength: "暖木色与衬线字既有居住感，也能承接入门科普、文化长文与工具入口。",
    caution: "木色较重时需保持大面积留白，避免整页变成深色木纹堆叠。",
    swatches: ["#f7f2e7", "#8a5c37", "#4a3a2b"]
  },
  b: {
    key: "b", number: "02", letter: "B", name: "墨线测绘", english: "INTERPRETATION ENGINE",
    summary: "先建立可追溯的知识与规则体系，再把十四种方法组织成规则与模型协作系统，以墨绿、黄铜和精密网格强调工程能力。",
    fit: "知识严谨度与技术能力最突出",
    tags: ["知识矩阵", "深色系统", "规则可视"],
    strength: "适合展示知识条目、规则计算、图像识别和结果追溯如何复用同一套可检查系统。",
    caution: "需要保留清晰的文章标题与用户引导，避免普通用户只看到技术术语。",
    swatches: ["#0e1715", "#d0a45f", "#7fae9b"]
  },
  c: {
    key: "c", number: "03", letter: "C", name: "栖居杂志", english: "EVERYDAY CURIOSITY",
    summary: "从生活场景出发，用可读的入门指南建立信任，再延展到起名、关系、梦境与居家工具，用鼠尾草绿与陶土色降低理解门槛。",
    fit: "知识亲和力与场景转化最强",
    tags: ["生活指南", "轻量友好", "温柔解读"],
    strength: "让用户先从一篇指南进入、理解背景，再走到相应工具，适合展示产品思维与用户引导。",
    caution: "需要保留规则依据与技术说明，避免过度生活化后削弱知识的专业可信度。",
    swatches: ["#f5f2ea", "#4e6f5e", "#bd7356"]
  }
};

const PROJECT = {
  id: "ZJ-2026-001",
  name: "滨江公寓 · 三室两厅",
  fileName: "滨江公寓_108㎡.png",
  area: "108 m²",
  floor: "12 / 28 层",
  facing: "坐北朝南",
  planType: "南北通透",
  model: "户型识别演示模型"
};

const ROOMS = {
  living: {
    name: "客厅 / 餐厅",
    short: "客厅",
    area: "34.6 m²",
    confidence: 96,
    status: "布局清晰",
    observation: "采光面完整，餐客动线连续；入户视线需要适当缓冲。",
    rule: "FORM-ENTRY-02",
    suggestion: "以低矮柜体或绿植形成柔性分界，避免阻断自然采光。"
  },
  master: {
    name: "主卧",
    short: "主卧",
    area: "18.2 m²",
    confidence: 94,
    status: "方位可用",
    observation: "房间轮廓规整，床位可避开卧室门直冲。",
    rule: "REST-BED-01",
    suggestion: "床头靠实墙布置，保留床侧通行距离。"
  },
  bedroom: {
    name: "次卧",
    short: "次卧",
    area: "12.8 m²",
    confidence: 91,
    status: "识别待确认",
    observation: "当前按次卧识别，也可根据实际用途切换为书房。",
    rule: "SPACE-USE-03",
    suggestion: "若作为书房，可结合文昌位规则重新计算。"
  },
  kitchen: {
    name: "厨房",
    short: "厨房",
    area: "8.4 m²",
    confidence: 89,
    status: "关注门位",
    observation: "厨房入口与餐厅联系紧密，灶台位置需要人工确认。",
    rule: "FIRE-STOVE-04",
    suggestion: "补充灶台位置后，再生成与水槽关系的判断。"
  },
  bath: {
    name: "卫生间",
    short: "卫生间",
    area: "5.6 m²",
    confidence: 87,
    status: "关注通风",
    observation: "空间位置已识别，窗户与排风条件尚未确认。",
    rule: "WET-VENT-02",
    suggestion: "优先补充通风信息，不直接给出吉凶结论。"
  }
};

const MOCK_REPORT = {
  score: 82,
  level: "格局稳健，局部可优化",
  summary: "户型轮廓与主要动线清晰。优先确认入户视线和厨房门位，再讨论具体摆件或方位建议。",
  priorities: [
    { id: "FORM-ENTRY-02", title: "入户视线较为直接", level: "优先建议", room: "客厅", action: "用半高柜或绿植形成缓冲，保留采光与通行。" },
    { id: "FIRE-STOVE-04", title: "灶台位置尚未确认", level: "补充信息", room: "厨房", action: "标出灶台与水槽后，再评估厨房内部关系。" },
    { id: "REST-BED-01", title: "主卧具备良好布置条件", level: "现有优势", room: "主卧", action: "维持床头靠实墙与床侧通畅，避免过度改造。" }
  ]
};
