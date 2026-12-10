/*!
 * salvage.js — 물에 젖은 기록물 응급구조 대장의 셈.
 * 화면(app.js)은 이 파일의 analyze·toCsv·AXES·classifyRow·rowVerdict 만 쓴다. 서버·외부 요청 없음.
 *
 * 근거는 다음이다.
 *  · 국가기록원 「기록물 재난 대응 매뉴얼」과 문화재청·국립문화재연구원의 수해 기록물 응급처리 지침은
 *    물에 젖은 종이 기록물을 발견 뒤 48시간 안에 동결 보관(또는 진공동결건조)으로 넘기도록 정한다.
 *    젖은 종이는 48시간을 넘기면 곰팡이와 블록화(서로 붙어 굳음)가 시작되고, 72시간을 넘기면
 *    복원 비용이 급격히 오른다.
 *  · 같은 지침은 재질을 먼저 가르라고 한다 — 종이·사진·필름·가죽·직물·양피지는 동결 보관이
 *    원칙이고, 자기매체(테이프·디스크)와 광매체(CD·DVD)는 동결하면 안 되며 젖은 상태로 두지 않고
 *    48시간 안에 상온 건조해야 한다. 사진(특히 유리건판·네거티브)은 동결 전에 분리·완충 포장한다.
 *  · 초동 조치는 발견 즉시 신고, 전원 차단, 오염수 접촉 최소화, 젖은 기록물끼리 붙지 않게 분리,
 *    상자째 옮기지 않고 내용물을 옮기기, 현장 사진과 목록 남기기다.
 *  · 곰팡이는 습도 70% 이상에서 48~72시간 뒤 발생한다. 곰팡이가 핀 기록물은 격리하고 보호구를
 *    착용해야 하며, 다른 기록물과 같은 공간에 두지 않는다.
 *
 * 이 도구는 대장에 적힌 시각과 재질만 센다. 기록물의 복원 가능성이나 담당자의 책임을 판정하지
 * 않으며, 재난 조사·감사를 대신하지 않는다. 기관의 재난 대응 매뉴얼이 다른 시한을 두면 그 값이
 * 우선이고, 낮은 점수는 “이 대장으로는 응급구조가 제때 됐는지 확인할 수 없다”는 뜻이다.
 */

export const VERSION = "1.0.0";
export const RULE_DATE = "2026-12-10";
export const HOLD_LIMIT_H = 48;

export const AXES = [
  { key: "incident", ko: "사건·위치", en: "Incident & place", max: 12 },
  { key: "report", ko: "신고·초동", en: "Report & first action", max: 12 },
  { key: "material", ko: "재질 분류", en: "Material", max: 12 },
  { key: "window", ko: "48시간", en: "48-hour window", max: 18 },
  { key: "freeze", ko: "동결·건조", en: "Freeze & dry", max: 14 },
  { key: "mold", ko: "곰팡이", en: "Mould", max: 12 },
  { key: "evidence", ko: "기록·안전", en: "Record & safety", max: 10 },
  { key: "review", ko: "검토·보고", en: "Review", max: 10 },
];

const COLS = {
  no: ["사건번호", "사고번호", "관리번호", "처리번호", "incident no", "case no", "ref", "no", "id"],
  title: ["사건명", "위치", "서고", "구역", "장소", "사고명", "location", "area", "place", "incident", "site"],
  found: ["발견일시", "발견", "발견시각", "found at", "found", "discovered"],
  reported: ["신고일시", "보고일시", "신고", "보고", "reported", "reported at"],
  material: ["재질", "매체", "재료", "유형", "material", "medium", "type"],
  qty: ["수량", "건수", "상자", "권", "items", "quantity", "boxes", "qty"],
  condition: ["상태", "젖은정도", "피해정도", "condition", "wetness", "damage"],
  packing: ["포장일시", "이송일시", "반출일시", "포장", "packed at", "moved at", "packed", "packing"],
  frozen: ["동결일시", "냉동일시", "동결", "frozen at", "frozen", "freezing"],
  method: ["건조방식", "처리방식", "조치", "drying method", "treatment", "method"],
  mold: ["곰팡이", "곰팡이발생", "곰팡이일시", "mold", "mould", "mold at", "mould at"],
  photo: ["사진기록", "사진 기록", "현장사진", "현장 사진", "사진", "photo", "photos", "photo record", "documented"],
  safety: ["안전조치", "안전", "보호구", "격리", "safety", "ppe", "isolation"],
  staff: ["담당자", "조치자", "책임자", "staff", "handler", "lead"],
  reviewer: ["검토자", "확인자", "reviewer", "checked by"],
  reviewDate: ["검토일", "확인일", "보고일", "review date", "checked on"],
  note: ["비고", "메모", "note", "remark"],
};

const norm = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim();
const low = (s) => norm(s).toLowerCase();
const hkey = (s) => low(s).replace(/[\s·・.()\-_/[\]%]/g, "");

const NONE = /^(없음|없|무|미기재|미정|미해당|해당\s*없음|해당없음|비해당|no|none|n|-|—|na|n\/a|not set|not applicable)$/i;

function splitLines(text) {
  return String(text || "").replace(/\r\n?/g, "\n").split("\n").filter((l) => l.trim() !== "");
}

function detectDelim(line) {
  const tabs = (line.match(/\t/g) || []).length;
  const commas = (line.match(/,/g) || []).length;
  return tabs > commas ? "\t" : ",";
}

export function parseCsvLine(line, delim) {
  const out = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === delim) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out.map((v) => v.trim());
}

function mapHeader(header) {
  const keys = header.map(hkey);
  const map = {};
  const used = new Set();
  for (const [field, aliases] of Object.entries(COLS)) {
    const idx = keys.findIndex((h, i) => !used.has(i) && aliases.some((a) => hkey(a) === h));
    if (idx >= 0) { map[field] = idx; used.add(idx); }
  }
  return map;
}

export function parseTable(text) {
  const lines = splitLines(text);
  if (!lines.length) return { ok: false, error: "empty" };
  const delim = detectDelim(lines[0]);
  const header = parseCsvLine(lines[0], delim);
  const map = mapHeader(header);
  if (map.no === undefined && map.title === undefined) return { ok: false, error: "header" };
  const fields = Object.keys(COLS);
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cells = parseCsvLine(lines[i], delim);
    if (cells.every((c) => c === "")) continue;
    const rec = { i: rows.length + 1, line: i + 1 };
    for (const f of fields) rec[`${f}Raw`] = map[f] === undefined ? "" : norm(cells[map[f]]);
    rows.push(rec);
  }
  if (!rows.length) return { ok: false, error: "empty" };
  return { ok: true, header, map, rows, delim };
}

/* ── 값 해석 ─────────────────────────────────────────── */
export function hasText(raw) {
  const s = norm(raw);
  return !!s && !NONE.test(low(s));
}

export function parseDateTime(raw) {
  const s = norm(raw);
  if (!s || NONE.test(low(s))) return null;
  const d = s.match(/(\d{4})\D{1,3}(\d{1,2})\D{1,3}(\d{1,2})/);
  if (!d) return null;
  const y = Number(d[1]);
  const mo = Number(d[2]);
  const day = Number(d[3]);
  if (mo < 1 || mo > 12 || day < 1 || day > 31) return null;
  const rest = s.slice(d.index + d[0].length);
  const t = rest.match(/(\d{1,2})\s*[:시]\s*(\d{1,2})/);
  let hh = 0;
  let mm = 0;
  if (t) {
    hh = Number(t[1]);
    mm = Number(t[2]);
    if (hh > 23) hh = 23;
    if (mm > 59) mm = 59;
  }
  return Date.UTC(y, mo - 1, day, hh, mm);
}

export function hoursBetween(a, b) {
  if (a === null || b === null) return null;
  return Math.round(((b - a) / 3600000) * 10) / 10;
}

/* ── 재질 ─────────────────────────────────────────────── */
export const MATERIALS = ["paper", "photo", "film", "magnetic", "optical", "leather", "textile", "parchment", "blueprint"];

export function materialOf(raw) {
  const s = low(raw);
  if (!s) return null;
  if (/(광디스크|광매체|시디|디브이디|cd|dvd|optical|blu-ray|블루레이)/.test(s)) return "optical";
  if (/(자기매체|자기|테이프|카세트|비디오|하드|디스크|디스켓|lto|ssd|hdd|magnetic|tape|cassette|video|hard disk|diskette)/.test(s)) return "magnetic";
  if (/(청사진|도면|설계도|blueprint|drawing|plan)/.test(s)) return "blueprint";
  if (/(마이크로필름|영화필름|필름|microfilm|film reel|movie)/.test(s)) return "film";
  if (/(사진|유리건판|네거티브|슬라이드|포지티브|photo|photograph|negative|slide|plate)/.test(s)) return "photo";
  if (/(양피지|파치먼트|parchment|vellum)/.test(s)) return "parchment";
  if (/(가죽|leather)/.test(s)) return "leather";
  if (/(직물|천|섬유|족자|깃발|현수막|textile|fabric|flag|banner|cloth)/.test(s)) return "textile";
  if (/(종이|서류|문서|도서|책|신문|잡지|paper|document|book|newspaper|journal|file)/.test(s)) return "paper";
  return null;
}

/* 동결 보관이 원칙인 재질 — 자기·광매체만 예외다. */
export function freezeSuitable(material) {
  if (!material) return null;
  return !(material === "magnetic" || material === "optical");
}

const round1 = (v) => Math.round(v * 10) / 10;
const r1 = (v) => Math.round(v * 10) / 10;

/* ── 행의 성격 ───────────────────────────────────────── */
export function classifyRow(row, ledger = null) {
  const found = parseDateTime(row.foundRaw);
  const reported = parseDateTime(row.reportedRaw);
  const packed = parseDateTime(row.packingRaw);
  const frozen = parseDateTime(row.frozenRaw);
  const moldAt = parseDateTime(row.moldRaw);
  const reviewAt = parseDateTime(row.reviewDateRaw);

  const material = materialOf(row.materialRaw);
  const freeze = freezeSuitable(material);
  const reportH = hoursBetween(found, reported);
  const holdAt = packed !== null && frozen !== null ? Math.min(packed, frozen) : (frozen !== null ? frozen : packed);
  const holdH = hoursBetween(found, holdAt);
  const moldH = hoursBetween(found, moldAt);
  const moldRef = frozen !== null ? frozen : packed;
  const moldLate = moldAt !== null && moldRef !== null && moldAt < moldRef;
  const moldNoHold = moldAt !== null && holdAt === null;

  const method = low(row.methodRaw);
  const methodNone = !hasText(row.methodRaw);
  const methodFreeze = /(동결|냉동|진공|freeze|freezing|lyophil|vacuum)/.test(method);
  const methodAir = /(건조|상온|제습|선풍|air|dry|dehumid|fan)/.test(method);

  const moldPresent = moldAt !== null || /(있|발생|핌|yes|y|확인)/i.test(norm(row.moldRaw)) && hasText(row.moldRaw);
  const safetyText = low(row.safetyRaw);
  const isolation = /(격리|보호구|마스크|장갑|ppe|mask|glove|isolat)/.test(safetyText);

  return {
    found, reported, packed, frozen, moldAt, reviewAt,
    material, freeze, reportH, holdH, moldH, moldLate, moldNoHold,
    method, methodNone, methodFreeze, methodAir,
    moldPresent, isolation,
    hasNo: hasText(row.noRaw),
    hasPlace: hasText(row.titleRaw),
    hasFound: found !== null,
    hasReport: reported !== null,
    hasMaterial: !!material,
    hasMaterialText: hasText(row.materialRaw),
    hasQty: hasText(row.qtyRaw),
    hasCondition: hasText(row.conditionRaw),
    hasPacking: packed !== null,
    hasFrozen: frozen !== null,
    hasMethod: !methodNone,
    hasMold: moldAt !== null,
    hasPhoto: hasText(row.photoRaw),
    hasSafety: hasText(row.safetyRaw),
    hasStaff: hasText(row.staffRaw),
    hasReviewer: hasText(row.reviewerRaw),
    hasReviewDate: reviewAt !== null,
    reportLate: reportH !== null && reportH > 2,
    reportVeryLate: reportH !== null && reportH > 24,
    holdMissing: holdAt === null,
    holdOver: holdH !== null && holdH > HOLD_LIMIT_H,
    holdVeryOver: holdH !== null && holdH > 72,
    freezeMissing: freeze === true && frozen === null,
    freezeWrong: freeze === false && frozen !== null,
    dryMissing: freeze === false && !methodAir && !methodNone ? true : freeze === false && methodNone,
    moldRisk: moldPresent && (moldNoHold || moldLate),
    moldNoSafety: moldPresent && !isolation,
    reviewBefore: reviewAt !== null && found !== null && Math.floor(reviewAt / 86400000) < Math.floor(found / 86400000),
  };
}

/* ── 점수 ─────────────────────────────────────────────── */
export function gradeOf(score) {
  if (score >= 95) return "A+";
  if (score >= 85) return "A";
  if (score >= 75) return "B";
  if (score >= 60) return "C";
  return "D";
}

export function bandOf(score, blocked = false) {
  if (blocked) return "blocked";
  if (score >= 90) return "ready";
  if (score >= 70) return "partial";
  return "poor";
}

export function analyze(text) {
  const table = parseTable(text);
  if (!table.ok) return { ok: false, error: table.error };
  const rows = table.rows;
  const noCount = new Map();
  for (const r of rows) {
    const k = norm(r.noRaw).toUpperCase();
    if (k) noCount.set(k, (noCount.get(k) || 0) + 1);
  }

  const findings = [];
  const add = (code, severity, row, data = {}) => {
    let f = findings.find((x) => x.code === code);
    if (!f) { f = { code, severity, rows: [], data: {} }; findings.push(f); }
    if (row != null && !f.rows.includes(row)) f.rows.push(row);
    for (const [k, v] of Object.entries(data)) {
      if (Array.isArray(v)) f.data[k] = [...new Set([...(f.data[k] || []), ...v])];
      else if (typeof v === "number") f.data[k] = f.data[k] === undefined ? v : Math.max(v, f.data[k]);
      else if (f.data[k] === undefined) f.data[k] = v;
    }
    const rank = { high: 3, med: 2, low: 1 };
    if (rank[severity] > rank[f.severity]) f.severity = severity;
  };

  const flags = Object.fromEntries(AXES.map((a) => [a.key, new Set()]));
  const flag = (axis, row) => flags[axis].add(row);

  for (const r of rows) {
    const c = classifyRow(r, noCount);
    const name = { sample: r.titleRaw || `#${r.i}` };

    /* 1 — 사건·위치 */
    if (!c.hasNo) { flag("incident", r.i); add("no_missing", "high", r.i, { sample: r.titleRaw || `#${r.i}` }); }
    if (!c.hasPlace) { flag("incident", r.i); add("place_missing", "high", r.i, { sample: r.noRaw || `#${r.i}` }); }
    if (!c.hasFound) { flag("incident", r.i); add("found_missing", "high", r.i, name); }
    if (c.hasNo && noCount.get(norm(r.noRaw).toUpperCase()) > 1) { flag("incident", r.i); add("dup_no", "high", r.i, { sample: r.noRaw }); }

    /* 2 — 신고·초동 */
    if (!c.hasReport) { flag("report", r.i); add("report_missing", "high", r.i, name); }
    else if (c.reportVeryLate) { flag("report", r.i); add("report_late", "high", r.i, { sample: r.titleRaw, hours: c.reportH }); }
    else if (c.reportLate) { flag("report", r.i); add("report_late", "med", r.i, { sample: r.titleRaw, hours: c.reportH }); }
    if (c.reported !== null && c.found !== null && c.reported < c.found) { flag("report", r.i); add("report_before_found", "high", r.i, { sample: r.titleRaw || r.noRaw }); }

    /* 3 — 재질 */
    if (!c.hasMaterialText) { flag("material", r.i); add("material_missing", "high", r.i, name); }
    else if (!c.hasMaterial) { flag("material", r.i); add("material_unknown", "med", r.i, { sample: r.materialRaw }); }
    if (!c.hasCondition) { flag("material", r.i); add("condition_missing", "low", r.i, name); }

    /* 4 — 48시간 */
    if (c.holdMissing) { flag("window", r.i); add("hold_missing", "high", r.i, name); }
    else if (c.holdVeryOver) { flag("window", r.i); add("hold_over", "high", r.i, { sample: r.titleRaw || r.noRaw, hours: c.holdH }); }
    else if (c.holdOver) { flag("window", r.i); add("hold_over", "med", r.i, { sample: r.titleRaw || r.noRaw, hours: c.holdH }); }

    /* 5 — 동결·건조 */
    if (c.freezeMissing) { flag("freeze", r.i); add("freeze_missing", "med", r.i, { sample: r.titleRaw || r.noRaw, material: r.materialRaw }); }
    if (c.freezeWrong) { flag("freeze", r.i); add("freeze_wrong", "high", r.i, { sample: r.titleRaw || r.noRaw, material: r.materialRaw }); }
    if (c.dryMissing) { flag("freeze", r.i); add("dry_missing", "med", r.i, { sample: r.titleRaw || r.noRaw }); }
    if (!c.hasMethod) { flag("freeze", r.i); add("method_missing", "med", r.i, name); }

    /* 6 — 곰팡이 */
    if (c.moldPresent && c.moldNoHold) { flag("mold", r.i); add("mold_no_hold", "high", r.i, { sample: r.titleRaw || r.noRaw }); }
    else if (c.moldLate) { flag("mold", r.i); add("mold_late", "high", r.i, { sample: r.titleRaw, hours: c.moldH }); }
    if (c.moldNoSafety) { flag("mold", r.i); add("mold_no_safety", "med", r.i, { sample: r.titleRaw || r.noRaw }); }

    /* 7 — 기록·안전 */
    if (!c.hasPhoto) { flag("evidence", r.i); add("photo_missing", "med", r.i, name); }
    if (!c.hasSafety) { flag("evidence", r.i); add("safety_missing", "med", r.i, name); }

    /* 8 — 검토·보고 */
    if (!c.hasStaff) { flag("review", r.i); add("staff_missing", "med", r.i, name); }
    if (!c.hasReviewer) { flag("review", r.i); add("reviewer_missing", "med", r.i, name); }
    if (!c.hasReviewDate) { flag("review", r.i); add("review_date_missing", "low", r.i, name); }
    else if (c.reviewBefore) { flag("review", r.i); add("review_before_found", "high", r.i, { sample: r.titleRaw || r.noRaw }); }
  }

  const axes = {};
  for (const a of AXES) {
    const ratio = rows.length > 0 ? Math.min(1, flags[a.key].size / rows.length) : 0;
    axes[a.key] = round1(a.max * (1 - ratio));
  }
  const score = round1(AXES.reduce((s, a) => s + axes[a.key], 0));

  const rowScore = [];
  for (const r of rows) {
    const c = classifyRow(r, noCount);
    let lost = 0;
    if (!c.hasNo) lost += 7;
    if (!c.hasPlace) lost += 6;
    if (!c.hasFound) lost += 7;
    if (c.hasNo && noCount.get(norm(r.noRaw).toUpperCase()) > 1) lost += 4;
    if (!c.hasReport) lost += 6;
    else if (c.reportVeryLate) lost += 6;
    else if (c.reportLate) lost += 3;
    if (c.reported !== null && c.found !== null && c.reported < c.found) lost += 5;
    if (!c.hasMaterialText) lost += 6;
    else if (!c.hasMaterial) lost += 3;
    if (!c.hasCondition) lost += 1;
    if (c.holdMissing) lost += 10;
    else if (c.holdVeryOver) lost += 10;
    else if (c.holdOver) lost += 6;
    if (c.freezeMissing) lost += 4;
    if (c.freezeWrong) lost += 7;
    if (c.dryMissing) lost += 3;
    if (!c.hasMethod) lost += 3;
    if (c.moldPresent && c.moldNoHold) lost += 7;
    else if (c.moldLate) lost += 7;
    if (c.moldNoSafety) lost += 3;
    if (!c.hasPhoto) lost += 4;
    if (!c.hasSafety) lost += 3;
    if (!c.hasStaff) lost += 3;
    if (!c.hasReviewer) lost += 2;
    if (!c.hasReviewDate) lost += 2;
    else if (c.reviewBefore) lost += 4;
    rowScore.push({
      i: r.i,
      title: r.titleRaw || r.noRaw || `#${r.i}`,
      score: Math.max(0, round1(100 - lost)),
      lost: round1(lost),
      holdH: c.holdH,
      material: r.materialRaw,
      mold: c.moldPresent,
    });
  }

  const counts = { high: 0, med: 0, low: 0 };
  for (const f of findings) counts[f.severity]++;

  const cn = (fn) => rows.filter((r) => fn(classifyRow(r, noCount))).length;
  const blocked = cn((c) => c.holdMissing || c.holdOver || c.freezeWrong || c.moldLate || c.moldNoHold);

  const stats = {
    rows: rows.length,
    items: rows.reduce((s, r) => s + (Number(String(r.qtyRaw).replace(/[^\d.]/g, "")) || 0), 0),
    blocked,
    holdMissing: cn((c) => c.holdMissing),
    holdOver: cn((c) => c.holdOver),
    freezeMissing: cn((c) => c.freezeMissing),
    freezeWrong: cn((c) => c.freezeWrong),
    mold: cn((c) => c.moldPresent),
    moldRisk: cn((c) => c.moldLate || c.moldNoHold),
    lateReport: cn((c) => c.reportLate || !c.hasReport),
    findings: findings.length,
    highCount: counts.high,
    medCount: counts.med,
    lowCount: counts.low,
    worst: rowScore.slice().sort((x, y) => x.score - y.score)[0] || null,
    best: rowScore.slice().sort((x, y) => y.score - x.score)[0] || null,
    avgRow: round1(rowScore.reduce((s, x) => s + x.score, 0) / Math.max(1, rowScore.length)),
    avgHold: round1(rows.reduce((s, r) => s + (classifyRow(r, noCount).holdH || 0), 0) / Math.max(1, rows.filter((r) => classifyRow(r, noCount).holdH !== null).length)),
  };

  const order = { high: 0, med: 1, low: 2 };
  findings.sort((a, b) => order[a.severity] - order[b.severity]);

  return {
    ok: true, score, grade: gradeOf(score), band: bandOf(score, blocked > 0), axes, findings,
    rows, rowScore, stats, ruleDate: RULE_DATE, version: VERSION,
  };
}

const band = (c) => {
  if (c.moldLate || c.moldNoHold) return "mold";
  if (c.holdMissing || c.holdVeryOver) return "window";
  if (c.freezeWrong) return "freeze";
  if (!c.hasNo || !c.hasPlace || !c.hasFound) return "incident";
  if (!c.hasReport || c.reportLate) return "report";
  if (!c.hasMaterialText || !c.hasMaterial) return "material";
  if (c.holdOver) return "window";
  if (c.freezeMissing || c.dryMissing || !c.hasMethod) return "freeze";
  if (c.moldPresent && !c.isolation) return "mold";
  if (!c.hasPhoto || !c.hasSafety) return "evidence";
  if (!c.hasStaff || !c.hasReviewer || !c.hasReviewDate) return "review";
  return "clear";
};

export function rowVerdict(row, ledger = null) {
  return band(classifyRow(row, ledger));
}

export function toCsv(r, lang = "ko") {
  const en = lang === "en";
  const head = en
    ? ["Row", "Incident no", "Place", "Found at", "Reported at", "Material", "Qty", "Condition", "Packed at", "Frozen at", "Drying method", "Mould", "Photo record", "Safety", "Handler", "Reviewer", "Review date", "Note", "Verdict", "Row score"]
    : ["행", "사건번호", "위치", "발견일시", "신고일시", "재질", "수량", "상태", "포장일시", "동결일시", "건조방식", "곰팡이", "사진기록", "안전조치", "담당자", "검토자", "검토일", "비고", "판정", "행 점수"];
  const vmap = en
    ? { incident: "incident", report: "report", material: "material", window: "48-hour window", freeze: "freeze or dry", mold: "mould", evidence: "record & safety", review: "review", clear: "clear" }
    : { incident: "사건·위치 없음", report: "신고·초동 미비", material: "재질 미분류", window: "48시간 초과", freeze: "동결·건조 미비", mold: "곰팡이 위험", evidence: "기록·안전 미비", review: "검토·보고 미비", clear: "정상" };
  const counts = new Map();
  for (const row of r.rows) {
    const k = norm(row.noRaw).toUpperCase();
    if (k) counts.set(k, (counts.get(k) || 0) + 1);
  }
  const lines = [head.join(",")];
  for (const row of r.rows) {
    const rs = r.rowScore.find((x) => x.i === row.i) || { score: 0 };
    const cells = [
      String(row.i), row.noRaw, row.titleRaw, row.foundRaw, row.reportedRaw, row.materialRaw, row.qtyRaw, row.conditionRaw,
      row.packingRaw, row.frozenRaw, row.methodRaw, row.moldRaw, row.photoRaw, row.safetyRaw, row.staffRaw,
      row.reviewerRaw, row.reviewDateRaw, row.noteRaw,
      vmap[rowVerdict(row, counts)] || "", rs.score.toFixed(1),
    ];
    lines.push(cells.map((c) => (/[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : String(c))).join(","));
  }
  return lines.join("\n") + "\n";
}

export const r1round = r1;
