/*!
 * app.js — Salvage 화면. 셈은 salvage.js, 이 파일은 입력·그리기·내보내기만 한다.
 */
import { analyze, toCsv, AXES, classifyRow, rowVerdict } from "./salvage.js";
import { sample } from "../data/samples.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const EN = document.documentElement.lang === "en";
const NF = new Intl.NumberFormat(EN ? "en-US" : "ko-KR");
const pl = (n, one, many) => `${NF.format(n)} ${n === 1 ? one : many}`;
const rw = (n) => pl(n, "row", "rows");
const pl2 = (n) => pl(n, "incident", "incidents");

let state = null;
let filter = "all";
let codeFilter = "all";

const d1 = (value) => Number(value).toFixed(1);
const clip = (s, n) => {
  const t = String(s || "");
  return t.length > n ? t.slice(0, n) + "…" : t;
};
const hr = (v) => (v === null || v === undefined ? "—" : EN ? `${d1(v)} h` : `${d1(v)}시간`);

const T = {
  ko: {
    ready: (s) => `사건 ${NF.format(s.stats.rows)}건 · 48시간 초과 ${NF.format(s.stats.holdOver)} · 동결 누락 ${NF.format(s.stats.freezeMissing)} · 곰팡이 위험 ${NF.format(s.stats.moldRisk)} · 기준 ${s.ruleDate}`,
    empty: "응급구조 대장을 기다리는 중입니다.",
    noDoc: "판정할 대장이 없습니다.",
    badHeader: "머리글에서 사건번호(또는 위치) 열을 찾지 못했습니다. 첫 줄에 열 이름을 적어 주세요.",
    emptyTable: "대장에 읽을 행이 없습니다.",
    scoreNote: (v) => `규칙 ${v} · 신호 8`,
    axesNote: (p) => `${p} / 8 신호`,
    sev: { high: "높음", med: "보통", low: "낮음" },
    noFindings: "지적한 자리가 없습니다. 남은 것은 실제 상태 확인과 복원 처리의 몫입니다.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.ko }), {}),
    code: {
      no_missing: { title: (d) => `사건번호가 없는 행 ${NF.format(d.n)}건`, text: () => `사건번호가 없으면 어느 피해 건인지, 어떤 처리와 비용이 붙었는지 추적할 수 없습니다. 접수번호나 처리번호를 적으세요.` },
      place_missing: { title: (d) => `위치가 없는 행 ${NF.format(d.n)}건`, text: (d) => `${d.sample ? (d.n > 1 ? `“${d.sample}” 등 ` : `“${d.sample}” `) : ""}어느 서고·구역인지 없으면 누수 경로와 피해 범위를 좁힐 수 없습니다.` },
      found_missing: { title: (d) => `발견일시가 없는 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 물에 젖은 시각이 기준입니다. 이 값이 없으면 48시간도, 곰팡이 발생 여부도 셀 수 없습니다.` },
      dup_no: { title: (d) => `같은 사건번호가 두 번 이상 ${NF.format(d.n)}행`, text: (d) => `“${d.sample || "—"}” 번호가 여러 행에 있습니다. 한 사건을 재질별로 나눠 적은 것인지 확인하고 차수를 붙이세요.` },
      report_missing: { title: (d) => `신고일시가 없는 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 발견 뒤 누구에게 언제 알렸는지가 없습니다. 초동 조치의 시작 시각을 남기세요.` },
      report_late: { title: (d) => `발견 뒤 2시간이 지나 신고한 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — ${hr(d.hours)} 뒤 신고였습니다. 젖은 기록물은 신고가 늦은 만큼 동결 시한이 줄어듭니다.` },
      report_before_found: { title: (d) => `신고일시가 발견일시보다 앞선 행 ${NF.format(d.n)}건`, text: () => `시각이 뒤바뀌었습니다. 발견과 신고 가운데 어느 쪽이 오기인지 확인하세요.` },
      material_missing: { title: (d) => `재질이 없는 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 재질을 모르면 동결할지, 상온 건조할지 정할 수 없습니다. 종이·사진·필름·자기매체·광매체·가죽·직물·양피지 가운데 적으세요.` },
      material_unknown: { title: (d) => `재질을 알아보지 못한 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 재질 표기가 낯섭니다. 동결 가능 매체인지 현장에서 확인해 다시 적으세요.` },
      condition_missing: { title: (d) => `상태(젖은 정도)가 없는 행 ${NF.format(d.n)}건`, text: () => `흠뻑 젖음·젖음·습기 가운데 어느 정도인지에 따라 처리 순서가 달라집니다.` },
      hold_missing: { title: (d) => `포장도 동결도 기록되지 않은 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 발견 뒤 48시간 안에 포장해 동결 보관으로 넘겼는지 확인할 수 없습니다.` },
      hold_over: { title: (d) => `발견 뒤 48시간을 넘겨 포장·동결한 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — ${hr(d.hours)} 만에 넘겼습니다. 48시간이 지나면 곰팡이와 블록화가 시작되고, 72시간을 넘기면 복원 비용이 급격히 오릅니다.` },
      freeze_missing: { title: (d) => `동결 보관이 원칙인 재질인데 동결일시가 없는 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — ${d.material || "해당 재질"}은 동결 보관이 원칙입니다. 진공동결건조로 보낼 수 없다면 동결 보관이라도 남기세요.` },
      freeze_wrong: { title: (d) => `동결하면 안 되는 매체를 동결한 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — ${d.material || "자기·광매체"}는 동결하면 층이 벌어지고 코팅이 손상됩니다. 젖은 상태로 두지 말고 48시간 안에 상온 건조하세요.` },
      dry_missing: { title: (d) => `상온 건조 대상인데 건조 방식이 없는 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 자기·광매체는 동결 대신 48시간 안에 상온 건조해야 합니다. 선풍·제습·건조대 가운데 무엇을 썼는지 적으세요.` },
      method_missing: { title: (d) => `건조·처리 방식이 없는 행 ${NF.format(d.n)}건`, text: () => `동결 보관인지 진공동결건조인지 상온 건조인지 없으면, 재질에 맞는 처리를 했는지 판정할 수 없습니다.` },
      mold_no_hold: { title: (d) => `곰팡이가 났는데 동결·포장 기록이 없는 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 곰팡이는 습도 70% 이상에서 48~72시간 뒤 발생합니다. 곰팡이가 핀 기록물은 격리하고 보호구를 착용한 뒤 동결로 넘기세요.` },
      mold_late: { title: (d) => `동결·포장 전에 곰팡이가 발생한 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 발견 ${hr(d.hours)} 뒤 곰팡이가 확인됐고, 그때까지 동결·포장 기록이 없습니다. 곰팡이가 핀 기록물은 다른 기록물과 같은 공간에 두지 마세요.` },
      mold_no_safety: { title: (d) => `곰팡이가 났는데 격리·보호구 표시가 없는 행 ${NF.format(d.n)}건`, text: (d) => `“${d.sample || "—"}” — 곰팡이 포자를 흡입하지 않도록 마스크·장갑을 쓰고, 처리 구역을 격리했다고 적어 두세요.` },
      photo_missing: { title: (d) => `현장 사진 기록이 없는 행 ${NF.format(d.n)}건`, text: () => `사진과 목록이 없으면 피해 범위와 원상 상태를 나중에 증명할 수 없습니다. 발견 상태 그대로 찍으세요.` },
      safety_missing: { title: (d) => `안전조치 표시가 없는 행 ${NF.format(d.n)}건`, text: () => `전원 차단, 미끄럼 방지, 오염수 접촉 주의 가운데 무엇을 했는지 적으세요.` },
      staff_missing: { title: (d) => `담당자가 없는 행 ${NF.format(d.n)}건`, text: () => `누가 조치했는지 없으면 처리 경과를 확인할 사람이 없습니다.` },
      reviewer_missing: { title: (d) => `검토자가 없는 행 ${NF.format(d.n)}건`, text: () => `검토자와 검토일을 남겨, 응급처리 결정을 다시 확인할 수 있게 하세요.` },
      review_date_missing: { title: (d) => `검토일이 없는 행 ${NF.format(d.n)}건`, text: () => `검토일이 없으면 발견 뒤 언제 확인했는지 알 수 없습니다.` },
      review_before_found: { title: (d) => `검토일이 발견일보다 앞선 행 ${NF.format(d.n)}건`, text: () => `날짜가 뒤바뀌었습니다. 발견일과 검토일 가운데 어느 쪽이 오기인지 확인하세요.` },
    },
    fixLost: (v) => `−${d1(v)}점`,
    fixEmpty: "잃은 점수가 없습니다. 남은 것은 실제 상태 확인과 복원 처리의 몫입니다.",
    fixNote: (n) => `${NF.format(n)}건 확인`,
    next: {
      incident: "사건번호·위치·발견일시를 행마다 채웁니다. 발견일시가 48시간과 곰팡이 판정의 기준입니다.",
      report: "발견 즉시 신고하고, 신고일시를 발견일시와 함께 남깁니다. 두 시각의 간격이 초동 조치의 속도입니다.",
      material: "재질을 종이·사진·필름·자기매체·광매체·가죽·직물·양피지로 나눠 적습니다. 이 값이 동결인지 상온 건조인지를 가릅니다.",
      window: "발견 48시간 안에 포장해 동결 보관으로 넘깁니다. 넘겼다면 포장일시와 동결일시를 함께 남기세요.",
      freeze: "종이·사진·필름·가죽·직물·양피지는 동결 보관, 자기·광매체는 48시간 안의 상온 건조입니다. 처리 방식을 적으세요.",
      mold: "곰팡이가 핀 기록물은 격리하고 보호구를 착용합니다. 동결 전에 곰팡이가 확인되면 복원 우선순위를 다시 잡으세요.",
      evidence: "발견 상태의 사진과 목록을 남기고, 전원 차단·장갑·미끄럼 방지 가운데 한 조치를 적습니다.",
      review: "담당자·검토자·검토일을 남깁니다. 검토일은 발견일과 같거나 뒤여야 합니다.",
    },
    report: (r) => [
      `응급구조 대장 ${NF.format(r.stats.rows)}건(수량 ${NF.format(r.stats.items)}점)을 사건·위치, 신고·초동, 재질 분류, 48시간, 동결·건조, 곰팡이, 기록·안전, 검토·보고의 여덟 신호에 견주었습니다(규칙 ${r.ruleDate}). 발견에서 포장·동결까지 걸린 시간은 평균 ${hr(r.stats.avgHold)}입니다.`,
      `48시간을 넘긴 사건은 ${NF.format(r.stats.holdOver)}건, 포장도 동결도 기록되지 않은 사건은 ${NF.format(r.stats.holdMissing)}건입니다. 동결 보관이 원칙인데 동결일시가 없는 사건은 ${NF.format(r.stats.freezeMissing)}건, 반대로 동결하면 안 되는 매체를 동결한 사건은 ${NF.format(r.stats.freezeWrong)}건입니다.`,
      `곰팡이가 확인된 사건은 ${NF.format(r.stats.mold)}건이고, 그 가운데 처리 시점이 늦거나 격리·보호구 표시가 빠진 사건이 ${NF.format(r.stats.moldRisk)}건입니다. 발견 뒤 2시간이 지나 신고했거나 신고일시가 없는 사건은 ${NF.format(r.stats.lateReport)}건입니다.`,
      `지적은 모두 ${NF.format(r.stats.findings)}가지(높음 ${NF.format(r.stats.highCount)}·보통 ${NF.format(r.stats.medCount)}·낮음 ${NF.format(r.stats.lowCount)})이며, 행 점수 평균은 ${d1(r.stats.avgRow)}점, 가장 낮은 행은 ${r.stats.worst ? `${r.stats.worst.i}번 “${r.stats.worst.title}” ${d1(r.stats.worst.score)}점` : "—"}입니다. 판정은 ${r.score.toFixed(1)} ${r.grade}입니다: ${AXES.map((s) => `${s.ko} ${d1(r.axes[s.key])}/${s.max}`).join(" · ")}.`,
      `이 도구는 대장에 적힌 시각과 재질만 셉니다. 기록물의 복원 가능성이나 담당자의 책임을 판정하지 않으며, 재난 조사·감사를 대신하지 않습니다. 48시간과 재질별 처리는 국가기록원 재난 대응 매뉴얼과 수해 기록물 응급처리 지침의 기본값이고, 기관 매뉴얼이 다른 시한을 두면 그 값이 우선입니다. 이 페이지는 감사나 인사 평가가 아닙니다.`,
    ],
    copied: "복사했습니다.",
    copyFail: "복사하지 못했습니다. 문장을 골라 직접 복사해 주세요.",
    savedMd: "Markdown을 저장했습니다.",
    savedTxt: "텍스트를 저장했습니다.",
    savedJson: "JSON을 저장했습니다.",
    savedCsv: "CSV를 저장했습니다.",
    fileBig: "2MB가 넘는 파일입니다. 필요한 부분만 붙여넣어 주세요.",
    fileOk: (n) => `${NF.format(n)}행을 읽었습니다.`,
    fileError: "파일을 읽지 못했습니다.",
    mapNote: (a) => `${NF.format(a)}행`,
    identNote: (n) => `${NF.format(n)}행`,
    identEmpty: "조건에 맞는 행이 없습니다.",
    identHint: (n) => (n ? `${NF.format(n)}행을 보여 줍니다. “사건·신고”는 번호·위치·발견·신고가 빠졌거나 시각이 뒤바뀐 행, “48시간”은 포장·동결이 48시간을 넘었거나 기록이 없는 행, “동결·건조”는 재질에 맞지 않는 처리나 방식 누락이 있는 행, “곰팡이”는 동결 전 발생이나 격리·보호구 누락이 있는 행, “기록·검토”는 사진·안전·담당자·검토가 빠진 행입니다.` : "—"),
    band: {
      ready: "응급구조가 제때 기록된 대장 — 남은 것은 실제 상태 확인",
      partial: "시각과 재질이 얇은 대장 — 48시간과 동결 기록부터 보세요",
      poor: "아직 응급구조 대장이 아닌 목록 — 사건·재질·시각부터 다시 세우세요",
      blocked: "48시간을 넘겼거나 곰팡이·동결 오류가 있는 사건 — 그 사건부터 다시 보세요",
    },
    verdict: { incident: "사건·위치 없음", report: "신고·초동 미비", material: "재질 미분류", window: "48시간 초과", freeze: "동결·건조 미비", mold: "곰팡이 위험", evidence: "기록·안전 미비", review: "검토·보고 미비", clear: "정상" },
    countCell: (n) => (n ? `${NF.format(n)}` : "0"),
    noDate: "—",
    colTitle: "사건",
    colA: "포장·동결까지",
    colB: "동결·건조",
    colC: "곰팡이",
    colD: "판정",
    holdCell: (h) => (h === null ? "—" : `${d1(h)}h`),
    freezeCell: (frozen, suit) => (frozen ? (suit === false ? "동결 금지" : "동결") : suit === false ? "상온" : "미동결"),
  },
  en: {
    ready: (s) => `${pl2(s.stats.rows)} · ${NF.format(s.stats.holdOver)} past 48 h · ${NF.format(s.stats.freezeMissing)} never frozen · ${NF.format(s.stats.moldRisk)} mould risk · rules ${s.ruleDate}`,
    empty: "Waiting for a salvage register.",
    noDoc: "No register to judge.",
    badHeader: "No incident-number (or place) column in the header. Put column names on the first line.",
    emptyTable: "The register has no rows to read.",
    scoreNote: (v) => `rules ${v} · 8 signals`,
    axesNote: (p) => `${p} / 8 signals`,
    sev: { high: "High", med: "Medium", low: "Low" },
    noFindings: "No finding was raised. What remains is checking the actual condition and the conservation treatment.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.en }), {}),
    code: {
      no_missing: { title: (d) => `${rw(d.n)} without an incident number`, text: () => `Without a number the incident cannot be traced to its treatment and cost. Record the intake or handling number.` },
      place_missing: { title: (d) => `${rw(d.n)} without a place`, text: (d) => `${d.sample ? (d.n > 1 ? `“${d.sample}” and others ` : `“${d.sample}” `) : ""}Without the store and bay the leak path and the damage range cannot be narrowed.` },
      found_missing: { title: (d) => `${rw(d.n)} without a found time`, text: (d) => `“${d.sample || "—"}” — the time it got wet is the reference. Without it neither the 48 hours nor the mould can be counted.` },
      dup_no: { title: (d) => `The same incident number appears in ${rw(d.n)}`, text: (d) => `“${d.sample || "—"}” appears more than once. Check whether one incident was split by material and add a round.` },
      report_missing: { title: (d) => `${rw(d.n)} without a reported time`, text: (d) => `“${d.sample || "—"}” — nothing says who was told and when. Record when the first action began.` },
      report_late: { title: (d) => `${rw(d.n)} reported more than two hours after discovery`, text: (d) => `“${d.sample || "—"}” — reported after ${hr(d.hours)}. A late report shortens the time left to freeze.` },
      report_before_found: { title: (d) => `${rw(d.n)} reported before they were found`, text: () => `The times are the wrong way round. Check which of the two is mistyped.` },
      material_missing: { title: (d) => `${rw(d.n)} without a material`, text: (d) => `“${d.sample || "—"}” — without the material there is no way to choose freezing or air drying. Write paper, photographs, film, magnetic, optical, leather, textile or parchment.` },
      material_unknown: { title: (d) => `${rw(d.n)} with an unreadable material`, text: (d) => `“${d.sample || "—"}” — the material is unfamiliar. Check on site whether it may be frozen and write it again.` },
      condition_missing: { title: (d) => `${rw(d.n)} without a condition`, text: () => `Soaked, wet or damp decides the order of treatment.` },
      hold_missing: { title: (d) => `${rw(d.n)} with neither packing nor freezing recorded`, text: (d) => `“${d.sample || "—"}” — there is no way to tell whether it was packed and frozen within 48 hours of discovery.` },
      hold_over: { title: (d) => `${rw(d.n)} packed or frozen after 48 hours`, text: (d) => `“${d.sample || "—"}” — ${hr(d.hours)} after discovery. Mould and blocking begin after 48 hours, and the cost of recovery climbs sharply after 72.` },
      freeze_missing: { title: (d) => `${rw(d.n)} of a freezable material with no freezing time`, text: (d) => `“${d.sample || "—"}” — ${d.material || "this material"} is normally frozen. If vacuum freeze-drying is not available, at least record frozen storage.` },
      freeze_wrong: { title: (d) => `${rw(d.n)} where a non-freezable medium was frozen`, text: (d) => `“${d.sample || "—"}” — ${d.material || "magnetic and optical media"} delaminate and lose their coating when frozen. Do not leave them wet; air-dry within 48 hours.` },
      dry_missing: { title: (d) => `${rw(d.n)} that needed air drying with no method recorded`, text: (d) => `“${d.sample || "—"}” — magnetic and optical media are air-dried within 48 hours instead of frozen. Record the fan, dehumidifier or rack used.` },
      method_missing: { title: (d) => `${rw(d.n)} without a treatment method`, text: () => `Without frozen storage, vacuum freeze-drying or air drying there is no way to judge whether the treatment suited the material.` },
      mold_no_hold: { title: (d) => `${rw(d.n)} with mould and no freezing or packing record`, text: (d) => `“${d.sample || "—"}” — mould appears after 48–72 hours above 70% humidity. Isolate the affected records, wear protection and move them to freezing.` },
      mold_late: { title: (d) => `${rw(d.n)} where mould appeared before freezing or packing`, text: (d) => `“${d.sample || "—"}” — mould was confirmed ${hr(d.hours)} after discovery, and nothing shows it was frozen or packed before that. Keep mouldy records out of the room with the rest.` },
      mold_no_safety: { title: (d) => `${rw(d.n)} with mould and no isolation or protection noted`, text: (d) => `“${d.sample || "—"}” — record that masks and gloves were worn and the area isolated so spores are not inhaled.` },
      photo_missing: { title: (d) => `${rw(d.n)} without a photo record`, text: () => `Without photographs and a list the damage range and the original state cannot be shown later. Photograph it as found.` },
      safety_missing: { title: (d) => `${rw(d.n)} without a safety measure noted`, text: () => `Record which was done — power off, slip prevention, or care with contaminated water.` },
      staff_missing: { title: (d) => `${rw(d.n)} without a handler`, text: () => `Without a handler nobody can follow the treatment.` },
      reviewer_missing: { title: (d) => `${rw(d.n)} without a reviewer`, text: () => `Record a reviewer and a review date so the salvage decision can be re-checked.` },
      review_date_missing: { title: (d) => `${rw(d.n)} without a review date`, text: () => `Without a review date there is no way to tell when it was checked after discovery.` },
      review_before_found: { title: (d) => `${rw(d.n)} reviewed before they were found`, text: () => `The dates are the wrong way round. Check which is mistyped.` },
    },
    fixLost: (v) => `−${d1(v)}`,
    fixEmpty: "No points were lost. What remains is checking the actual condition and the conservation treatment.",
    fixNote: (n) => `${NF.format(n)} findings`,
    next: {
      incident: "Fill the incident number, place and found time on every row. The found time is the reference for both the 48 hours and the mould.",
      report: "Report as soon as it is found, and record the reported time beside the found time. The gap between them is the speed of the first response.",
      material: "Split the material into paper, photographs, film, magnetic, optical, leather, textile or parchment. That value decides freezing or air drying.",
      window: "Pack and move to frozen storage within 48 hours of discovery. When it moves, record both the packed time and the frozen time.",
      freeze: "Paper, photographs, film, leather, textile and parchment are frozen; magnetic and optical media are air-dried within 48 hours. Record which was done.",
      mold: "Isolate mouldy records and wear protection. If mould is found before freezing, re-set the treatment priority.",
      evidence: "Photograph the state as found and keep a list, and note at least one of power off, gloves or slip prevention.",
      review: "Record the handler, the reviewer and the review date. The review date must be the same day as discovery or later.",
    },
    report: (r) => [
      `${NF.format(r.stats.rows)} salvage incidents (${NF.format(r.stats.items)} items) were judged on incident and place, report and first action, material, the 48-hour window, freezing and drying, mould, record and safety, and review (rules ${r.ruleDate}). The time from discovery to packing or freezing averages ${hr(r.stats.avgHold)}.`,
      `${NF.format(r.stats.holdOver)} incidents went past 48 hours and ${NF.format(r.stats.holdMissing)} have neither packing nor freezing recorded. ${NF.format(r.stats.freezeMissing)} freezable incidents have no freezing time, and ${NF.format(r.stats.freezeWrong)} froze a medium that must not be frozen.`,
      `Mould was confirmed in ${NF.format(r.stats.mold)} incidents, of which ${NF.format(r.stats.moldRisk)} were too late or lack isolation and protection. ${NF.format(r.stats.lateReport)} were reported more than two hours after discovery, or have no reported time.`,
      `${NF.format(r.stats.findings)} kinds of finding were raised (${NF.format(r.stats.highCount)} high, ${NF.format(r.stats.medCount)} medium, ${NF.format(r.stats.lowCount)} low); the average row scores ${d1(r.stats.avgRow)} and the weakest row is ${r.stats.worst ? `#${r.stats.worst.i} “${r.stats.worst.title}” at ${d1(r.stats.worst.score)}` : "—"}. The verdict is ${r.score.toFixed(1)} ${r.grade}: ${AXES.map((s) => `${s.en} ${d1(r.axes[s.key])}/${s.max}`).join(" · ")}.`,
      `This tool counts only the times and materials written in the register. It does not judge whether a record can be recovered or hold anyone responsible, and does not replace a disaster investigation or an audit. The 48 hours and the material handling are defaults from the national archives disaster response manual and wet-records salvage guidance; where an institution's manual sets another limit, that limit prevails. This page is not an audit or a staff appraisal.`,
    ],
    copied: "Copied.",
    copyFail: "Could not copy. Select the text and copy it yourself.",
    savedMd: "Markdown saved.",
    savedTxt: "Text saved.",
    savedJson: "JSON saved.",
    savedCsv: "CSV saved.",
    fileBig: "The file is over 2 MB. Paste only the part you need.",
    fileOk: (n) => `Read ${NF.format(n)} rows.`,
    fileError: "Could not read the file.",
    mapNote: (a) => `${NF.format(a)} rows`,
    identNote: (n) => `${NF.format(n)} rows`,
    identEmpty: "No row matches the filter.",
    identHint: (n) => (n ? `${NF.format(n)} rows shown. “Incident & report” is a row missing number, place, found or reported time, or with the times reversed; “48 hours” a row packed or frozen late or with no record; “Freeze & dry” treatment that does not suit the material or a missing method; “Mould” mould before freezing or no isolation; “Record & review” missing photo, safety, handler or review.` : "—"),
    band: {
      ready: "A register where the salvage was recorded in time — what remains is checking the condition",
      partial: "A thin register — start with the 48 hours and the freezing record",
      poor: "Not yet a salvage register — rebuild the incidents, materials and times",
      blocked: "Incidents past 48 hours or with mould and freezing errors — start with those",
    },
    verdict: { incident: "incident", report: "report", material: "material", window: "48-hour window", freeze: "freeze or dry", mold: "mould", evidence: "record & safety", review: "review", clear: "clear" },
    countCell: (n) => (n ? `${NF.format(n)}` : "0"),
    noDate: "—",
    colTitle: "Incident",
    colA: "To pack or freeze",
    colB: "Freeze or dry",
    colC: "Mould",
    colD: "Verdict",
    holdCell: (h) => (h === null ? "—" : `${d1(h)}h`),
    freezeCell: (frozen, suit) => (frozen ? (suit === false ? "must not freeze" : "frozen") : suit === false ? "air" : "not frozen"),
  },
};

const t = T[EN ? "en" : "ko"];
const signalName = (key) => t.axes[key] || key;

function renderEmpty() {
  for (const id of ["#score", "#grade"]) $(id).textContent = "—";
  $("#gate").textContent = t.noDoc;
  $("#gate").dataset.pass = "0";
  for (const id of ["#c-high", "#c-med", "#c-low", "#k-rows", "#k-overdue", "#k-work", "#k-path"]) $(id).textContent = "0";
  for (const id of ["#axis-bars", "#findings", "#row-chart", "#fix-cards", "#fix-list", "#report-body"]) $(id).innerHTML = "";
  $("#ident-table tbody").innerHTML = "";
  $("#map-note").textContent = "—";
  $("#ident-note").textContent = "—";
  $("#ident-hint").textContent = "—";
}

function run() {
  state = analyze($("#doc-text").value);
  render();
}

function render() {
  const r = state;
  if (!r || r.ok === false) {
    if (r && r.error === "header") $("#input-status").textContent = t.badHeader;
    else if (r && r.error === "empty") $("#input-status").textContent = t.emptyTable;
    renderEmpty();
    return;
  }
  $("#input-status").textContent = t.ready(r);
  $("#score").textContent = r.score.toFixed(1);
  $("#grade").textContent = r.grade;
  $("#grade").dataset.grade = r.grade;
  $("#score-note").textContent = t.scoreNote(r.ruleDate);
  const full = AXES.filter((s) => r.axes[s.key] >= s.max * 0.9).length;
  $("#axes-note").textContent = t.axesNote(full);
  $("#gate").textContent = t.band[r.band];
  $("#gate").dataset.pass = r.band === "ready" ? "1" : "0";
  $("#c-high").textContent = String(r.stats.highCount);
  $("#c-med").textContent = String(r.stats.medCount);
  $("#c-low").textContent = String(r.stats.lowCount);

  renderAxes(r);
  renderFindings(r);
  renderRowChart(r);
  renderIdentTable(r);
  renderFixes(r);
  renderReport(r);
}

function renderAxes(r) {
  const box = $("#axis-bars");
  box.innerHTML = "";
  for (const s of AXES) {
    const v = r.axes[s.key];
    const row = document.createElement("div");
    row.className = "axis";
    row.dataset.on = v >= s.max * 0.9 ? "1" : "0";
    const name = document.createElement("span");
    name.className = "axis__name";
    name.textContent = signalName(s.key);
    const track = document.createElement("span");
    track.className = "axis__track";
    const fill = document.createElement("i");
    fill.style.width = `${Math.max(0, Math.min(100, (v / s.max) * 100))}%`;
    track.appendChild(fill);
    const val = document.createElement("span");
    val.className = "axis__val";
    val.textContent = `${v.toFixed(1)} / ${s.max}`;
    row.append(name, track, val);
    box.appendChild(row);
  }
}

function findingText(f) {
  const c = t.code[f.code] || { title: () => f.code, text: () => "" };
  const data = { ...f.data, n: f.rows.length || f.data.n || 0 };
  return { title: c.title(data), text: c.text(data) };
}

function renderFindings(r) {
  const box = $("#findings");
  box.innerHTML = "";
  const list = r.findings.filter((f) => filter === "all" || f.severity === filter);
  if (!list.length) {
    const li = document.createElement("li");
    li.className = "finding--empty";
    li.textContent = t.noFindings;
    box.appendChild(li);
    return;
  }
  for (const f of list) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.dataset.sev = f.severity;
    const badge = document.createElement("span");
    badge.className = "sev";
    badge.dataset.sev = f.severity;
    badge.textContent = t.sev[f.severity];
    const body = document.createElement("div");
    body.className = "finding__body";
    const head = document.createElement("div");
    head.className = "finding__head";
    const h = document.createElement("b");
    h.className = "finding__title";
    h.textContent = title;
    head.appendChild(h);
    if (f.rows.length) {
      const where = document.createElement("span");
      where.className = "finding__line";
      where.textContent = EN
        ? `row ${f.rows.slice(0, 8).join(", ")}${f.rows.length > 8 ? ` +${f.rows.length - 8}` : ""}`
        : `행 ${f.rows.slice(0, 8).join(", ")}${f.rows.length > 8 ? ` 외 ${f.rows.length - 8}` : ""}`;
      head.appendChild(where);
    }
    const p = document.createElement("p");
    p.className = "finding__text";
    p.textContent = text;
    body.append(head, p);
    li.append(badge, body);
    box.appendChild(li);
  }
}

function renderRowChart(r) {
  const box = $("#row-chart");
  box.innerHTML = "";
  $("#map-note").textContent = t.mapNote(r.stats.rows);
  for (const row of r.rowScore) {
    const el = document.createElement("div");
    el.className = "srow";
    el.dataset.status = row.score >= 90 ? "ok" : row.score >= 75 ? "watch" : "tight";
    el.title = `${row.i}. ${row.title}`;
    const name = document.createElement("span");
    name.className = "srow__name";
    name.textContent = String(row.i).padStart(2, "0");
    const track = document.createElement("span");
    track.className = "srow__track";
    const fill = document.createElement("i");
    fill.style.width = `${Math.max(0, Math.min(100, row.score))}%`;
    track.appendChild(fill);
    const mark = document.createElement("b");
    mark.className = "srow__cap";
    mark.style.left = "90%";
    track.appendChild(mark);
    const val = document.createElement("span");
    val.className = "srow__val";
    val.textContent = d1(row.score);
    el.append(name, track, val);
    box.appendChild(el);
  }
  $("#k-rows").textContent = NF.format(r.stats.rows);
  $("#k-overdue").textContent = t.countCell(r.stats.holdOver);
  $("#k-work").textContent = t.countCell(r.stats.freezeMissing + r.stats.freezeWrong);
  $("#k-path").textContent = t.countCell(r.stats.mold);
}

function flagsOf(row, ledger = null) {
  const c = classifyRow(row, ledger);
  return {
    incident: !c.hasNo || !c.hasPlace || !c.hasFound || !c.hasReport || c.reportLate || (c.reported !== null && c.found !== null && c.reported < c.found),
    window: c.holdMissing || c.holdOver,
    freeze: c.freezeMissing || c.freezeWrong || c.dryMissing || !c.hasMethod,
    mold: c.moldPresent && (c.moldNoHold || c.moldLate || c.moldNoSafety),
    evidence: !c.hasPhoto || !c.hasSafety || !c.hasStaff || !c.hasReviewer || !c.hasReviewDate,
  };
}

function renderIdentTable(r) {
  const tb = $("#ident-table tbody");
  tb.innerHTML = "";
  const noCount = new Map();
  for (const row of r.rows) {
    const k = String(row.noRaw || "").trim().toUpperCase();
    if (k) noCount.set(k, (noCount.get(k) || 0) + 1);
  }
  const rows = r.rows.filter((row) => (codeFilter === "all" ? true : flagsOf(row, noCount)[codeFilter]));
  $("#ident-note").textContent = t.identNote(rows.length);
  $("#ident-hint").textContent = t.identHint(rows.length);
  if (!rows.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.textContent = t.identEmpty;
    tr.appendChild(td);
    tb.appendChild(tr);
    return;
  }
  for (const row of rows) {
    const verdict = rowVerdict(row);
    const c = classifyRow(row);
    const who = clip(row.titleRaw || row.noRaw || "—", 26);
    const holdCell = t.holdCell(c.holdH);
    const freezeCell = t.freezeCell(c.hasFrozen, c.freeze);
    const moldCell = c.moldPresent ? (EN ? "mould found" : "발생") : t.noDate;
    const cells = [
      [who, ""],
      [holdCell, c.holdMissing || c.holdOver ? "bad" : ""],
      [freezeCell, c.freezeWrong || c.freezeMissing || c.dryMissing || !c.hasMethod ? "bad" : ""],
      [moldCell, c.moldPresent && (c.moldNoHold || c.moldLate || c.moldNoSafety) ? "bad" : ""],
      [t.verdict[verdict] || verdict, verdict === "clear" ? "ok" : "bad"],
    ];
    const tr = document.createElement("tr");
    for (const [text, cls] of cells) {
      const td = document.createElement("td");
      td.textContent = String(text);
      if (cls) td.dataset.k = cls;
      tr.appendChild(td);
    }
    tb.appendChild(tr);
  }
}

function renderFixes(r) {
  const box = $("#fix-cards");
  box.innerHTML = "";
  const ranked = AXES.map((s) => ({ s, lost: Math.round((s.max - r.axes[s.key]) * 10) / 10 })).sort((x, y) => y.lost - x.lost);
  const top = ranked.filter((x) => x.lost > 0.05).slice(0, 3);
  if (!top.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = t.fixEmpty;
    box.appendChild(p);
  }
  top.forEach(({ s, lost }, i) => {
    const card = document.createElement("article");
    card.className = "fixcard";
    const num = document.createElement("span");
    num.className = "fixcard__num";
    num.textContent = String(i + 1).padStart(2, "0");
    const h = document.createElement("h3");
    h.textContent = signalName(s.key);
    const lostEl = document.createElement("span");
    lostEl.className = "fixcard__lost";
    lostEl.textContent = t.fixLost(lost);
    const next = document.createElement("p");
    next.className = "fixcard__next";
    const n = t.next[s.key];
    next.textContent = typeof n === "function" ? n(r) : n;
    card.append(num, h, lostEl, next);
    box.appendChild(card);
  });

  const ol = $("#fix-list");
  ol.innerHTML = "";
  for (const f of r.findings.slice(0, 12)) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.textContent = `${title} — ${text}`;
    ol.appendChild(li);
  }
  $("#fix-note").textContent = t.fixNote(r.findings.length);
}

function renderReport(r) {
  const ol = $("#report-body");
  ol.innerHTML = "";
  for (const line of t.report(r)) {
    const li = document.createElement("li");
    li.textContent = line;
    ol.appendChild(li);
  }
}

function reportText() {
  if (!state || state.ok === false) return "";
  return t.report(state).map((l, i) => `${i + 1}. ${l}`).join("\n");
}

function download(name, text, type) {
  const blob = new Blob([text], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function copyText(text, statusEl) {
  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = t.copied;
  } catch (e) {
    statusEl.textContent = t.copyFail;
  }
}

function useSample(kind, focus = true) {
  $("#doc-text").value = sample(kind, EN ? "en" : "ko");
  run();
  if (focus) $("#doc-text").focus({ preventScroll: true });
}

function wire() {
  $("#run-btn").addEventListener("click", run);
  $("#clear-btn").addEventListener("click", () => {
    $("#doc-text").value = "";
    state = null;
    renderEmpty();
    $("#input-status").textContent = t.empty;
    $("#doc-text").focus();
  });
  $("#sample-bad").addEventListener("click", () => useSample("bad"));
  $("#sample-bad-2").addEventListener("click", () => useSample("bad"));
  $("#sample-clean").addEventListener("click", () => useSample("clean"));

  $("#file-input").addEventListener("change", async (e) => {
    const file = (e.target.files || [])[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      $("#input-status").textContent = t.fileBig;
      return;
    }
    try {
      const text = await file.text();
      $("#doc-text").value = text;
      $("#input-status").textContent = t.fileOk(text.split(/\r?\n/).filter((l) => l.trim()).length - 1);
      run();
    } catch (err) {
      $("#input-status").textContent = t.fileError;
    }
  });

  $$(".seg").forEach((b) => {
    b.addEventListener("click", () => {
      filter = b.dataset.sev;
      $$(".seg").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (state && state.ok !== false) renderFindings(state);
    });
  });

  $$(".seg2[data-code]").forEach((b) => {
    b.addEventListener("click", () => {
      codeFilter = b.dataset.code;
      $$(".seg2[data-code]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (state && state.ok !== false) renderIdentTable(state);
    });
  });

  $("#copy-report").addEventListener("click", () => copyText(reportText(), $("#report-status")));
  $("#export-txt").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    download("salvage-report.txt", t.report(state).join("\n") + "\n", "text/plain;charset=utf-8");
    $("#report-status").textContent = t.savedTxt;
  });
  $("#export-json").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    const payload = {
      tool: "salvage", version: state.version, ruleDate: state.ruleDate,
      score: state.score, grade: state.grade, band: state.band, axes: state.axes,
      stats: state.stats, findings: state.findings.map((f) => ({ code: f.code, severity: f.severity, rows: f.rows })),
      rows: state.rowScore,
    };
    download("salvage-register.json", JSON.stringify(payload, null, 2) + "\n", "application/json;charset=utf-8");
    $("#report-status").textContent = t.savedJson;
  });
  $("#export-md").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    const md = `# ${EN ? "Wet-records salvage review — Salvage" : "습식 기록물 응급구조 판정 — Salvage"}\n\n` + t.report(state).map((l) => `- ${l}`).join("\n") + "\n";
    download("salvage-report.md", md, "text/markdown;charset=utf-8");
    $("#report-status").textContent = t.savedMd;
  });
  $("#export-csv").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    download("salvage-register.csv", toCsv(state, EN ? "en" : "ko"), "text/csv;charset=utf-8");
    $("#report-status").textContent = t.savedCsv;
  });
  $("#print-report").addEventListener("click", () => window.print());
}

wire();
useSample("bad", false);
