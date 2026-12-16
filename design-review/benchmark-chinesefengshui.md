# 甲 · 堪舆图志 对照基准差距分析

> 基准站：**chinesefengshui.net**（Chinese Feng Shui Online Calculation Tool）
> 状态：**已由负责人确认**（2026-12-16）为甲方向的对照基准。判定过程见 [reference-site-find.md](./reference-site-find.md)。
> 本文只做差距分析与最小修订建议，**不改旧仓库、不写业务代码、不重写规范**。
> 拆解方法：抓取页面 HTML 结构 + 前端脚本（`calculation.js v2.8.2`）+ 桌面/移动端截图，逐项对照 `spec/01-ia.md`、`spec/02-home.md`、`spec/03-tool-bazi.md`。

---

## 0. 一句话结论

基准是**「一个表单 + 一段 AI 解读 + 按次付费」的内容型 SEO 站**；甲是**「一张图版 + 一张换算表 + 一段边界」的工具型图解站**。
两者的首页叙事、工具页字段、结果结构、可信度位置几乎逐项相反，**可吸收的是它的排版节奏与工具可达性，不可吸收的是它的产品模型与内容密度**。
真正需要动的规范只有 4 处，其余为"已知差异、不必跟"。

---

## 1. 基准逐页拆解

### 1.1 首页（`/`）

区块顺序（实测，自上而下）：

| # | 区块 | 内容 | 备注 |
|---|---|---|---|
| 1 | `fs-hero` | 小标签 `Chinese Feng Shui Online Calculation Tool` + H1 `Verified Feng Shui calculations before AI interpretation` + 2 段副文 + 双 CTA（Explore Tools / Chinese Feng Shui Knowledge）+ 右侧八卦圆盘图（8 个印章式圆点 + 阴阳鱼） | 图版是**装饰性**的，不可点、无刻度、无编号；无数据 |
| 2 | `Verified signals…` | 三列大卡：`BaZi timing` / `Life decisions` / `Traceable AI`，每卡 = 小图版 + 标签 + H3 问句 + 2 行说明 + 关键词行 | **按"我想问什么"组织**，不是按品类 |
| 3 | `#home-tools` 14 Professional Tools | 指标 `3 Core systems / 14 Professional tools` + **14 个左右交替大行卡**（图版｜名称+英文副标+一句+Get started） | 一屏一行，纵向极长；不是网格 |
| 4 | `Why Choose Us?` | 2×2 四块：9 Calculation Engines / Deterministic Precision / AI-Powered Interpretation / 14 Tools | 可信度主张全在这一屏文字里 |
| 5 | `How We Differ from Ordinary AI Tools` | **两列对比表 4 行**：Ordinary AI Tools vs Our Platform | 最便宜有效的可信度组件 |
| 6 | 页脚 | logo + 一排站群外链（tide/bottleneck/egfr/mouse-sensitivity/hotel-corporate-codes/aitextdetector/history-timeline/dokeyai/aitoolcenter） | 内页页脚另有 About/Privacy/Terms/Refund |

首页**没有**：知识文章区块、术语/图例、价格区块、FAQ、用户评价、案例。
→ 对比甲首页：甲多出「图说」「图例」「方法三条」，少一排"全量工具"。

### 1.2 工具列表（`/tools` 不存在）

基准**没有独立工具列表页**。工具只能从两处到达：

1. 顶部导航 `Chinese Feng Shui Calculation Tools` **下拉**，分 4 组 14 项（实测组名与归属）：

| 组 | 项数 | 工具 |
|---|---|---|
| Chinese Feng Shui Calculation Tools | 2 | House Layout 户型图风水、House Orientation 宅向推生年 |
| Birthdate Fortune-Telling Tool | 4 | Birthdate Fortune（八字）、Name Generator、Marriage Compatibility、Bone Weight |
| Chinese Traditional Fortune-Telling Tools | 8 | Plum Blossom、Zi Wei、Name Numerology、Palmistry、Face Reading、Zhougong Dream、Qi Zheng Si Yu、Heluo |

2. 首页第 3 屏的 14 行长卡。

→ 差异：基准**任意页都能两级点到任一工具**（全局下拉）；甲导航只有 5 个一级项，14 项工具必须先进 `/tools` 再点一次。甲的工具可达性弱一档。

### 1.3 工具详情页（八字 / 宅向）

八字页 `/home/tools/birthdate_fortune_calculation.html`，结构自上而下：

| 区域 | 实测内容 | 与甲的差 |
|---|---|---|
| H1 + 导语 | `Birthdate Fortune Calculation` + 一段"你可以免费查询八字信息，包括命盘、运势、财富、婚姻、事业……" | 甲是「这张图在算什么」+ 状态徽标 |
| Calculation Information（表单卡） | **仅 2 个字段**：`birthday`（日期选择器，提示语要求"精确到小时"）、`sex`（下拉）；一句提示 `Please select the Gregorian (solar) calendar…`；一个实心按钮 `START CALCULATION` | 甲有 5 个字段（日期/时间/性别/历法/真太阳时）+ 口径提示行 |
| Calculation Results（结果卡） | 空态是**一个小罗盘图标 + 一句占位**；登录后按次消耗额度，结果由 AI 生成文本 | 甲是图版 + 8 字段表 + 换算链 |
| 广告位 | `tool_after_result`（180px）插在结果卡正下方 | 甲无广告 |
| Discover more | 3 条站群/关联外链（Astrology / Read Classics） | 甲是"相关图说 2 + 工具 2" |
| 正文 | "什么是这个工具 / 使用步骤 Step 1–4 / 为什么用它 / FAQ 3 问"的 **SEO 长文** | 甲把知识放 `/knowledge`，工具页只留口径 |
| 底部广告位 | `tool_bottom`（120px） | 甲无 |
| 口径类 | **没有依据、没有换算过程、没有边界、没有出处、没有版本** | 甲右栏三块是核心差异点 |

宅向页 `house_orientation_birth_year_analysis.html`：表单**只有 1 个字段** `residentialdirection`（坐向下拉），没有生年输入，但页面标题却叫 `House Orientation Birth Year Analysis` —— 字段支撑不起标题承诺。
→ 这是甲可以明确的"反例位"：**字段数量与结果字段要一一对得上，标题不承诺表单给不出的东西**。

### 1.4 价格页与账户

| 项 | 实测 | 位置 |
|---|---|---|
| 价格入口 | 顶部导航第二项 `Pricing` | 全站常驻 |
| 档位 | Free `$0/1 Calculation Times`；Starter `$1/2 次`；Popular `$5/12 次`；Pro `$12/30 次` | 4 卡并列 |
| 计费口径 | 全部标注 `No subscription, pay as you go`、`Instant quota delivery after payment`、`Ad-free browsing after any purchase` | 每卡内重复 |
| 支付 | PayPal / Alipay / Paddle | 页头一句 |
| 免费档限制 | 1 次 + **页面展示广告** | — |
| 额度显示 | 登录后头部出现 `#loginmemberquota` 次数芯片；每次提交 -1，失败退回 | 全站头部 |
| 付费墙触发点 | **提交按钮**（不是看结果时）：次数为 0 → 引导购买 | 工具页表单区 |
| 账户 | 仅 Google 登录（`/home/member/gglogin.html`） | 顶部导航 `Log in` |
| 历史 | 登录页文案 `Sign in to keep your calculation history`；脚本提示 `…check Calculation History later`；会员区路径需登录 | 账户内 |

→ 甲本期是静态站、无后端：**这一整层不存在**。风险不是"没有付费"，而是**别在 UI 上留下"次数/额度/登录后可保存"的暗示**，否则用户会等一个不存在的功能。

### 1.5 知识内容组织

| 项 | 实测 |
|---|---|
| 列表 `/home/blog/index.html` | 居中 H1（一句话）→ 广告位 → `Discover more` 外链 → **扁平文章列表**：标题 + 右侧日期 + 2–3 行摘要；**无分类、无封面、无标签、无分页** |
| 详情 `/home/blog/detail/id/1.html` | **数字 ID 路由**；居中 H1 + `Release Time 2024-05-28` + 广告 → 正文（`1. / 2. / 3.` 编号 H2）→ 1 张配图 → 2 个广告位 |
| 可信度 | **无作者、无出处、无参考、无免责、无更订、无相关文章、无 TOC** |

→ 对比甲：`/knowledge` 有 5 类 12 篇 + 时长/术语数 + 术语锚点 + 文末参考与流派块。甲在这一层**明显更强**，不需要向基准靠。

### 1.6 多语言入口

- 位置：**右上角地球图标 + 当前语言（ENGLISH）+ 下拉**，与 `Log in` 同级。
- 形态：目录式 `https://chinesefengshui.net/{en默认, zh, tw, ja, ko, pt, fr, de, es, fil, ms}`，共 11 个；`hreflang` 全量输出且整页翻译（`/ja` 的 H1、正文、导航全为日文）。
- 移动端：语言切换收进汉堡抽屉，首屏不可见。

→ 甲的定位是中文单语，本期不做。**可吸收的只有"位置习惯"**（语言/工具切换放右上、与账户同级），不吸收其站群策略。

### 1.7 移动端版式

| 页面 | 实测 |
|---|---|
| 首页 | 头部只留 logo + 汉堡；`@media (max-width:860px){.fs-hero__visual,.fs-orbit{display:none}}` —— **860px 以下直接不渲染 hero 图版**；hero 为 `min-height:calc(100dvh - nav)` 竖向居中，首屏实际只有文字 + 两个通栏按钮，上方大片留白（390×1400 截图里内容从约 y=340 才开始） |
| 工具页 | 单列：标题 + 导语 → 表单卡（字段全宽）→ 结果卡（空态罗盘）→ 广告 → Discover more |
| 价格页 | 4 张卡纵向堆叠，无横向滚动 |
| 通用 | 卡片圆角 + 极浅描边 + 纸色底，无吸底按钮，无浮层 |

→ 关键差距：**基准移动端首屏丢掉了图版**（只剩文字），这与甲的 D1「器物先行」直接冲突。甲必须**反向做**：移动端首屏图版必须可见可点。

---

## 2. 差距总表（甲 vs 基准）

| 维度 | 基准 | 甲（现规范） | 判定 |
|---|---|---|---|
| 首页首屏 | 文字主导，图版装饰且移动端隐藏 | 图版主导，10 热区可点，移动端保留 | **甲领先**，保持 |
| 首页叙事 | 按"决策场景"分三卡（timing / home / relationship） | 按"器物 + 日课 + 主张" | 基准更易被普通用户读懂 → **可借鉴文案层** |
| 工具全量可达 | 全局导航下拉，任意页 2 级到任一工具 | 导航 5 项，工具需进 `/tools` | **基准领先**（不阻塞开工） |
| 工具页字段 | 2 个（八字）/ 1 个（宅向） | 5 个 + 口径提示 | **甲领先**，保持 |
| 结果结构 | AI 生成文本，无字段表、无换算、无边界 | 图版 + 8 字段 + 换算链 + 边界 | **甲领先**，这是核心差异 |
| 可信度元素 | 只有 About 页一句 `for entertainment and cultural informational purposes` + 首页对比表 | `/method` 口径表 + 图例出处 + 结果内边界 | **甲领先**，但基准的"对比表"组件值得拿 |
| 付费/账户 | 按次付费 + Google 登录 + 云端历史 | 无 | **本期不做**，需在规范里写死"无" |
| 知识页 | 扁平列表、数字 ID、无出处、2 个广告位 | 分类 + 时长/术语数 + 出处 + 免责 | **甲领先**，保持 |
| 多语言 | 11 语言目录站群 | 中文单语 | **不做**，写死边界 |
| 移动端密度 | 单列卡片、表单全宽、无吸底 | 三栏改单列 + 口径 tab + 通栏 CTA | **甲领先**，但图版尺寸需兜底 |
| 视觉语言 | 纸色 + 云纹 + 朱红 + 印章圆盘 + 微光 | 纸色 + 线描 + 朱砂 + 图版编号 | 同源不同代：**甲更"器物"，基准更"意境"** |

---

## 3. 吸收清单（5 条）

| # | 吸收什么 | 优先级 | 理由 |
|---|---|---|---|
| A1 | **结果区紧贴表单、提交后结果在视口内**（桌面与移动同规则：结果标题距视口顶 ≤24px） | **开工前必改** | 基准结果卡就在表单正下方，用户"点完即见"；甲是三栏 + 结果通栏结构，天然容易让结果落到屏外，这是体验断点，必须用规范钉死 |
| A2 | **工具条目加英文副标**（`ZIWEI DOU SHU` / `FOUR PILLARS`），行卡右侧小字 | 可后补 | 基准每个工具都有英文副标，是低成本的专业信号；甲 `ToolSummary` 目前无此字段，补一个字符串即可 |
| A3 | **"差异对比表"组件**（常见做法 vs 本站做法，两列 4–5 行）放进 `/method` | 可后补 | 基准最有效的可信度构件；甲已有全部素材（口径表），只是缺少"对比"这个更易读的呈现 |
| A4 | **工具分组从"品类"改为"我想问什么"**（我的运势 / 我的住宅 / 我的名字 / 我的梦境） | 可后补 | 基准首页三卡用问句组织，普通用户命中率更高；甲的 5 组是行家语言，`/tools` 分组标题可加一句问句副标 |
| A5 | **导航内工具二级下拉**（14 项分 4 组，任意页可达） | 可后补 | 基准任意页 2 级点到任一工具；甲需先进 `/tools`，多一跳。这属结构性便利，不影响首版上线 |

---

## 4. 避开清单（5 条）

| # | 避开什么 | 优先级 | 理由 |
|---|---|---|---|
| B1 | **素材与文案**：云纹底、印章圆点、阴阳鱼、站点 SVG 图版、全部英文文案 | **开工前必改（红线）** | 版权与原创性；且它的图版是装饰性的，与甲"器物图 + 刻度 + 编号"相反。甲的图版一律自绘线描，文案原创 |
| B2 | **付费墙 + 账户 + 额度**：`Pricing`、`Log in`、次数芯片、`No subscription` 话术、"登录后保留历史" | **开工前必改（红线）** | 本期是静态站、无后端。更危险的是"留了入口却没有功能"——必须在规范里写死"全站无登录/付费/额度/历史，且界面不出现这些词" |
| B3 | **广告位与站群外链**：结果卡下方广告、`Discover more` 推广位、页脚 9 条电商/工具站链接 | **开工前必改（红线）** | 直接摧毁"可核对、可信"的定位；且视觉上是"低质感杂乱"的主要来源，与负责人审美约束冲突 |
| B4 | **工具页底部的 SEO 长文 + FAQ + 数字 ID 内容体系**：`/home/blog/detail/id/1.html` 式路由、无分类/无出处/无免责的文章 | **开工前必改** | 甲的知识层已优于基准（分类、术语锚点、出处、免责），不要回退；数字 ID 也不利于长期维护 |
| B5 | **移动端首屏丢图版 + 全屏高留白**：hero `min-height:calc(100dvh - nav)` 竖向居中，且 `≤860px` 直接 `display:none` 掉主图 | **开工前必改** | 与 D1「器物先行」直接冲突；375px 下必须看到图版，且不留 300px 以上无效空白 |

> 合计 10 条。其中"必改"6 条属红线与体验底线，"可后补"4 条属增强。

---

## 5. 明确不能照搬的三类

1. **素材**：站点全部图形（云纹底、印章圆点、八卦圆盘、工具 SVG）、字体组合、动效参数，均不复制。甲只沿用自家阶段 0 令牌与自绘图版。
2. **文案**：`Verified Feng Shui calculations before AI interpretation`、`No subscription, pay as you go`、`How We Differ from Ordinary AI Tools` 等全部为对方原文，不可翻译后直接使用；甲的主张句（"风水不是判词，是一张可以核对的图"）保留自研。
3. **付费 + 账户模型**：按次额度、Google 登录、云端测算历史、广告换免费额度——本期静态站无后端，一律不做，且**界面不留任何"次数/额度/登录/保存"字样**，避免承诺不存在的功能。

---

## 6. 对三份规范的最小修订建议（共 4 处，均为加法）

### 6.1 `spec/01-ia.md`

**修订 1 · §5「路由与渲染约束」表，追加两行**（位置：现有 4 行"路由/结果回放/滚动/坑位/标题/元信息"之后）

| 项 | 规定 |
|---|---|
| 账户 | **不设登录、付费、额度**；页头不出现 `Log in` / `Pricing` / 次数芯片；全站文案不出现"次数、额度、购买、注册、登录后可见、云端历史"（对照基准 `chinesefengshui.net` 的按次付费 + 账户闭环，本期明确不做） |
| 历史 | 结果只存在内存：**不写 URL、不写 localStorage/sessionStorage**；刷新即清。结果页脚固定一行「本页结果不保存，刷新即清」，替代基准的账户测算历史 |

**修订 2 · §7「验收标准」末尾，追加一条**

- [ ] 全站检索无「登录 / 注册 / 付费 / 次数 / 额度 / 历史记录」字样，且无任何广告位与外站推广链接。

### 6.2 `spec/02-home.md`

**修订 3 · 「移动端行为（<640）」表，"图版"一行改写**（现文：`100% 宽 4:3；图例移到图下方一行（12px）；编号保留`）

> 图版：`100%` 宽 `4:3`，**最小 320×240**；375px 宽时方位名降到 11px 并移到扇区内侧（避免 `r=286` 外环在窄屏溢出）；8 扇区命中层径向再加 8px 外扩，保证 ≥48×48。**窄屏不得隐藏图版**（基准站在移动端隐藏了 hero 图，属反例）。

理由：基准移动端直接不显示 hero 图版；甲若在图版尺寸上不留兜底，开发很可能用"窄屏隐藏"来收场。

### 6.3 `spec/03-tool-bazi.md`

**修订 4 · §6「提交与结果行为」表，追加一行**

| 项 | 规定 |
|---|---|
| 结果可见性 | 提交后结果区标题距视口顶 **≤24px**；三栏结构下若结果被推到屏外，允许把表单卡折叠为一行「改输入」以保证"点完即见结果"（基准站结果卡紧贴表单，甲为三栏，需用此条补偿） |

理由：这是 A1 在工具页的落地条款，也是与基准体验差距最大的一处。

> 除此之外，`01-ia.md / 02-home.md / 03-tool-bazi.md` 的其余结构不需要改动：字段、结果结构、口径栏、知识层、图例库均优于基准，改动只会稀释甲的核心差异。

---

## 7. 证据索引（`design-review/evidence/`）

| 文件 | 内容 |
|---|---|
| `r01-chinesefengshui-home.png` | 首页首屏（H1、双 CTA、八卦圆盘、语言切换、Log in） |
| `r10-cfs-home-full.png` | 首页整页（hero 100vh，其余区块被推到屏外） |
| `r16-cfs-tools-grid.png` | 首页中段：信号三卡 + `14 Professional Tools` 指标 + 交替大行卡（本地改写副本截图，仅用于绕过 `100vh`，内容与原站一致） |
| `r17-cfs-home-lower.png` | 14 个工具卡的完整纵向排布（同上，本地改写副本，仅改 `min-height/opacity`，内容与原站一致） |
| `r18-cfs-trust-footer.png` | `Why Choose Us` 2×2 + `How We Differ` 对比表 + 站群页脚（同上，并隐藏了 hero 与工具区以便截图） |
| `r02-chinesefengshui-bazi-tool.png` | 八字工具页：2 字段表单 + 结果空态 + 广告位 + SEO 长文 |
| `r12-cfs-house-orientation.png` | 宅向工具页：仅 1 个坐向字段 |
| `r03-chinesefengshui-pricing.png` | 价格页：4 档按次、`No subscription` |
| `r04-chinesefengshui-login.png` | 登录页：Google 登录 + `keep your calculation history` |
| `r11-cfs-blog.png` | 知识列表：扁平、无分类、顶部广告 + Discover more |
| `r19-cfs-article.png` | 文章页：数字 ID、居中标题、广告夹在标题与正文之间、无出处与免责 |
| `r05-chinesefengshui-ja.png` / `r09-chinesefengshui-zh.png` | 多语言入口实证：整页本地化的日文 / 简体中文版 |
| `r13-cfs-mobile-home.png` | 移动端首页：图版被隐藏，仅文字 + 双通栏 CTA |
| `r14-cfs-mobile-tool.png` | 移动端工具页：单列表单 → 结果 → 广告 |
| `r15-cfs-mobile-pricing.png` | 移动端价格页：4 卡纵向堆叠 |
