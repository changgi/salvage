import { describe, it, expect } from "vitest";
import {
  analyze, parseDateTime, hoursBetween, materialOf, freezeSuitable, hasText,
  classifyRow, rowVerdict, toCsv, gradeOf, bandOf, AXES, parseTable, parseCsvLine,
} from "../assets/salvage.js";
import {
  SAMPLE_BAD_KO, SAMPLE_CLEAN_KO, SAMPLE_BAD_EN, SAMPLE_CLEAN_EN,
} from "../data/samples.js";

const bad = analyze(SAMPLE_BAD_KO);
const clean = analyze(SAMPLE_CLEAN_KO);
const badEn = analyze(SAMPLE_BAD_EN);
const cleanEn = analyze(SAMPLE_CLEAN_EN);

const row = (over = {}) => ({
  noRaw: "S-1", titleRaw: "별관 서고", foundRaw: "2026-12-09 09:00", reportedRaw: "2026-12-09 09:10",
  materialRaw: "종이", qtyRaw: "10", conditionRaw: "젖음", packingRaw: "2026-12-09 15:00",
  frozenRaw: "2026-12-09 18:00", methodRaw: "동결 보관", moldRaw: "", photoRaw: "촬영 3장",
  safetyRaw: "장갑", staffRaw: "김", reviewerRaw: "박", reviewDateRaw: "2026-12-09", noteRaw: "",
  ...over,
});

describe("값 해석", () => {
  it("시각 표기 세 가지를 같은 값으로 읽는다", () => {
    expect(parseDateTime("2026-12-08 21:40")).toBe(Date.UTC(2026, 11, 8, 21, 40));
    expect(parseDateTime("2026.12.8 21:40")).toBe(Date.UTC(2026, 11, 8, 21, 40));
    expect(parseDateTime("2026년 12월 8일 21:40")).toBe(Date.UTC(2026, 11, 8, 21, 40));
    expect(parseDateTime("2026-12-08")).toBe(Date.UTC(2026, 11, 8, 0, 0));
    expect(parseDateTime("12/08 21:40")).toBeNull();
    expect(parseDateTime("")).toBeNull();
  });

  it("시간 간격을 소수 첫째 자리까지 센다", () => {
    expect(hoursBetween(Date.UTC(2026, 11, 8, 21, 40), Date.UTC(2026, 11, 9, 9, 10))).toBe(11.5);
    expect(hoursBetween(Date.UTC(2026, 11, 8, 21, 40), Date.UTC(2026, 11, 10, 21, 40))).toBe(48);
    expect(hoursBetween(null, Date.UTC(2026, 11, 9))).toBeNull();
  });

  it("빈칸과 ‘없음’을 같은 것으로 본다", () => {
    expect(hasText("없음")).toBe(false);
    expect(hasText("none")).toBe(false);
    expect(hasText("장갑")).toBe(true);
  });
});

describe("재질", () => {
  it("재질을 아홉 갈래로 나눈다", () => {
    expect(materialOf("종이(문서철)")).toBe("paper");
    expect(materialOf("Paper (files)")).toBe("paper");
    expect(materialOf("사진(유리건판)")).toBe("photo");
    expect(materialOf("Photographs (glass plate)")).toBe("photo");
    expect(materialOf("필름(마이크로필름)")).toBe("film");
    expect(materialOf("자기매체(카세트)")).toBe("magnetic");
    expect(materialOf("Magnetic tape (cassette)")).toBe("magnetic");
    expect(materialOf("광디스크(CD)")).toBe("optical");
    expect(materialOf("가죽(제본)")).toBe("leather");
    expect(materialOf("직물(현수막)")).toBe("textile");
    expect(materialOf("양피지")).toBe("parchment");
    expect(materialOf("청사진(도면)")).toBe("blueprint");
    expect(materialOf("복합")).toBeNull();
  });

  it("자기·광매체만 동결 대상이 아니다", () => {
    expect(freezeSuitable("paper")).toBe(true);
    expect(freezeSuitable("photo")).toBe(true);
    expect(freezeSuitable("magnetic")).toBe(false);
    expect(freezeSuitable("optical")).toBe(false);
    expect(freezeSuitable(null)).toBeNull();
  });
});

describe("표본 대장", () => {
  it("시간과 재질이 어긋난 표본은 82.2 B로 막힌다", () => {
    expect(bad.ok).toBe(true);
    expect(bad.score).toBe(82.2);
    expect(bad.grade).toBe("B");
    expect(bad.band).toBe("blocked");
    expect(bad.findings.length).toBe(15);
    expect(bad.stats.highCount).toBe(6);
    expect(bad.stats.medCount).toBe(9);
    expect(bad.stats.lowCount).toBe(0);
    expect(bad.stats.blocked).toBe(4);
    expect(bad.stats.holdOver).toBe(1);
    expect(bad.stats.holdMissing).toBe(1);
    expect(bad.stats.freezeMissing).toBe(2);
    expect(bad.stats.freezeWrong).toBe(1);
    expect(bad.stats.mold).toBe(1);
    expect(bad.stats.moldRisk).toBe(1);
    expect(bad.stats.lateReport).toBe(3);
    expect(bad.stats.avgRow).toBe(92.1);
    expect(bad.stats.avgHold).toBe(17.6);
    expect(bad.stats.items).toBe(1745);
  });

  it("제때 처리한 표본은 100.0 A+다", () => {
    expect(clean.score).toBe(100);
    expect(clean.grade).toBe("A+");
    expect(clean.band).toBe("ready");
    expect(clean.findings.length).toBe(0);
    expect(clean.stats.blocked).toBe(0);
    expect(clean.stats.avgRow).toBe(100);
  });

  it("영문판이 같은 점수를 낸다", () => {
    expect(badEn.score).toBe(bad.score);
    expect(badEn.findings.map((f) => f.code)).toEqual(bad.findings.map((f) => f.code));
    expect(cleanEn.score).toBe(100);
    expect(cleanEn.findings.length).toBe(0);
  });

  it("지적 코드가 기대한 자리를 짚는다", () => {
    const codes = bad.findings.map((f) => f.code);
    expect(codes).toContain("hold_over");
    expect(codes).toContain("hold_missing");
    expect(codes).toContain("freeze_wrong");
    expect(codes).toContain("freeze_missing");
    expect(codes).toContain("mold_late");
    expect(codes).toContain("mold_no_safety");
    expect(codes).toContain("report_late");
    expect(codes).toContain("no_missing");
    expect(codes).toContain("place_missing");
    expect(codes).toContain("photo_missing");
    expect(codes).toContain("reviewer_missing");
    const hold = bad.findings.find((f) => f.code === "hold_over");
    expect(hold.rows).toContain(5);
    const wrong = bad.findings.find((f) => f.code === "freeze_wrong");
    expect(wrong.rows).toContain(3);
  });
});

describe("48시간 경계", () => {
  it("47.9시간은 통과, 48.1시간은 넘는다", () => {
    const ok = analyze("사건번호,위치,발견일시,신고일시,재질,포장일시,동결일시,건조방식,사진기록,안전조치,담당자,검토자,검토일\nS-1,서고,2026-12-09 00:00,2026-12-09 00:30,종이,2026-12-10 23:54,2026-12-11 00:00,동결,3장,장갑,김,박,2026-12-11");
    expect(ok.ok).toBe(true);
    expect(ok.stats.holdOver).toBe(0);
    const over = analyze("사건번호,위치,발견일시,신고일시,재질,포장일시,동결일시,건조방식,사진기록,안전조치,담당자,검토자,검토일\nS-1,서고,2026-12-09 00:00,2026-12-09 00:30,종이,2026-12-11 00:06,2026-12-11 01:00,동결,3장,장갑,김,박,2026-12-11");
    expect(over.stats.holdOver).toBe(1);
    expect(over.band).toBe("blocked");
  });

  it("포장과 동결 가운데 이른 시각을 도착점으로 본다", () => {
    const r = analyze("사건번호,위치,발견일시,신고일시,재질,포장일시,동결일시,건조방식,사진기록,안전조치,담당자,검토자,검토일\nS-1,서고,2026-12-09 00:00,2026-12-09 00:30,종이,2026-12-09 10:00,2026-12-14 10:00,동결,3장,장갑,김,박,2026-12-09");
    expect(r.stats.holdOver).toBe(0);
  });
});

describe("재질별 처리", () => {
  it("자기매체를 동결하면 막힌다", () => {
    const r = analyze("사건번호,위치,발견일시,신고일시,재질,포장일시,동결일시,건조방식,사진기록,안전조치,담당자,검토자,검토일\nS-1,서고,2026-12-09 00:00,2026-12-09 00:30,자기매체,2026-12-09 06:00,2026-12-09 08:00,동결,3장,장갑,김,박,2026-12-09");
    expect(r.findings.map((f) => f.code)).toContain("freeze_wrong");
    expect(r.band).toBe("blocked");
  });

  it("자기매체를 상온 건조하면 통과한다", () => {
    const c = classifyRow(row({ materialRaw: "자기매체", frozenRaw: "", methodRaw: "상온 건조" }));
    expect(c.freezeWrong).toBe(false);
    expect(c.freezeMissing).toBe(false);
    expect(c.dryMissing).toBe(false);
  });

  it("동결 대상인데 동결일시가 없으면 짚는다", () => {
    const c = classifyRow(row({ frozenRaw: "" }));
    expect(c.freezeMissing).toBe(true);
  });

  it("곰팡이가 동결보다 앞서면 동결 전 발생으로 짚는다", () => {
    const c = classifyRow(row({ frozenRaw: "2026-12-10 10:00", moldRaw: "2026-12-10 06:00", safetyRaw: "격리" }));
    expect(c.moldLate).toBe(true);
    expect(c.moldRisk).toBe(true);
  });

  it("곰팡이가 났는데 격리 표시가 없으면 짚는다", () => {
    const c = classifyRow(row({ moldRaw: "2026-12-10 10:00", safetyRaw: "없음" }));
    expect(c.moldNoSafety).toBe(true);
    expect(classifyRow(row({ moldRaw: "2026-12-10 10:00", safetyRaw: "장갑" })).moldNoSafety).toBe(false);
  });
});

describe("표·판정·내보내기", () => {
  it("머리글에서 열을 알아본다", () => {
    const t = parseTable(SAMPLE_BAD_KO);
    expect(t.ok).toBe(true);
    expect(t.map.found).toBe(2);
    expect(t.map.frozen).toBe(8);
    expect(t.rows.length).toBe(12);
    expect(t.rows[0].materialRaw).toBe("종이(문서철)");
  });

  it("머리글이 없으면 거부한다", () => {
    expect(parseTable("가,나,다\n1,2,3").error).toBe("header");
    expect(parseTable("").error).toBe("empty");
  });

  it("CSV 한 줄의 따옴표를 지킨다", () => {
    expect(parseCsvLine('a,"b,c",d', ",")).toEqual(["a", "b,c", "d"]);
  });

  it("행 판정을 여덟 갈래와 정상으로 낸다", () => {
    const v = rowVerdict(row());
    expect(["incident", "report", "material", "window", "freeze", "mold", "evidence", "review", "clear"]).toContain(v);
  });

  it("등급과 구간 경계", () => {
    expect(gradeOf(95)).toBe("A+");
    expect(gradeOf(85)).toBe("A");
    expect(gradeOf(75)).toBe("B");
    expect(gradeOf(60)).toBe("C");
    expect(bandOf(90)).toBe("ready");
    expect(bandOf(70)).toBe("partial");
    expect(bandOf(69)).toBe("poor");
    expect(bandOf(100, true)).toBe("blocked");
  });

  it("CSV 머리글과 행 수가 맞는다", () => {
    const csv = toCsv(bad, "ko").trim().split("\n");
    expect(csv.length).toBe(13);
    expect(csv[0].split(",")[1]).toBe("사건번호");
    const en = toCsv(bad, "en").trim().split("\n");
    expect(en[0].split(",")[1]).toBe("Incident no");
  });

  it("축 여덟 개의 최대점 합이 100이다", () => {
    expect(AXES.length).toBe(8);
    expect(AXES.reduce((s, a) => s + a.max, 0)).toBe(100);
  });
});
