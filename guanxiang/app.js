/* 观象 · 真实站点版
   数据来自同目录上一层的 mock.js（只读引用，不修改原对比稿）。 */

/* 图版缺图时的兜底 id */
const ILLO_FALLBACK = "huxing";
const TOOL_GROUPS = [
  { name: "居住与户型", text: "从一张户型图或一个朝向开始，讨论家与人的关系。", ids: ["huxing", "zhaixiang"] },
  { name: "八字与命理", text: "以出生时间为基础的传统结构推演。", ids: ["bazi", "ziwei", "chenggu", "qizheng", "heluo"] },
  { name: "姓名与占卜", text: "名字、关系、卦象与梦境的传统解读方式。", ids: ["qiming", "hehun", "meihua", "jiemeng", "xingming"] },
  { name: "形相观察", text: "以图像辅助的文化观察，只做术语说明。", ids: ["shouxiang", "mianxiang"] }
];

/* 图版顺序即页面上的编号顺序：壹至拾肆 */
const PLATE_ORDER = TOOL_GROUPS.flatMap((group) => group.ids);
const CN_INDEX = ["", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖", "拾", "拾壹", "拾贰", "拾叁", "拾肆"];

/* 已接入本地确定性计算的工具；其余明确标注为交互样张 */
const REAL_TOOL_IDS = new Set(["bazi", "zhaixiang", "xingming"]);

const FEATURED_ARTICLES = ["k-qi", "k-huxing", "k-bazi", "k-jiemeng"];

const view = document.getElementById("view");
const nav = document.getElementById("site-nav");

/* cnchar-trad 在部分浏览器不会自动注册，显式挂载一次 */
if (window.cnchar && window.cncharTrad && !window.cnchar.convert) {
  try { window.cnchar.use(window.cncharTrad); } catch (err) { /* 缺少插件时五格会给出提示 */ }
}

function toolById(id) {
  return TOOLS.find((tool) => tool.id === id);
}

function articleById(id) {
  return ARTICLES.find((article) => article.id === id);
}

/* 朱砂层：从图版里抠出来的朱砂，是每张图版里唯一的活物。
   m: swing = 摆（指针、秤砣），breathe = 晕（其余标记）；x/y = 支点；g = 晕开幅度 */
const PLATE_ACCENT = {
  huxing: { x: 62.38, y: 61.85, m: "breathe", g: 1.5 },
  zhaixiang: { x: 49.41, y: 50.26, m: "swing", swing: 9 },
  bazi: { x: 42.92, y: 56.86, m: "breathe", g: 1.4 },
  ziwei: { x: 49.94, y: 51.29, m: "breathe", g: 1.2 },
  chenggu: { x: 58.07, y: 57, m: "swing", swing: 6 },
  qizheng: { x: 19.81, y: 52.57, m: "breathe", g: 1.14 },
  heluo: { x: 50.07, y: 50.44, m: "breathe", g: 1.28 },
  qiming: { x: 33.63, y: 26.38, m: "breathe", g: 1.32 },
  hehun: { x: 48.4, y: 33.2, m: "breathe", g: 1.2 },
  meihua: { x: 14.06, y: 41.56, m: "breathe", g: 1.42 },
  jiemeng: { x: 39.93, y: 25.48, m: "breathe", g: 1.3 },
  xingming: { x: 49.72, y: 50.39, m: "breathe", g: 1.08 },
  shouxiang: { x: 51.17, y: 53.03, m: "breathe", g: 1.5 },
  mianxiang: { x: 49.89, y: 42.24, m: "breathe", g: 1.5 }
};

function accentSrc(id) {
  const data = window.TOOL_ACCENT_DATA;
  if (data && data[id]) return data[id];
  return `assets/plates/${id}-accent.webp`;
}

/* 图版：统一规格的白描插画；单文件 demo 走内联数据 */
function plateSrc(id) {
  const data = window.TOOL_IMAGE_DATA;
  if (data && data[id]) return data[id];
  return `assets/plates/${id}.jpg`;
}

function plate(id, label) {
  const a = PLATE_ACCENT[id];
  const accent = a
    ? `<img class="plate-accent accent-${a.m}" src="${accentSrc(id)}" alt="" aria-hidden="true" loading="lazy" decoding="async" style="--ax:${a.x}%;--ay:${a.y}%;--grow:${a.g || 1.3};--swing:${a.swing || 8}deg">`
    : "";
  return `<span class="plate"><img class="plate-img" src="${plateSrc(id)}" alt="${escapeHtml(label)}" loading="lazy" decoding="async">${accent}<span class="plate-light" aria-hidden="true"></span></span>`;
}

function toolImage(tool) {
  return plate(tool.id, `${tool.name}示意图`);
}

function articleImage(article) {
  const tool = toolById(article.relatedTool);
  return plate(tool ? tool.id : ILLO_FALLBACK, `${article.title}配图`);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
}

function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [pathPart, queryPart] = raw.split("?");
  const parts = pathPart.split("/").filter(Boolean);
  const query = {};
  if (queryPart) {
    queryPart.split("&").forEach((pair) => {
      const [k, v] = pair.split("=");
      if (!k) return;
      try {
        query[decodeURIComponent(k)] = v !== undefined ? decodeURIComponent(v) : "";
      } catch {
        /* 损坏的百分号编码：跳过这个字段，保证路由仍可用 */
        query[k] = v || "";
      }
    });
  }
  if (!parts.length) return { name: "home", query };
  if (parts[0] === "article" && parts[1]) return { name: "article", id: parts[1], query };
  if (parts[0] === "tool" && parts[1]) return { name: "tool", id: parts[1], query };
  if (parts[0] === "knowledge") return { name: "knowledge", query };
  if (parts[0] === "tools") return { name: "tools", query };
  if (parts[0] === "about") return { name: "about", query };
  return { name: "home", query };
}

function encodeHashPayload(data) {
  try {
    return btoa(unescape(encodeURIComponent(JSON.stringify(data))));
  } catch {
    return "";
  }
}

function decodeHashPayload(raw) {
  try {
    return JSON.parse(decodeURIComponent(escape(atob(raw))));
  } catch {
    return null;
  }
}

function buildHashWithQuery(routeName, id, queryObj) {
  const base = id ? `#/${routeName}/${id}` : `#/${routeName}`;
  const pairs = Object.entries(queryObj || {}).filter(([, v]) => v !== undefined && v !== "");
  if (!pairs.length) return base;
  return `${base}?${pairs.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&")}`;
}

function toolCard(tool) {
  const no = PLATE_ORDER.indexOf(tool.id) + 1;
  const isReal = REAL_TOOL_IDS.has(tool.id);
  return `<a class="card${isReal ? " card-real" : ""}" href="#/tool/${tool.id}">
    <span class="card-media">${toolImage(tool)}<span class="plate-label">${CN_INDEX[no] || ""}</span><span class="card-badge${isReal ? " is-real" : ""}">${isReal ? "本地计算" : "交互样张"}</span></span>
    <span class="card-body">
      <span class="card-kicker">${TOOL_CATEGORIES[tool.category].name} · ${tool.method}</span>
      <span class="card-title">${tool.name}</span>
      <span class="card-text">${tool.summary}</span>
      <span class="card-foot">${isReal ? "开始计算" : "查看样张"}</span>
    </span>
  </a>`;
}

/* 目录行：知识指南用编号与文字排布，不占用图版 */
function articleRow(article, index) {
  return `<a class="row" href="#/article/${article.id}">
    <span class="row-index">${CN_INDEX[index + 1] || ""}</span>
    <span class="row-main">
      <span class="row-title">${article.title}</span>
      <span class="row-text">${article.summary}</span>
    </span>
    <span class="row-meta">${KNOWLEDGE_CATEGORIES[article.category].name} · ${article.readTime}</span>
  </a>`;
}

function knowledgeSection(startIndex = 1) {
  const feature = articleById("k-qi");
  const rest = FEATURED_ARTICLES.slice(1).map(articleById).filter(Boolean);
  return `<section class="section" id="knowledge">
    <div class="section-head">
      <span class="section-index">${CN_INDEX[startIndex] || ""}</span>
      <div><h2>风水入门指南</h2><p>先读懂概念与边界，再决定要不要用工具。</p></div>
      <a class="head-link" href="#/knowledge">查看全部 12 篇</a>
    </div>
    <a class="feature" href="#/article/${feature.id}">
      <span class="feature-media">${articleImage(feature)}</span>
      <span class="feature-body">
        <span class="card-kicker">${KNOWLEDGE_CATEGORIES[feature.category].name} · ${feature.readTime}</span>
        <h3>${feature.title}</h3>
        <p>${feature.summary}</p>
        <span class="btn">开始阅读</span>
      </span>
    </a>
    <div class="rows">${rest.map((article, index) => articleRow(article, index + 1)).join("")}</div>
  </section>`;
}

/* 首页第一批：三项可计算工具，独立成段，不与样张混排 */
const REAL_TOOL_ORDER = ["bazi", "zhaixiang", "xingming"];
const REAL_TOOL_BLURB = {
  bazi: "出生年月日时 → 干支换算 → 四柱与五行分布。",
  zhaixiang: "住宅坐向 + 出生年份 → 宅卦与命卦 → 八方位吉凶。",
  xingming: "姓名用字 → 康熙笔画 → 五格数理与三才配置。"
};

function realToolsSection(startIndex = 1) {
  const items = REAL_TOOL_ORDER.map(toolById).filter(Boolean);
  return `<section class="section calc-section" id="calculable">
    <div class="section-head">
      <span class="section-index">${CN_INDEX[startIndex] || ""}</span>
      <div><h2>三项可本地计算</h2><p>结果不是一句话，而是一张换算表、一条计算链和一段边界。</p></div>
      <a class="head-link" href="#/tools?status=real">只看这三项</a>
    </div>
    <div class="calc-list">
      ${items.map((tool, i) => `<a class="calc-item" href="#/tool/${tool.id}">
        <span class="calc-no">${CN_INDEX[i + 1]}</span>
        <span class="calc-main">
          <span class="calc-title">${tool.name}</span>
          <span class="calc-text">${REAL_TOOL_BLURB[tool.id] || tool.summary}</span>
        </span>
        <span class="calc-cta">开始计算 →</span>
      </a>`).join("")}
    </div>
  </section>`;
}

/* 首页第三批：十一项样张按分类给入口，不再平铺十四张同权卡片 */
function samplesEntrySection(startIndex = 3) {
  return `<section class="section" id="samples">
    <div class="section-head">
      <span class="section-index">${CN_INDEX[startIndex] || ""}</span>
      <div><h2>十一项交互样张</h2><p>只展示表单与结果结构，不冒充实测；适合先看看这套方法长什么样。</p></div>
      <a class="head-link" href="#/tools?status=demo">进入样张目录</a>
    </div>
    <div class="shelf-entries">
      ${TOOL_GROUPS.map((group) => {
        const samples = group.ids.map(toolById).filter((tool) => tool && !REAL_TOOL_IDS.has(tool.id));
        if (!samples.length) return "";
        return `<a class="shelf-entry" href="#/tools?status=demo&shelf=shelf-${group.ids[0]}">
          <span class="shelf-entry-head"><span class="shelf-entry-title">${group.name}</span><span class="shelf-entry-count">${samples.length} 项</span></span>
          <span class="shelf-entry-names">${samples.map((tool) => tool.name).join(" · ")}</span>
          <span class="shelf-entry-arrow">→</span>
        </a>`;
      }).join("")}
    </div>
  </section>`;
}

function methodSection(startIndex = 4) {
  const points = [
    ["规则写得出来", "每项计算都列出采用的规则、采用的历法与时间口径，以及换算的每一步。"],
    ["数据不出本机", "所有换算在浏览器内完成，不调用服务端、不上传输入，也不写入任何后端。"],
    ["边界明写在结果里", "结果会同时说明它不能解释什么，不构成医疗、法律、投资或婚姻决策建议。"]
  ];
  return `<section class="section" id="method">
    <div class="section-head">
      <span class="section-index">${CN_INDEX[startIndex] || ""}</span>
      <div><h2>这套站点的做法</h2><p>不追求算得准，只追求每一步都看得见、查得到。</p></div>
      <a class="head-link" href="#/about">查看方法说明</a>
    </div>
    <div class="method-strip">
      ${points.map(([title, text], i) => `<div class="method-item">
        <span class="method-no">${CN_INDEX[i + 1]}</span>
        <span class="method-title">${title}</span>
        <span class="method-text">${text}</span>
      </div>`).join("")}
    </div>
  </section>`;
}

function homeTemplate() {
  const chain = [
    ["气", "环境如何流动与停留"],
    ["五行", "材质与色彩的关系"],
    ["八卦", "方位与宅命的对应"],
    ["换算", "可核验的本地计算"]
  ];
  return `<main class="page">
    <div class="wrap">
      <section class="hero hero-home">
        <svg class="ink-scape" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><use href="#ink-scape"></use></svg>
        <div class="hero-copy">
          <p class="hero-kicker">觀象 · 傳統術數導覽</p>
          <h1>先读懂来处，<br>再谈它的用法。</h1>
          <p class="hero-lead">观象把传统术数拆成三层：概念从哪来、规则怎么推、结果到哪里为止。先读完，再决定要不要算。</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/knowledge">从知识指南开始</a>
            <a class="btn btn-plain" href="#/tools?status=real">看 3 项可计算工具 →</a>
          </div>
          <p class="hero-meta">12 篇导读 · 3 项本地计算 · 11 项交互样张</p>
        </div>
        <div class="hero-map" aria-hidden="true">
          <ol class="hero-chain">
            ${chain.map(([key, value], i) => `<li>
              <span class="chain-no">${CN_INDEX[i + 1]}</span>
              <span class="chain-body"><span class="chain-k">${key}</span><span class="chain-v">${value}</span></span>
            </li>`).join("")}
          </ol>
          <span class="seal seal-sm">观</span>
        </div>
      </section>
    </div>
    <div class="wrap">${realToolsSection(1)}</div>
    <div class="wrap">${knowledgeSection(2)}</div>
    <div class="wrap">${samplesEntrySection(3)}</div>
    <div class="wrap">${methodSection(4)}</div>
  </main>`;
}

function knowledgeTemplate() {
  return `<main class="page"><div class="wrap">
    <section class="hero">
      <p class="hero-kicker">知識指南 · 十二篇</p>
      <h1>知识指南</h1>
      <p class="hero-lead">按篇章整理的入门阅读：术语从哪来、规则怎么用、哪些说法需要保留。</p>
    </section>
    <div class="chips" id="knowledge-chips">
      <button class="chip is-active" type="button" data-category="all">全部 ${ARTICLES.length}</button>
      ${Object.entries(KNOWLEDGE_CATEGORIES).map(([key, category]) => `<button class="chip" type="button" data-category="${key}">${category.name} ${ARTICLES.filter((item) => item.category === key).length}</button>`).join("")}
    </div>
    <div class="rows" id="knowledge-grid">${ARTICLES.map(articleRow).join("")}</div>
  </div></main>`;
}

function toolsTemplate() {
  const shelves = TOOL_GROUPS.map((group, i) => {
    const samples = group.ids.map(toolById).filter((tool) => tool && !REAL_TOOL_IDS.has(tool.id));
    return { key: `shelf-${group.ids[0]}`, name: group.name, text: group.text, samples, ordinal: CN_INDEX[i + 1] };
  }).filter((shelf) => shelf.samples.length);

  return `<main class="page"><div class="wrap">
    <section class="hero hero-tools">
      <p class="hero-kicker">工具箱 · 十四法</p>
      <h1>工具箱</h1>
      <p class="hero-lead">三项本地可计算，十一项交互样张。可计算的工具会给出换算表、计算链与边界；样张只展示表单与结果结构，不冒充真实测算。</p>
      <ul class="tools-stats">
        <li><strong>3</strong><span>项本地计算</span></li>
        <li><strong>11</strong><span>项交互样张</span></li>
        <li><strong>0</strong><span>次服务端请求</span></li>
      </ul>
    </section>

    <div class="toolbar">
      <div class="chips" id="tools-chips">
        <button class="chip is-active" type="button" data-status="all">全部 14</button>
        <button class="chip" type="button" data-status="real">仅看可计算 3</button>
        <button class="chip" type="button" data-status="demo">仅看样张 11</button>
      </div>
      <nav class="anchors" id="tools-anchors" aria-label="分类锚点">
        <button type="button" data-jump="calculable">可计算</button>
        ${shelves.map((shelf) => `<button type="button" data-jump="${shelf.key}">${shelf.name}</button>`).join("")}
      </nav>
    </div>

    <section class="section" id="calculable" data-kind="real">
      <div class="section-head">
        <span class="section-index">壹</span>
        <div><h2>可直接计算</h2><p>本地确定性换算，结果附换算表、计算链与边界说明。</p></div>
        <span class="shelf-count">3 项 · 结果可验证</span>
      </div>
      <div class="grid">${REAL_TOOL_ORDER.map(toolById).filter(Boolean).map(toolCard).join("")}</div>
    </section>

    <div id="tools-shelves">
      ${shelves.map((shelf, i) => `<section class="section" id="${shelf.key}" data-kind="demo">
        <div class="section-head">
          <span class="section-index">${CN_INDEX[i + 2]}</span>
          <div><h2>${shelf.name}</h2><p>${shelf.text}</p></div>
          <span class="shelf-count">${shelf.samples.length} 项样张</span>
        </div>
        <div class="grid${shelf.samples.length <= 2 ? " grid-2" : ""}">${shelf.samples.map(toolCard).join("")}</div>
      </section>`).join("")}
    </div>
  </div></main>`;
}

function articleTemplate(article) {
  if (!article) return notFound();
  const category = KNOWLEDGE_CATEGORIES[article.category];
  const related = article.relatedTool ? toolById(article.relatedTool) : null;
  return `<main class="page"><div class="wrap"><article class="reading">
    <a class="back-link" href="#/knowledge">← 返回知识指南</a>
    <div class="reading-plate">${articleImage(article)}</div>
    <h1>${article.title}</h1>
    <div class="reading-meta"><span>${category.name}</span><span>${article.difficulty}</span><span>${article.readTime}</span></div>
    <p class="reading-lead">${article.summary}</p>
    ${article.content.map((section) => `<section><h2>${section.heading}</h2>${section.paragraphs.map((p) => `<p>${p}</p>`).join("")}</section>`).join("")}
    <div class="note">本文为传统文化研究与产品交互演示内容，不构成现实决策、医疗或法律建议。</div>
    ${related ? `<div class="next-tool"><span>读完这篇，可以试试对应工具</span><a class="btn" href="#/tool/${related.id}">打开「${related.name}」</a></div>` : ""}
  </article></div></main>`;
}

/* 每个工具的结果字段：两项工具专属观察 + 两条固定边界 */
const TOOL_RESULT_COPY = {
  ziwei: [{ k: "命宫与主星", v: "以命宫落宫与主星组合为骨架，当前结构显示性格取向偏稳，处事节奏偏慢。" }, { k: "三方四正", v: "对宫与三合位置的关系较顺，说明外部支持多于内部消耗。" }],
  bazi: [{ k: "四柱结构", v: "年、月、日、时四柱的五行分布略偏一侧，日主不算孤立，有可用之根。" }, { k: "日主与用神", v: "日主偏中和，宜先补不足的一行，再做具体事项的判断。" }],
  qiming: [{ k: "字音与字形", v: "所选字读音响亮、笔画不繁，书写与称呼都不吃力。" }, { k: "五行搭配", v: "补入的部首与已知结构互补，整体不出现明显冲突。" }],
  hehun: [{ k: "双方日主", v: "两组日主一刚一柔，互补性存在，但需要明确各自的决策边界。" }, { k: "相处节奏", v: "冲突点多在生活节奏而非价值观，属可通过约定改善的范围。" }],
  meihua: [{ k: "体用关系", v: "体卦为主、用卦为辅，当前用卦生体，事情推进相对有利。" }, { k: "动爻提示", v: "动爻落在中段，意味着判断的关键在中途而非起点。" }],
  huxing: [{ k: "门厅动线", v: "入户到客厅的路径不穿房、不绕折，属于较顺的动线结构。" }, { k: "采光与格局", v: "主要采光面集中在南向，需留意其中一间房的通风。" }],
  zhaixiang: [{ k: "宅命相配", v: "坐向对应的宅卦与出生年份的命卦同组，属传统意义上的相配。" }, { k: "朝向与年份", v: "若实际朝向与输入有偏差，结果会随宅卦变化，需要复核。" }],
  chenggu: [{ k: "骨重结构", v: "按年月日时换算的骨重处于中段，传统说法认为偏平稳。" }, { k: "流年提示", v: "轻重变化多出现在节令交替，宜按季度复盘而非按月。" }],
  xingming: [{ k: "五格数理", v: "天、人、地三格衔接顺畅，外格与总格不出现明显断点。" }, { k: "三才配置", v: "三才顺序偏木火土一路，属容易相处、但需要主动推进的组合。" }],
  shouxiang: [{ k: "掌纹主线", v: "生命线、智慧线、感情线三条主线清晰，主线之间少见交断。" }, { k: "手型倾向", v: "手型偏方，传统归类接近务实型，重视可执行的做法。" }],
  mianxiang: [{ k: "三停比例", v: "上、中、下三停长度接近，比例均衡，没有明显失衡。" }, { k: "五官特征", v: "眉眼距较宽，传统解读偏向耐心，但决断需要外部推动。" }],
  jiemeng: [{ k: "意象元素", v: "梦中出现水与夜色的组合，传统解梦中多与情绪流动有关。" }, { k: "情绪线索", v: "醒来后的情绪比场景本身更能说明当下的压力来源。" }],
  qizheng: [{ k: "七政落宫", v: "日月与五星分布在中段，未见集中在单一宫位。" }, { k: "四余位置", v: "四余的落点较分散，传统上意味着外部变量多于内部变量。" }],
  heluo: [{ k: "天地数", v: "由输入换算得到的天地数与卦象，偏向静卦，变化不急。" }, { k: "卦象对应", v: "对应的卦象强调守成，短期不宜同时推进多件事。" }]
};

const FORM_FIELDS = {
  birth: [
    { key: "name", label: "姓名", type: "text", hint: "可只填称呼，用于结果抬头。" },
    { key: "date", label: "出生日期", type: "date", required: true },
    { key: "time", label: "出生时间", type: "time", hint: "不清楚可留空，结果会以日期为准。" },
    { key: "gender", label: "性别", type: "select", options: ["女", "男", "不填"] }
  ],
  naming: [
    { key: "surname", label: "姓氏", type: "text", required: true },
    { key: "gender", label: "性别", type: "select", options: ["女", "男", "不填"] },
    { key: "wish", label: "对名字的期望", type: "textarea", hint: "例如：希望安静、有意境、不与长辈重字。" }
  ],
  name: [{ key: "fullname", label: "姓名", type: "text", required: true }],
  match: [
    { key: "dateA", label: "你的出生日期", type: "date", required: true },
    { key: "dateB", label: "对方的出生日期", type: "date", required: true }
  ],
  inquiry: [
    { key: "question", label: "想问的事情", type: "textarea", required: true, hint: "一次只问一件事，越具体越好。" },
    { key: "numbers", label: "一组数字", type: "text", hint: "任意两个数字，用于起卦。" }
  ],
  dream: [
    { key: "dream", label: "梦境描述", type: "textarea", required: true, hint: "记下场景、人物与醒来时的感受。" },
    { key: "mood", label: "梦中的情绪", type: "select", options: ["平静", "紧张", "愉快", "难过", "说不清"] }
  ],
  direction: [
    { key: "facing", label: "住宅坐向", type: "select", required: true, options: ["坐北朝南", "坐南朝北", "坐东朝西", "坐西朝东", "坐东北朝西南", "坐西南朝东北", "坐东南朝西北", "坐西北朝东南"] },
    { key: "year", label: "出生年份", type: "number", required: true, hint: "公历年份，用于传统宅命换算。" },
    { key: "gender", label: "性别", type: "select", required: true, options: ["女", "男"], hint: "命卦按男女分算，必须选择。" }
  ],
  image: [{ key: "photo", label: "上传照片", type: "file", required: true, hint: "演示版不会上传或识别图片，仅校验是否选择。" }],
  floorplan: [{ key: "plan", label: "上传户型图", type: "file", required: true, hint: "演示版不会上传或识别图片，仅校验是否选择。" }]
};

function fieldTemplate(field) {
  const label = `${field.label}${field.required ? ' <i>*</i>' : ""}`;
  let control = "";
  if (field.type === "select") {
    control = `<select data-field="${field.key}" ${field.required ? "required" : ""}>${field.options.map((option) => `<option value="${option}">${option}</option>`).join("")}</select>`;
  } else if (field.type === "textarea") {
    control = `<textarea data-field="${field.key}" ${field.required ? "required" : ""} placeholder="选填，可留空"></textarea>`;
  } else if (field.type === "file") {
    control = `<input type="file" data-field="${field.key}" accept="image/*" ${field.required ? "required" : ""}>`;
  } else {
    control = `<input type="${field.type}" data-field="${field.key}" ${field.required ? "required" : ""} placeholder="${field.type === "date" ? "" : "选填"}">`;
  }
  return `<label class="field"><span class="field-label">${label}</span>${control}${field.hint ? `<small class="field-hint">${field.hint}</small>` : ""}</label>`;
}

function toolPageTemplate(tool) {
  if (!tool) return notFound();
  const fields = FORM_FIELDS[tool.formType] || FORM_FIELDS.birth;
  const copy = TOOL_RESULT_COPY[tool.id] || TOOL_RESULT_COPY.huxing;
  const isReal = REAL_TOOL_IDS.has(tool.id);
  const buttonLabel = isReal ? "开始计算" : "查看样张";
  const panelTitle = isReal ? "开始计算" : "体验交互结构";
  const statusTag = isReal
    ? `<span class="status-chip status-real">本地计算</span>`
    : `<span class="status-chip status-demo">交互样张</span>`;
  const resultCopy = isReal
    ? {
        bazi: "提交后会生成一页四柱排盘：公历/农历、节气月、年/月/日/时四柱、纳音与十神、五行分布，并列出换算步骤。",
        zhaixiang: "提交后会生成宅卦、命卦、八方位吉凶表、宅命是否相配，以及 1940–2030 的适配出生年。",
        xingming: "提交后会生成天/人/地/外/总五格、笔画、五行、三才配置与 81 数理吉凶。"
      }[tool.id]
    : `提交后会给出一页交互样张：先列出你输入的信息，再按${tool.method}展示两项固定示例观察，最后说明这套方法不能解释什么。`;
  const boundaryCopy = isReal
    ? "结果由本地规则确定性计算，不上传任何数据；页面会列出采用的规则、换算步骤与不能解释的部分，不构成医疗、投资、法律、婚姻或任何现实决策建议。"
    : "样张仅展示产品交互结构，结果为固定示例，不依据本次输入生成；所有交互都在本地完成，不向任何服务器发送数据。";
  const submitLabel = isReal ? "正在计算" : "正在整理";
  const resultLabel = isReal ? "重新计算" : "重新生成";
  return `<main class="page"><div class="wrap">
    <a class="back-link" href="#/tools">← 返回工具箱</a>
    <header class="tool-header">
      <div class="tool-header-main">
        <h1>${tool.name} ${statusTag}</h1>
        <p class="tool-lead">${tool.summary}</p>
        <div class="tool-tags">
          <span>${TOOL_CATEGORIES[tool.category].name}</span>
          <span>${tool.method}</span>
          ${isReal ? `<span>结果可验证</span>` : `<span>仅供参考浏览</span>`}
        </div>
      </div>
      <div class="tool-header-plate">${toolImage(tool)}</div>
    </header>

    <section class="tool-input">
      <form id="tool-form" class="panel" novalidate>
        <h2>${panelTitle}</h2>
        <p class="panel-note">带 * 的为必填项。${isReal ? "计算在本地完成，不上传任何数据。" : "演示版不会向任何服务器发送数据。"}</p>
        ${fields.map(fieldTemplate).join("")}
        <div class="form-error" id="form-error" hidden></div>
        <button class="btn btn-primary" type="submit" id="submit-btn" data-default-label="${buttonLabel}" data-result-label="${resultLabel}">${buttonLabel}</button>
        <div class="tool-submit-label" id="submit-progress" hidden>${submitLabel}中…</div>
      </form>
      <aside class="tool-aside">
        <section class="tool-aside-section">
          <h3>这项工具在做什么</h3>
          <p>${tool.description}</p>
        </section>
        <section class="tool-aside-section">
          <h3>结果会怎样呈现</h3>
          <p>${resultCopy}</p>
        </section>
        <section class="tool-aside-section">
          <h3>边界说明</h3>
          <p>${boundaryCopy}</p>
        </section>
      </aside>
    </section>

    <section class="tool-result-stage" id="result-stage" hidden>
      <div id="result-slot"></div>
    </section>
  </div></main>`;
}

function notFound() {
  return `<main class="page"><div class="wrap"><section class="hero">
    <h1>没有找到这个页面</h1>
    <p class="hero-lead">链接可能已经变动，可以从知识指南或工具箱重新进入。</p>
    <div class="hero-actions"><a class="btn" href="#/">回到首页</a></div>
  </section></div></main>`;
}

function aboutTemplate() {
  const principles = [
    { title: "先知识，后工具", text: "每一类工具都能在知识指南里找到对应的基础阅读，避免用户在不懂规则的情况下直接拿到一个结论。" },
    { title: "输入与依据要说清", text: "结果页先复述用户输入，再说明用了哪套规则，让每一步都可以核对。" },
    { title: "同时说明边界", text: "每篇文章与每个结果都会写明这套方法不能解释什么，不替代医疗、法律与专业判断。" },
    { title: "不收费、不承诺", text: "这是一个用于展示产品思路与前端实现的作品集项目，不提供付费服务，也不承诺任何预测效果。" }
  ];
  return `<main class="page"><div class="wrap">
    <section class="hero"><p class="hero-kicker">方法說明 · 四則</p><h1>方法说明</h1><p class="hero-lead">观象如何处理传统内容、AI 与产品边界。</p></section>
    <div class="grid-2">${principles.map((item) => `<div class="card" style="padding:26px"><span class="card-title">${item.title}</span><span class="card-text">${item.text}</span></div>`).join("")}</div>
  </div></main>`;
}

function render() {
  const route = parseRoute();
  const active = route.name === "article" || route.name === "knowledge" ? "knowledge" : route.name === "tool" || route.name === "tools" ? "tools" : route.name;
  nav.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.nav === active);
  });

  let title = "观象 · 风水与传统文化指南";
  if (route.name === "knowledge") title = "知识指南 · 观象";
  if (route.name === "tools") title = "工具箱 · 观象";
  if (route.name === "about") title = "方法说明 · 观象";
  if (route.name === "article") {
    const article = articleById(route.id);
    title = article ? `${article.title} · 观象` : title;
  }
  if (route.name === "tool") {
    const tool = toolById(route.id);
    title = tool ? `${tool.name} · 观象` : title;
  }
  document.title = title;

  if (route.name === "knowledge") view.innerHTML = knowledgeTemplate();
  else if (route.name === "tools") {
    view.innerHTML = toolsTemplate();
    applyToolsStatus(route.query && route.query.status === "real" ? "real" : route.query && route.query.status === "demo" ? "demo" : "all");
  }
  else if (route.name === "article") view.innerHTML = articleTemplate(articleById(route.id));
  else if (route.name === "tool") view.innerHTML = toolPageTemplate(toolById(route.id));
  else if (route.name === "about") view.innerHTML = aboutTemplate();
  else view.innerHTML = homeTemplate();

  /* 工具页：如果 hash 带 result 参数，自动回放结果 + 绑定按钮 */
  if (route.name === "tool" && route.id && route.query && route.query.result) {
    const payload = decodeHashPayload(route.query.result);
    if (payload && payload.toolId === route.id && document.getElementById("tool-form")) {
      const slot = document.getElementById("result-slot");
      const stage = document.getElementById("result-stage");
      try {
        applyFormValues(payload.values || {});
        slot.innerHTML = renderToolResult(route.id, payload.values || {});
        if (stage) stage.hidden = false;
        const submitButton = document.getElementById("submit-btn");
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = submitButton.dataset.resultLabel || "重新计算";
        }
        bindResultButtons();
      } catch (err) {
        slot.innerHTML = `<div class="result result-error">${escapeHtml(err.message || "结果无法复算。")}</div>`;
      }
    }
  }

  /* 路由转场：换页时重新播放墨晕入场 */
  view.classList.remove("view-enter");
  void view.offsetWidth;
  view.classList.add("view-enter");

  window.scrollTo({ top: 0, behavior: "auto" });
  updateScrollUI();

  /* 工具箱带 shelf 参数时，定位到对应分类 */
  if (route.name === "tools" && route.query && route.query.shelf) {
    const target = document.getElementById(route.query.shelf);
    if (target && !target.hidden) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - 24), behavior: "auto" });
      });
    }
  }

  /* Attach scroll-reveal to fresh content */
  attachReveals();
}

function applyFormValues(values) {
  const form = document.getElementById("tool-form");
  if (!form) return;
  Object.entries(values || {}).forEach(([key, value]) => {
    const input = form.querySelector(`[data-field="${key}"]`);
    if (!input || input.type === "file") return;
    input.value = value;
  });
}

function bindResultButtons() {  const resetBtn = document.getElementById("reset-test");
  const shareBtn = document.getElementById("share-result");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      const form = document.getElementById("tool-form");
      const submitButton = document.getElementById("submit-btn");
      const slot = document.getElementById("result-slot");
      const stage = document.getElementById("result-stage");
      if (form) form.reset();
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = submitButton.dataset.defaultLabel || "重新计算";
      }
      if (slot) slot.innerHTML = "";
      if (stage) stage.hidden = true;
      form?.scrollIntoView({ behavior: "smooth", block: "start" });
      /* 清除 hash 里的 result，避免后退回来又回放 */
      const route = parseRoute();
      if (route.name === "tool" && route.id) {
        const nextQuery = { ...route.query };
        delete nextQuery.result;
        location.hash = buildHashWithQuery("tool", route.id, nextQuery);
      }
    });
  }
  if (shareBtn) {
    shareBtn.addEventListener("click", () => {
      const toast = document.getElementById("toast");
      const url = location.href;
      const done = () => {
        toast.textContent = "链接已复制，可直接分享此页";
        toast.classList.add("is-visible");
        setTimeout(() => toast.classList.remove("is-visible"), 2600);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done).catch(() => fallbackCopy(url, done));
      else fallbackCopy(url, done);
    });
  }
}

function fallbackCopy(text, callback) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try { document.execCommand("copy"); } catch {}
  document.body.removeChild(textarea);
  callback();
}

/* ---- Scroll reveal helper ---- */
let revealObserver = null;
function attachReveals() {
  document.querySelectorAll(".section-head, .card, .row, .feature, .reading-plate, .tool-hero-media, .reading h1, .reading section, .hero:not(.hero-home) h1, .tool-page h1").forEach((el) => {
    if (el.classList.contains("reveal")) return;
    el.classList.add("reveal");
    /* 同一组卡片按列依次落墨，而不是全页统一轮转 */
    let delay = 0;
    const group = el.closest(".grid, .rows");
    if (group) {
      const siblings = Array.prototype.filter.call(group.children, (child) => child.classList.contains("card") || child.classList.contains("row"));
      delay = Math.min(Math.max(siblings.indexOf(el), 0), 3);
    }
    if (delay) el.classList.add(`delay-${delay}`);
  });
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));
}

/* 工具箱：状态切换（全部 / 仅可计算 / 仅样张）与分类锚点 */
function applyToolsStatus(status) {
  const chips = document.querySelectorAll("#tools-chips .chip");
  if (!chips.length) return;
  chips.forEach((button) => button.classList.toggle("is-active", button.dataset.status === status));
  const realSection = document.getElementById("calculable");
  const shelves = document.getElementById("tools-shelves");
  if (realSection) realSection.hidden = status === "demo";
  if (shelves) shelves.hidden = status === "real";
  document.querySelectorAll('#tools-anchors [data-jump="calculable"]').forEach((button) => {
    button.hidden = status === "demo";
  });
  document.querySelectorAll("#tools-shelves > .section").forEach((section) => {
    section.hidden = status === "real";
  });
  /* 过滤切换后，被 display:none 挡住的落墨可能永远不触发，直接补为已可见 */
  document.querySelectorAll("#calculable .reveal, #tools-shelves .reveal").forEach((el) => el.classList.add("is-visible"));
}

document.addEventListener("click", (event) => {
  const chip = event.target.closest("#tools-chips [data-status]");
  if (chip) {
    applyToolsStatus(chip.dataset.status);
    return;
  }
  const jump = event.target.closest("#tools-anchors [data-jump]");
  if (jump) {
    const target = document.getElementById(jump.dataset.jump);
    if (!target || target.hidden) return;
    window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - 24), behavior: "smooth" });
  }
});

/* 知识页分类筛选：只替换目录行，不重渲染整页 */
document.addEventListener("click", (event) => {
  const chip = event.target.closest("#knowledge-chips [data-category]");
  if (!chip) return;
  const category = chip.dataset.category;
  document.querySelectorAll("#knowledge-chips .chip").forEach((button) => button.classList.toggle("is-active", button === chip));
  const list = category === "all" ? ARTICLES : ARTICLES.filter((article) => article.category === category);
  const grid = document.getElementById("knowledge-grid");
  grid.innerHTML = list.map(articleRow).join("");
  grid.classList.remove("grid-enter");
  void grid.offsetWidth;
  grid.classList.add("grid-enter");
  attachReveals();
});

/* 工具表单：本地校验 + 确定性结果 */
let _submissionCounter = 0;
document.addEventListener("submit", async (event) => {
  if (event.target.id !== "tool-form") return;
  event.preventDefault();
  const form = event.target;
  const errorBox = document.getElementById("form-error");
  const submitButton = document.getElementById("submit-btn");
  const toolId = parseRoute().id;
  const isReal = REAL_TOOL_IDS.has(toolId);
  const values = {};
  let missing = "";
  let rangeError = "";

  form.querySelectorAll("[data-field]").forEach((input) => {
    const key = input.dataset.field;
    if (input.type === "file") {
      values[key] = input.files && input.files[0] ? input.files[0].name : "";
    } else {
      values[key] = input.value.trim();
    }
    const labelEl = input.closest(".field").querySelector(".field-label");
    const label = labelEl ? labelEl.textContent.replace("*", "").trim() : key;
    const required = input.hasAttribute("required");
    if (required && !values[key]) missing = missing || label;
    if (key === "year" && values[key] && !Number.isInteger(Number(values[key]))) {
      rangeError = "出生年份必须是整数。";
    } else if (key === "year" && values[key] && (Number(values[key]) < 1900 || Number(values[key]) > 2100)) {
      rangeError = "出生年份请填写 1900 至 2100 之间。";
    }
  });

  if (rangeError) {
    errorBox.textContent = rangeError;
    errorBox.hidden = false;
    return;
  }
  if (missing) {
    errorBox.textContent = `请先填写「${missing}」。`;
    errorBox.hidden = false;
    return;
  }
  errorBox.hidden = true;

  /* 提交序号：防止异步等待期间用户离开页面或再次提交导致竞态 */
  const mySubmission = ++_submissionCounter;
  const submitProgress = document.getElementById("submit-progress");
  submitButton.disabled = true;
  submitButton.classList.add("is-loading");
  submitButton.textContent = isReal ? "正在计算" : "正在整理";
  if (submitProgress) submitProgress.hidden = false;

  await new Promise((resolve) => setTimeout(resolve, isReal ? 180 : 450));

  /* 等待完以后检查：路由还在同一个工具页吗？我的提交号还是最新的吗？ */
  const currentRoute = parseRoute();
  if (currentRoute.name !== "tool" || currentRoute.id !== toolId || mySubmission !== _submissionCounter) {
    return; /* 已离开或被更新的提交覆盖，静默丢弃 */
  }

  let html;
  try {
    html = renderToolResult(toolId, values);
  } catch (err) {
    submitButton.disabled = false;
    submitButton.classList.remove("is-loading");
    submitButton.textContent = submitButton.dataset.resultLabel || "重新计算";
    if (submitProgress) submitProgress.hidden = true;
    errorBox.textContent = err.message || "计算失败，请检查输入。";
    errorBox.hidden = false;
    return;
  }
  const stage = document.getElementById("result-stage");
  const slot = document.getElementById("result-slot");
  slot.innerHTML = html;
  if (stage) stage.hidden = false;
  submitButton.disabled = false;
  submitButton.classList.remove("is-loading");
  submitButton.textContent = submitButton.dataset.resultLabel || "重新计算";
  if (submitProgress) submitProgress.hidden = true;

  /* 把焦点移到结果区：桌面滚到结果标题，手机滚到结果区 */
  window.scrollTo({ top: Math.max(0, slot.getBoundingClientRect().top + window.scrollY - 60), behavior: "smooth" });

  /* 把输入写入 hash，刷新/分享可回放并重新计算 */
  const hashValue = encodeHashPayload({ toolId, values });
  if (hashValue) {
    location.hash = buildHashWithQuery("tool", toolId, { result: hashValue });
  }

  bindResultButtons();
});

function renderToolResult(toolId, values) {
  if (REAL_TOOL_IDS.has(toolId)) {
    const calc = window.GUANXIANG_CALC;
    if (!calc) throw new Error("计算模块尚未加载，请刷新页面后重试。");
    if (toolId === "bazi") return renderBaziResult(calc.bazi(values));
    if (toolId === "zhaixiang") return renderZhaixiangResult(calc.zhaixiang(values));
    if (toolId === "xingming") return renderXingmingResult(calc.xingming(values));
  }
  return mockResultTemplate(toolId, values);
}

function inputEcho(tool, values) {
  const labels = {};
  (FORM_FIELDS[tool.formType] || []).forEach((field) => { labels[field.key] = field.label; });
  return Object.entries(values)
    .filter(([, value]) => value)
    .map(([key, value]) => {
      const text = String(value);
      return `${labels[key] || key}：${text.length > 24 ? `${text.slice(0, 24)}…` : text}`;
    })
    .join("；") || "未填写附加信息";
}

function resultActions() {
  return `<div class="result-actions">
    <button type="button" class="btn btn-primary" id="reset-test">再测一次</button>
    <button type="button" class="btn btn-ghost" id="share-result">分享结果</button>
  </div>`;
}

function assumptionList(list) {
  return `<ul class="result-assumptions">${(list || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function renderBaziResult(data) {
  const max = Math.max(1, ...Object.values(data.counts));
  const bars = ["木", "火", "土", "金", "水"].map((el) => {
    const n = data.counts[el] || 0;
    return `<div class="element-bar"><span>${el}</span><i style="--w:${Math.round((n / max) * 100)}%"></i><b>${n}</b></div>`;
  }).join("");
  const row = (label, fn) => `<tr><th>${label}</th>${data.pillars.map((p) => `<td>${fn(p)}</td>`).join("")}</tr>`;
  return `<div class="result result-rich">
    <div class="result-head"><strong>${escapeHtml(data.name || "四柱排盘")}</strong><span>${escapeHtml(data.solarText)} · 农历${escapeHtml(data.lunarText)} · 属${escapeHtml(data.zodiac)}</span></div>
    <div class="result-meta"><span>节气月：${escapeHtml(data.jieqiText)}</span><span>日主：${escapeHtml(data.dayMaster.gan)}（${escapeHtml(data.dayMaster.element)}）</span><span class="result-tag is-real">确定性计算</span></div>
    <p class="result-input">输入：${escapeHtml(data.input)}</p>
    <div class="result-table-wrap"><table class="result-table pillar-table">
      <thead><tr><th></th>${data.pillars.map((p) => `<th>${p.label}</th>`).join("")}</tr></thead>
      <tbody>
        ${row("干支", (p) => `<strong>${escapeHtml(p.gz)}</strong>`)}
        ${row("五行", (p) => escapeHtml(p.wx))}
        ${row("纳音", (p) => escapeHtml(p.nayin))}
        ${row("十神", (p) => escapeHtml(p.shishen))}
        ${row("藏干", (p) => escapeHtml(p.hide || "—"))}
      </tbody>
    </table></div>
    <h3 class="result-subtitle">五行分布（八个明字）</h3>
    <div class="element-bars">${bars}</div>
    <h3 class="result-subtitle">计算链</h3>
    <ol class="calc-chain">
      <li>公历 ${escapeHtml(data.solarText)} → 农历${escapeHtml(data.lunarText)}。</li>
      <li>以${escapeHtml(data.jieqiText)}定时令，排出年、月、日、时四柱。</li>
      <li>四柱：${data.pillars.map((p) => escapeHtml(p.gz)).join(" · ")}。</li>
      <li>按四柱八个明字统计五行，不计藏干权重。</li>
    </ol>
    ${assumptionList(data.assumptions)}
    ${resultActions()}
  </div>`;
}

function renderZhaixiangResult(data) {
  const cells = data.grid.map((cell) => {
    if (!cell) {
      return `<div class="bagua-cell is-center"><span>宅卦</span><strong>${escapeHtml(data.houseGua)}</strong><em>坐${escapeHtml(data.sit)}</em></div>`;
    }
    return `<div class="bagua-cell ${cell.good ? "is-good" : "is-bad"}"><span>${escapeHtml(cell.dir)} · ${escapeHtml(cell.gua)}</span><strong>${escapeHtml(cell.star)}</strong><em>${escapeHtml(cell.grade)}</em></div>`;
  }).join("");
  const yearChips = (list) => list.length
    ? list.map((year) => `<span class="year-chip">${year}</span>`).join("")
    : "—";
  const yearGroups = data.byGua.map((g) => `<div class="year-group">
    <h4>${escapeHtml(g.gua)}命 · ${escapeHtml(g.group)}</h4>
    <p><b>男：</b>${yearChips(g.male)}</p>
    <p><b>女：</b>${yearChips(g.female)}</p>
  </div>`).join("");
  return `<div class="result result-rich">
    <div class="result-head"><strong>${escapeHtml(data.houseGua)}宅</strong><span>坐${escapeHtml(data.sit)}向${escapeHtml(data.face)} · ${escapeHtml(data.houseGroup)}宅</span></div>
    <div class="result-meta">
      <span>你的命卦：${escapeHtml(data.mingGua)}（${escapeHtml(data.mingGroup)}命）</span>
      <span class="${data.matched ? "is-good" : "is-bad"}">${data.matched ? "宅命相配" : "宅命不配"}</span>
      <span class="result-tag is-real">确定性计算</span>
    </div>
    <p class="result-input">输入：${escapeHtml(data.input)}</p>
    <h3 class="result-subtitle">八方位 · 大游年</h3>
    <div class="bagua-grid">${cells}</div>
    <h3 class="result-subtitle">适配出生年（1940–2030）</h3>
    <div class="year-group-grid">${yearGroups}</div>
    <h3 class="result-subtitle">计算链</h3>
    <ol class="calc-chain">
      <li>坐${escapeHtml(data.sit)}向${escapeHtml(data.face)} → 宅卦${escapeHtml(data.houseGua)}（${escapeHtml(data.houseGroup)}宅）。</li>
      <li>出生年 + 性别 → 命卦${escapeHtml(data.mingGua)}（${escapeHtml(data.mingGroup)}命）。</li>
      <li>宅卦 ${escapeHtml(data.houseGua)}（${escapeHtml(data.houseGroup)}宅）+ 命卦 ${escapeHtml(data.mingGua)}（${escapeHtml(data.mingGroup)}命）→ ${data.houseGroup === data.mingGroup ? "同组相配" : "跨组不配"}。</li>
      <li>按大游年歌排出八方星曜，生气、天医、延年、伏位为吉。</li>
    </ol>
    ${assumptionList(data.assumptions)}
    ${resultActions()}
  </div>`;
}

function renderXingmingResult(data) {
  const rows = data.grids.map((g) => {
    const gradeClass = g.grade === "吉" ? "is-good" : g.grade === "半吉" ? "is-half" : "is-bad";
    return `<tr><th>${g.label}</th><td>${g.strokes}</td><td>${g.element}</td><td>${g.number}</td><td><span class="fortune ${gradeClass}">${g.grade}</span></td></tr>`;
  }).join("");
  const chars = data.chars.map((c) => `${c.ch}（${c.trad} · ${c.strokes}画）`).join("　");
  return `<div class="result result-rich">
    <div class="result-head"><strong>${escapeHtml(data.fullname)}</strong><span>${escapeHtml(data.surname)}姓 · ${escapeHtml(data.given)}名</span></div>
    <div class="result-meta"><span>三才：${data.sancai.map((el) => escapeHtml(el)).join(" · ")}</span><span>五格吉凶：吉 ${data.summary.吉} / 半吉 ${data.summary.半吉} / 凶 ${data.summary.凶}</span><span class="result-tag is-real">确定性计算</span></div>
    <p class="result-input">笔画：${escapeHtml(chars)}</p>
    <div class="result-table-wrap"><table class="result-table grid-table">
      <thead><tr><th>格</th><th>笔画</th><th>五行</th><th>数理</th><th>吉凶</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <h3 class="result-subtitle">计算链</h3>
    <ol class="calc-chain">
      <li>${escapeHtml(data.fullname)} → ${escapeHtml(data.surname)}（${data.surname.length === 2 ? "复姓" : "单姓"}）+ ${escapeHtml(data.given)}（${data.given.length === 2 ? "双名" : "单名"}）。</li>
      <li>逐字转繁体常用字，取笔画：${data.chars.map((c) => `${escapeHtml(c.ch)}${c.strokes}`).join(" · ")}。</li>
      <li>按五格公式得到天格、人格、地格、外格、总格。</li>
      <li>以个位数取五行，按 81 数理简表判吉凶，并合成三才。</li>
    </ol>
    ${assumptionList(data.assumptions)}
    ${resultActions()}
  </div>`;
}

function mockResultTemplate(toolId, values) {
  const tool = toolById(toolId);
  const detail = TOOL_RESULT_COPY[tool.id] || TOOL_RESULT_COPY.huxing;
  return `<div class="result result-demo">
    <div class="result-head"><strong class="result-sample">交互样张</strong><span>${tool.name} · 未接入本地计算</span></div>
    <p class="result-input">输入回显：${escapeHtml(inputEcho(tool, values))}</p>
    <p class="result-demo-note">下方为固定示例结构，内容不依据本次输入生成。</p>
    <dl>
      <dt>${detail[0].k}</dt><dd>${detail[0].v}</dd>
      <dt>${detail[1].k}</dt><dd>${detail[1].v}</dd>
      <dt>可以怎么做</dt><dd>先记录这份结果，再回到对应知识指南核对概念；涉及实际居住或健康问题，以现场采光、动线与专业意见为准。</dd>
      <dt>这套方法不能解释</dt><dd>不能预测具体事件，也不能替代医疗、法律、投资或婚姻决策。</dd>
    </dl>
    ${resultActions()}
    <small>这个工具目前是交互样张：展示表单与结果结构，未调用任何模型，也未上传你的输入。</small>
  </div>`;
}

window.addEventListener("hashchange", render);

nav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-nav]");
  if (!button) return;
  const routes = { home: "#/", knowledge: "#/knowledge", tools: "#/tools", about: "#/about" };
  location.hash = routes[button.dataset.nav] || "#/";
});

const compareLink = document.getElementById("compare-link");
if (compareLink) compareLink.addEventListener("click", () => {
  window.location.href = "../index.html";
});

/* ---- 阅读进度与页眉状态 ---- */
const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.querySelector(".site-header");
let scrollTicking = false;

function updateScrollUI() {
  const root = document.documentElement;
  const max = root.scrollHeight - root.clientHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, root.scrollTop / max)) : 0;
  if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
  if (siteHeader) siteHeader.classList.toggle("is-scrolled", root.scrollTop > 6);
  scrollTicking = false;
}

function handleScroll() {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateScrollUI);
  }
}

window.addEventListener("scroll", handleScroll, { passive: true });
window.addEventListener("resize", handleScroll);

/* ---- 结果分数滚动 ---- */
render();
