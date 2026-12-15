/* 观象 · 本地确定性计算
   只做三类规则：四柱八字、八宅宅命、姓名五格。
   不联网、不调用模型；所有结论都能在结果页看到换算步骤。 */
(function (global) {
  "use strict";

  const STEM_ELEMENT = { 甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土", 己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水" };
  const BRANCH_ELEMENT = { 子: "水", 丑: "土", 寅: "木", 卯: "木", 辰: "土", 巳: "火", 午: "火", 未: "土", 申: "金", 酉: "金", 戌: "土", 亥: "水" };

  const GUA = {
    坎: { num: 1, dir: "北", group: "东四", element: "水" },
    坤: { num: 2, dir: "西南", group: "西四", element: "土" },
    震: { num: 3, dir: "东", group: "东四", element: "木" },
    巽: { num: 4, dir: "东南", group: "东四", element: "木" },
    乾: { num: 6, dir: "西北", group: "西四", element: "金" },
    兑: { num: 7, dir: "西", group: "西四", element: "金" },
    艮: { num: 8, dir: "东北", group: "西四", element: "土" },
    离: { num: 9, dir: "南", group: "东四", element: "火" }
  };
  const NUM_TO_GUA = { 1: "坎", 2: "坤", 3: "震", 4: "巽", 6: "乾", 7: "兑", 8: "艮", 9: "离" };

  const DIRECTIONS = {
    坐北朝南: { sit: "北", face: "南", house: "坎" },
    坐南朝北: { sit: "南", face: "北", house: "离" },
    坐东朝西: { sit: "东", face: "西", house: "震" },
    坐西朝东: { sit: "西", face: "东", house: "兑" },
    坐东北朝西南: { sit: "东北", face: "西南", house: "艮" },
    坐西南朝东北: { sit: "西南", face: "东北", house: "坤" },
    坐东南朝西北: { sit: "东南", face: "西北", house: "巽" },
    坐西北朝东南: { sit: "西北", face: "东南", house: "乾" }
  };

  /* 大游年：宅卦 → 八方星曜 */
  const STARS = {
    乾: { 乾: "伏位", 坎: "六煞", 艮: "天医", 震: "五鬼", 巽: "祸害", 离: "绝命", 坤: "延年", 兑: "生气" },
    坎: { 坎: "伏位", 艮: "五鬼", 震: "天医", 巽: "生气", 离: "延年", 坤: "绝命", 兑: "祸害", 乾: "六煞" },
    艮: { 艮: "伏位", 震: "六煞", 巽: "绝命", 离: "祸害", 坤: "生气", 兑: "延年", 乾: "天医", 坎: "五鬼" },
    震: { 震: "伏位", 巽: "延年", 离: "生气", 坤: "祸害", 兑: "绝命", 乾: "五鬼", 坎: "天医", 艮: "六煞" },
    巽: { 巽: "伏位", 离: "天医", 坤: "五鬼", 兑: "六煞", 乾: "祸害", 坎: "生气", 艮: "绝命", 震: "延年" },
    离: { 离: "伏位", 坤: "六煞", 兑: "五鬼", 乾: "绝命", 坎: "延年", 艮: "祸害", 震: "生气", 巽: "天医" },
    坤: { 坤: "伏位", 兑: "天医", 乾: "延年", 坎: "绝命", 艮: "生气", 震: "祸害", 巽: "五鬼", 离: "六煞" },
    兑: { 兑: "伏位", 乾: "生气", 坎: "祸害", 艮: "延年", 震: "绝命", 巽: "六煞", 离: "五鬼", 坤: "天医" }
  };
  const GOOD_STARS = new Set(["生气", "天医", "延年", "伏位"]);
  const GRID_ORDER = ["巽", "离", "坤", "震", null, "兑", "艮", "坎", "乾"];

  /* 复姓简繁归一：同时收录简体、繁体、異體，避免「歐陽娜娜」被當單姓 */
  const COMPOUND_SURNAMES_RAW = [
    "欧阳","歐陽", "司马","司馬", "上官", "诸葛","諸葛", "东方","東方", "皇甫",
    "尉迟","尉遲", "公孙","公孫", "慕容", "长孙","長孫", "宇文", "司徒", "司空",
    "夏侯", "令狐", "轩辕","軒轅", "端木", "独孤","獨孤", "南宫","南宮", "西门","西門",
    "百里", "呼延", "东郭","東郭", "羊舌", "微生", "梁丘", "左丘", "东门","東門",
    "南门","南門", "万俟","萬俟", "闻人","聞人", "澹台","澹臺", "公冶", "宗政",
    "濮阳","濮陽", "淳于", "单于","單于", "太叔", "申屠", "公羊", "仲孙","仲孫",
    "钟离","鍾離", "闾丘","閭丘", "壤驷", "公良", "漆雕", "乐正","樂正", "宰父",
    "谷梁","穀梁", "拓跋", "夹谷","夾谷", "段干", "南荣","南榮", "第五"
  ];
  const COMPOUND_SURNAMES = new Set(COMPOUND_SURNAMES_RAW.map((s) => s.replace(/\s/g, "")));

  /* 81 数理：常见简表，各流派略有差异 */
  const HALF_GOOD = new Set([27, 30, 38, 51, 55, 58, 71, 75, 77, 78]);
  const BAD = new Set([
    2, 4, 9, 10, 12, 14, 19, 20, 22, 26, 28, 34, 36, 40, 42, 43, 44, 46, 49, 50,
    53, 54, 56, 59, 60, 62, 64, 66, 69, 70, 72, 74, 76, 79, 80
  ]);

  function pad(n) { return String(n).padStart(2, "0"); }

  function parseDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
    if (!match) throw new Error("请填写有效的出生日期。");
    const y = Number(match[1]);
    const m = Number(match[2]);
    const d = Number(match[3]);
    if (y < 1900 || y > 2100) throw new Error("出生年份请填写 1900 至 2100 之间。");
    const probe = new Date(y, m - 1, d);
    if (probe.getFullYear() !== y || probe.getMonth() !== m - 1 || probe.getDate() !== d) {
      throw new Error("这个日期不存在，请重新检查。");
    }
    return { y, m, d };
  }

  function parseTime(value) {
    const match = /^(\d{2}):(\d{2})$/.exec(String(value || ""));
    if (!match) return { h: 12, min: 0, assumed: true };
    const h = Number(match[1]);
    const min = Number(match[2]);
    if (h > 23 || min > 59) throw new Error("出生时间格式不正确。");
    return { h, min, assumed: false };
  }

  function elementOfGan(gan) { return STEM_ELEMENT[gan] || ""; }

  function bazi(values) {
    if (!global.Solar) throw new Error("排盘库尚未加载，请刷新页面后重试。");
    const { y, m, d } = parseDate(values.date);
    const time = parseTime(values.time);
    let solar;
    try {
      solar = global.Solar.fromYmdHms(y, m, d, time.h, time.min, 0);
    } catch (err) {
      throw new Error("这组日期无法排盘，请检查后重试。");
    }
    const lunar = solar.getLunar();
    const eight = lunar.getEightChar();
    const raw = [
      { label: "年柱", gz: eight.getYear(), wx: eight.getYearWuXing(), nayin: eight.getYearNaYin(), shishen: eight.getYearShiShenGan(), hide: eight.getYearHideGan() },
      { label: "月柱", gz: eight.getMonth(), wx: eight.getMonthWuXing(), nayin: eight.getMonthNaYin(), shishen: eight.getMonthShiShenGan(), hide: eight.getMonthHideGan() },
      { label: "日柱", gz: eight.getDay(), wx: eight.getDayWuXing(), nayin: eight.getDayNaYin(), shishen: "日主", hide: eight.getDayHideGan() },
      { label: "时柱", gz: eight.getTime(), wx: eight.getTimeWuXing(), nayin: eight.getTimeNaYin(), shishen: eight.getTimeShiShenGan(), hide: eight.getTimeHideGan() }
    ];
    const pillars = raw.map((item) => ({
      label: item.label,
      gz: item.gz,
      wx: item.wx,
      nayin: item.nayin,
      shishen: item.shishen,
      hide: (item.hide || []).join("、")
    }));
    const counts = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
    pillars.forEach((pillar) => {
      Array.from(pillar.wx || "").forEach((el) => {
        if (counts[el] != null) counts[el] += 1;
      });
    });
    /* 月柱以「节」为界，解释用 getPrevJie 而非 getPrevJieQi（后者含中气） */
    const prev = typeof lunar.getPrevJie === "function" ? lunar.getPrevJie() : null;
    const jieqiName = prev ? prev.getName() : "";
    const jieqiDate = prev ? prev.getSolar().toYmd() : "";
    const jieqiText = jieqiName ? `${jieqiName}（${jieqiDate}）` : "未识别";
    const solarText = `${y}-${pad(m)}-${pad(d)} ${pad(time.h)}:${pad(time.min)}`;
    const assumptions = [
      "年柱以立春为界，月柱按节气（节）划分，日柱按公历日期换算。",
      "五行统计只计四柱八个明字，未计藏干与月令权重。"
    ];
    if (time.assumed) assumptions.unshift("未填出生时间，时柱按 12:00 计算；补充时辰后时柱可能变化。");
    assumptions.push("演示版不展开大运、流年与神煞吉凶。");
    return {
      name: values.name || "",
      solarText,
      lunarText: lunar.toString(),
      zodiac: lunar.getYearShengXiao(),
      jieqiText,
      pillars,
      counts,
      dayMaster: { gan: eight.getDayGan(), element: elementOfGan(eight.getDayGan()) },
      assumptions,
      input: `公历 ${solarText}${values.gender ? ` · ${values.gender}` : ""}`
    };
  }

  function mingGua(year, gender) {
    if (!Number.isInteger(year)) throw new Error("出生年份必须是整数。");
    if (year < 1900 || year > 2099) throw new Error("命卦目前支持 1900 至 2099 年。");
    const yy = year % 100;
    let n;
    if (year <= 1999) {
      n = gender === "男" ? (100 - yy) % 9 : (yy - 4) % 9;
    } else {
      n = gender === "男" ? (99 - yy) % 9 : (yy + 6) % 9;
    }
    /* JavaScript 负数取模仍为负（如 -3 % 9 === -3），统一归一到 [0,8] */
    n = ((n % 9) + 9) % 9;
    if (n === 0) n = 9;
    if (n === 5) return gender === "男" ? "坤" : "艮";
    return NUM_TO_GUA[n];
  }

  function zhaixiang(values) {
    const direction = DIRECTIONS[values.facing];
    if (!direction) throw new Error("请选择住宅坐向。");
    const year = Number(values.year);
    if (!Number.isInteger(year)) throw new Error("出生年份必须是整数。");
    if (year < 1900 || year > 2099) throw new Error("出生年份请填写 1900 至 2099 之间。");
    const gender = values.gender;
    if (gender !== "男" && gender !== "女") throw new Error("宅命换算需要选择性别。");

    const house = GUA[direction.house];
    const ownGua = mingGua(year, gender);
    const own = GUA[ownGua];
    const matched = house.group === own.group;
    const stars = STARS[direction.house];

    const grid = GRID_ORDER.map((gua) => {
      if (!gua) return null;
      const star = stars[gua];
      return {
        gua,
        dir: GUA[gua].dir,
        star,
        grade: GOOD_STARS.has(star) ? "吉" : "凶",
        good: GOOD_STARS.has(star)
      };
    });

    const groupGuas = Object.keys(GUA).filter((gua) => GUA[gua].group === house.group).sort((a, b) => GUA[a].num - GUA[b].num);
    const byGua = groupGuas.map((gua) => {
      const male = [];
      const female = [];
      for (let y = 1940; y <= 2030; y += 1) {
        if (mingGua(y, "男") === gua) male.push(y);
        if (mingGua(y, "女") === gua) female.push(y);
      }
      return { gua, group: GUA[gua].group, male, female };
    });

    return {
      sit: direction.sit,
      face: direction.face,
      houseGua: direction.house,
      houseGroup: house.group,
      mingGua: ownGua,
      mingGroup: own.group,
      matched,
      grid,
      byGua,
      input: `坐${direction.sit}向${direction.face} · ${year} 年 · ${gender}`,
      assumptions: [
        "命卦按公历年份计算，未按立春分界；1–2 月初出生者建议用专业排盘复核。",
        "宅命相配是八宅法的常用判断，实际还需结合门、主、灶与外部环境。",
        "适配年份按 1940–2030 计算；男女命卦不同，需分别查看。"
      ]
    };
  }

  function normalize81(n) {
    const v = Number(n) || 0;
    if (v <= 0) return 0;
    return ((v - 1) % 81) + 1;
  }

  function fortuneGrade(n) {
    const num = normalize81(n);
    if (BAD.has(num)) return "凶";
    if (HALF_GOOD.has(num)) return "半吉";
    return "吉";
  }

  function elementOfNumber(n) {
    const last = n % 10;
    return { 1: "木", 2: "木", 3: "火", 4: "火", 5: "土", 6: "土", 7: "金", 8: "金", 9: "水", 0: "水" }[last];
  }

  function xingming(values) {
    if (!global.cnchar || !global.cnchar.stroke) throw new Error("笔画库尚未加载，请刷新页面后重试。");
    const raw = String(values.fullname || "").replace(/\s+/g, "");
    if (!/^[\u3400-\u9fff]{2,4}$/.test(raw)) throw new Error("请输入 2–4 个汉字的完整姓名。");
    const chars = Array.from(raw);
    const surnameLen = COMPOUND_SURNAMES.has(chars.slice(0, 2).join("")) ? 2 : 1;
    const givenLen = chars.length - surnameLen;
    if (givenLen < 1 || givenLen > 2) throw new Error("姓名结构暂支持单姓/复姓 + 单名/双名。");

    const strokeOf = (ch) => {
      let trad = ch;
      try {
        if (global.cnchar.convert && global.cnchar.convert.simpleToTrad) {
          trad = global.cnchar.convert.simpleToTrad(ch) || ch;
        }
      } catch (err) {
        trad = ch;
      }
      let strokes = global.cnchar.stroke(trad);
      if (!strokes) strokes = global.cnchar.stroke(ch);
      if (!strokes) throw new Error(`「${ch}」的笔画暂未收录，请换用常用字或人工核对。`);
      return { ch, trad, strokes };
    };

    const surnameChars = chars.slice(0, surnameLen).map(strokeOf);
    const givenChars = chars.slice(surnameLen).map(strokeOf);
    const ss = surnameChars.map((c) => c.strokes);
    const gs = givenChars.map((c) => c.strokes);
    const sum = (arr) => arr.reduce((a, b) => a + b, 0);

    const tian = surnameLen === 1 ? ss[0] + 1 : ss[0] + ss[1];
    const ren = ss[ss.length - 1] + gs[0];
    const di = givenLen === 1 ? gs[0] + 1 : gs[0] + gs[1];
    const zong = sum(ss) + sum(gs);
    const wai = givenLen === 1
      ? (surnameLen === 1 ? 2 : ss[0] + 1)
      : (surnameLen === 1 ? gs[1] + 1 : ss[0] + gs[1]);

    const grids = [
      { key: "tian", label: "天格", strokes: tian },
      { key: "ren", label: "人格", strokes: ren },
      { key: "di", label: "地格", strokes: di },
      { key: "wai", label: "外格", strokes: wai },
      { key: "zong", label: "总格", strokes: zong }
    ].map((item) => ({
      ...item,
      number: normalize81(item.strokes),
      element: elementOfNumber(item.strokes),
      grade: fortuneGrade(item.strokes)
    }));

    const sancai = [elementOfNumber(tian), elementOfNumber(ren), elementOfNumber(di)];
    const summary = { 吉: 0, 半吉: 0, 凶: 0 };
    grids.forEach((grid) => { summary[grid.grade] += 1; });

    return {
      fullname: raw,
      surname: surnameChars.map((c) => c.ch).join(""),
      given: givenChars.map((c) => c.ch).join(""),
      chars: surnameChars.concat(givenChars),
      grids,
      sancai,
      summary,
      input: `${raw} · ${surnameLen === 2 ? "复姓" : "单姓"}${givenLen === 2 ? "双名" : "单名"}`,
      assumptions: [
        "笔画按繁体常用字计算，未做康熙部首折算（如氵、艹等偏旁可能有一画之差）。",
        "81 数理采用常见简表，各流派略有差异；全吉或全凶都不直接对应现实吉凶。",
        "结果用于姓名结构演示，不构成改名或现实决策建议。"
      ]
    };
  }

  global.GUANXIANG_CALC = { bazi, zhaixiang, xingming };
})(window);
