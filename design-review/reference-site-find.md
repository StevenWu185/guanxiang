# 参考站定位：负责人 12-07 对照的那个「参考风水网站」

> 任务：他确认参考站是一个真实存在的风水站，只记下产品模型、没记站名链接。四个模型特征：
> ① 算法排盘 + AI 解读　② 按次付费、无订阅　③ 账户闭环保留测算历史　④ 多语言站群规模化获客
> 约束：只认可核对的证据（页面原文 / 截图 / sitemap / 前端代码），不凭印象；找不到就写找不到。

## 一、结论

> **状态更新（2026-12-16）：负责人已确认参考站就是 `chinesefengshui.net`。**
> 本站自此正式作为**甲方向（堪舆图志）的对照基准**，逐页差距分析见 [benchmark-chinesefengshui.md](./benchmark-chinesefengshui.md)。本节以下的检索与判定过程保留为原始记录。

**最吻合：`chinesefengshui.net`（Chinese Feng Shui Online Calculation Tool），置信度高（约 0.85–0.9），四项特征全部命中，且是唯一四项全中的候选。**

三条最硬的证据（互相独立）：

1. **产品模型四项逐条命中**：首页标题即 `Verified Feng Shui calculations before AI interpretation`，并在 `Why Choose Us` 里明写 `Algorithm Calculation + AI Interpretation` 架构；价格页三个付费档全部标注 `No subscription, pay as you go`，按「计算次数」卖（$1/2 次、$5/12 次、$12/30 次）；登录页写明 `Sign in to keep your calculation history`；sitemap + hreflang 显示 `/zh /tw /ja /ko /pt /fr /de /es /fil /ms` 共 11 个语言版本，共用一套模板。
2. **工具清单与旧仓库 `mock.js` 的 14 个工具一一同名同数**（紫微斗数、四柱八字、八字起名、八字合婚、梅花易数、户型图风水、宅向推生年、称骨、姓名五格、中国手相、相面、周公解梦、七政四余、河洛理数）——这是"同一个产品"级别的巧合，不是品类巧合。
3. **旧站图片资源根就是它**：`mock.js` 的 `RESOURCE_ROOT = https://chinesefengshui.net/upload/images/resource/`，且该目录下的 SVG 命名（`tool-ziweidoushu.svg`、`tool-huxingtucefengshui.svg`…）与站内 14 个工具页对应。

需要说明的是：第 2、3 条只能说明「旧站是从这个站扒下来的」，**不能单独证明负责人心里的参考站就是它**。真正支撑结论的是第 1 条——四项产品模型特征全部逐条可核。旧站线索只作旁证加权。

次优候选 `myhomecheck.ai`（约 0.45）与 `chinese.theaiastrology.com`（约 0.40），各自缺一两项，详见第三节。

---

## 二、主候选：chinesefengshui.net

| 维度 | 事实（原文/结构） | 判定 |
|---|---|---|
| 站点 | <https://chinesefengshui.net/>（英文主站，`/home` 路径式为工具区） | — |
| ① 算法排盘 + AI 解读 | 首页 H1 `Verified Feng Shui calculations before AI interpretation`；副文案 `Run BaZi, Zi Wei Dou Shu, I Ching and Feng Shui tools through deterministic calendar, stem-branch and rule engines first. AI then explains the verified chart data…`；`Why Choose Us` 小节标题为 `Algorithm Calculation + AI Interpretation`，并列出 `9 Professional Calculation Engines`、`Deterministic Precision`、`AI-Powered Interpretation`。排盘页结构为「Calculation Information 表单 → START CALCULATION → Calculation Results 占位」，占位文案 `Please enter the necessary information for AI to start the calculation` | ✅ 完全命中，而且是**显式把「确定性算法在前、AI 解读在后」写成了卖点** |
| ② 按次付费、无订阅 | `/home/support/pricing.html`：Free `$0 / 1 Calculation Times`；Starter `$1.00 / 2 Calculation Times`；Popular `$5.00 / 12 Calculation Times`；Pro `$12.00 / 30 Calculation Times`；每档均写 `No subscription, pay as you go`、`Instant quota delivery after payment`、`Ad-free browsing after any purchase`；支付 `PayPal, Alipay, Paddle` | ✅ 完全命中（额度=次数，不是时间） |
| ③ 账户闭环保留测算历史 | `/home/member/login.html`：页面说明 `Sign in to keep your calculation history and continue deeper readings across your tools.`，登录方式为 `Login with Google`；前端 `calculation.js` 中有会员额度接口 `login/quota`、`loginmemberquota`，以及提示文案 `…keep this page open for automatic updates, or check Calculation History later.` | ✅ 命中（账户 + 历史为站内既有功能）。**限制：历史页 URL 需登录后才可见，未截图** |
| ④ 多语言站群 | `sitemap.xml` 同时收录 `/zh /tw /ja /ko /pt /fr /de /es /fil /ms` 及各自 `support/pricing.html`、`blog/index.html`；首页 `hreflang` 输出 `en-US / zh-CN / zh-TW / ja-JP / ko-KR / pt-PT / fr-FR / de-DE / es-ES / fil-PH / ms-MY`；`/ja` 为整页本地化（导航、H1、正文全译），不是机翻空页 | ✅ 命中（11 语言目录级站群） |
| ④ 补充：关联网站矩阵 | 首页页脚外链指向一组同构站点：`tdeecalculate.com`、`mouse-sensitivity-converter.com`、`history-timeline.net`、`egfr-calculator.com`、`corporate-codes.com`、`bottleneck-calculator.net`、`aitoolcenter.com`、`aitextdetector.net`，另有 `dokeyai.com` 收录页 | ⚠️ 属"同一运营方的工具站矩阵"（横向站群），是规模化获客的旁证，但不是风水垂类站群 |
| 内容侧 | `/home/blog/index.html` 知识库（每语言各一套）、工具页底部大段 SEO 长文 + FAQ | 与旧站"工具页 + 知识库"结构一致 |
| 商业化细节 | 免费档带 Google AdSense 广告位（`ca-pub-7741691626713887`），购买后去广告 | 负责人记录的模型里没提广告，属补充信息 |
| 备案/版权 | 页脚 `Copyright © 2024 Chinesefengshui.net`，Product Hunt 条目 `Launched in 2024` | 站龄短，符合"新做站群"的判断 |

### 证据索引

| 证据 | 文件 | 链接 |
|---|---|---|
| 首页（H1「Verified … before AI interpretation」、14 Tools、ENGLISH 语言切换、Log in） | `evidence/r01-chinesefengshui-home.png` | <https://chinesefengshui.net/> |
| 排盘页（Calculation Information 表单 + Calculation Results 占位 + 页底 SEO 长文） | `evidence/r02-chinesefengshui-bazi-tool.png` | <https://chinesefengshui.net/home/tools/birthdate_fortune_calculation.html> |
| 价格页（4 档按次数、`No subscription, pay as you go`） | `evidence/r03-chinesefengshui-pricing.png` | <https://chinesefengshui.net/home/support/pricing.html> |
| 登录页（`Sign in to keep your calculation history`、Google 登录） | `evidence/r04-chinesefengshui-login.png` | <https://chinesefengshui.net/home/member/login.html> |
| 日文版整页本地化（同一模板换语言） | `evidence/r05-chinesefengshui-ja.png` | <https://chinesefengshui.net/ja> |
| 简体中文版整页本地化 | `evidence/r09-chinesefengshui-zh.png` | <https://chinesefengshui.net/zh> |

### 与旧仓库 mock.js 的对照（旁证，不单独定论）

| mock.js 工具 id | mock.js 名称 | chinesefengshui.net 工具页 |
|---|---|---|
| ziwei | 紫微斗数 | `/home/tools/zi_wei_dou_shu_calculator.html` |
| bazi | 四柱八字 | `/home/tools/birthdate_fortune_calculation.html` |
| qiming | 八字起名 | `/home/tools/birthdate_name_generator.html` |
| hehun | 八字合婚 | `/home/tools/birthdate_marriage_compatibility.html` |
| meihua | 梅花易数 | `/home/tools/plum_blossom_numerology.html` |
| huxing | 户型图风水 | `/home/tools/house_layout_chinese_feng_shui_analysis.html` |
| zhaixiang | 宅向推生年 | `/home/tools/house_orientation_birth_year_analysis.html` |
| chenggu | 称骨算命 | `/home/tools/bone_weight_fortune_telling.html` |
| xingming | 姓名五格 | `/home/tools/name_numerology_calculator.html` |
| shouxiang | 中国手相 | `/home/tools/chinese_palmistry.html` |
| mianxiang | 相面 | `/home/tools/face_reading_analysis.html` |
| jiemeng | 周公解梦 | `/home/tools/zhougong_dream_interpretation.html` |
| qizheng | 七政四余 | `/home/tools/qi_zheng_si_yu_astrology.html` |
| heluo | 河洛理数 | `/home/tools/heluo_numerology.html` |

14/14 同名同数；且 mock.js 的 `RESOURCE_ROOT` 直接指向该站 `/upload/images/resource/`。

关于任务里点名要核实的 `chinesefengshui.net` 外链：**核实结论是"同源，且不止是素材外链"**——不是第三方图床借用，而是整站同构（工具集、页面结构、图版命名全部对应）。但它仍然只是旁证：它证明"旧站抄的是谁"，不证明"负责人 12-07 看的是谁"。二者重合的概率很高，因为旧站的产品模型描述与之一致。

---

## 三、候选对比

| 候选 | ④语言/站群 | ②付费模型 | ①排盘+AI | ③账户历史 | 综合 | 结论 |
|---|---|---|---|---|---|---|
| **chinesefengshui.net** | 11 语言目录 + 页脚站群 | 按次数买额度，明写 No subscription | 9 个排盘引擎 + AI 解读，首页即卖点 | Google 登录，文案明写保留 calculation history | **0.85–0.9** | 最吻合 |
| **myhomecheck.ai**（Home Check） | 仅 `en / vi / zh-Hans` 3 语言 | Token 按任务扣，`No monthly fee`，失败退回 | 有 AI + 罗盘/八宅测算，但重心是户型图与卫星测量，不是"排盘" | 有 `LOG IN` 与账户数据，**未见"历史"文案** | 0.45 | 付费模型最像，语言规模和"排盘"不像 |
| **chinese.theaiastrology.com**（The AI Astrology 中文子域） | 仅 `chinese.` / `western.` 子域，主站为印度占星 | 一次性额度包，`ZERO SUBSCRIPTIONS`，credits never expire | 四柱排盘 + `AI Oracle` 解读，真太阳时 0.001° | 有 `Sign In` / `/auth`，**历史功能未核到** | 0.40 | 付费+AI 像，但主体是吠陀占星，风水只是切面 |

### 明确排除（用于收敛，不是候选）

| 站点 | 排除原因 |
|---|---|
| `baguame.com` | 产品形态几乎全中（BaZi/紫微排盘 + AI Readings、`My Readings` 账户库、`Report/Chart` 双页签、de/en/es/pt/uk 5 语言），**但付费是月/年订阅**（$18、$48 /month），与"无订阅"直接冲突 |
| `iching-bazi-fengshui.com` | 有一次性报告，但主推 `$29/month`、`$99/year` 订阅 |
| `fengshui-ai.com` | Pro 订阅制（每日额度、推送、AI Chat），非按次 |
| `whisper.day` | `one-time`、`My Readings`、`no subscription` 都对，**但只有英文单语**，无站群 |
| `superbazi.me` | `One-time`、`no subscription`、有 `History`/`Log in`，但单语（未见 hreflang 多语言），且是纯八字工具站非风水站 |

---

## 四、不确定点（如实标注）

1. **测算历史页没能截图**。该站只支持 Google 登录，未登录看不到会员区；`/home/member/*` 下试探 `index / center / history / record / calc_history` 等路径均 404，`robots` 与 sitemap 也不收录会员页。目前证据是「登录页文案 + 前端 `Calculation History` 文案 + `login/quota` 接口」三处间接证据，属**强间接、非直接**。
2. **"站群"口径需要和负责人对齐**。严格说是"一个主域 × 11 语言目录 + 一批同运营方工具站"，不是"几十个独立域名互相交叉链接"的典型 SEO 站群。若他心里指的是后者，则匹配度会从 0.85 降到 0.7 左右，需要另找。
3. **视觉证据与他的审美描述高度重合**（米白宣纸底、云纹、朱红、居中小字、大量留白），这既是加分项也可能造成"确认偏误"——他可能只是记住了这类视觉，而不是这个站。此项不计入评分，仅作提示。
4. **12-07 的对照记录本身不可核**。若他当时存过截图/浏览器历史/对话记录，拿任意一帧来比对，即可把置信度推到接近确定。这是最快的收口方式。

## 五、下一步（建议，按成本排序）

1. 向负责人取 12-07 的任意一帧截图（甚至一行 URL 前缀）；比对首页版式或价格页结构，一次定论。
2. 若拿不到，用他的 Google 账号登录该站，截「Calculation History」页，补上唯一缺失的直接证据。
3. 若 1、2 都不成立，再回头核"站群"口径：如果他坚持是"多独立域名矩阵"，重新按域名族检索（同运营方工具站矩阵那条线索可作起点）。

## 六、证据文件

均在 `design-review/evidence/`，命名 `rNN-*.png`：

- `r01-chinesefengshui-home.png`
- `r02-chinesefengshui-bazi-tool.png`
- `r03-chinesefengshui-pricing.png`
- `r04-chinesefengshui-login.png`
- `r05-chinesefengshui-ja.png`
- `r06-myhomecheck-home.png`
- `r07-myhomecheck-pricing.png`
- `r08-theaiastrology-pricing.png`
- `r09-chinesefengshui-zh.png`
