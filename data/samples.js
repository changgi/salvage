/*!
 * samples.js — 표본 대장. 값은 모두 가설이며 실제 기록물·기관과 관계없다.
 * KO/EN 두 벌을 같은 사건 흐름으로 적어, 같은 셈이 두 언어에서 같은 점수를 내는지 확인한다.
 */

export const SAMPLE_BAD_KO = `사건번호,위치,발견일시,신고일시,재질,수량,상태,포장일시,동결일시,건조방식,곰팡이,사진기록,안전조치,담당자,검토자,검토일,비고
S-001,별관 2서고 B열,2026-12-08 21:40,2026-12-08 21:55,종이(문서철),320,흠뻑 젖음,2026-12-09 09:10,2026-12-09 15:00,진공동결건조,없음,촬영 42장,전원 차단·장갑,김하늘,박서준,2026-12-09,배관 파열
S-002,별관 2서고 사진장,2026-12-08 22:10,2026-12-09 10:20,사진(유리건판),48,젖음,2026-12-09 12:00,2026-12-09 14:20,동결 보관,없음,없음,장갑,김하늘,박서준,2026-12-09,
S-003,별관 1서고 매체장,2026-12-08 22:30,2026-12-08 22:40,자기매체(카세트),70,젖음,2026-12-10 08:00,2026-12-10 09:00,동결 보관,없음,촬영 12장,장갑,이도윤,박서준,2026-12-10,
,별관 2서고 A열,2026-12-09 06:20,2026-12-09 06:30,종이(장부),120,젖음,2026-12-09 10:00,2026-12-09 11:00,동결 보관,없음,촬영 18장,전원 차단,김하늘,박서준,2026-12-09,
S-005,,2026-12-08 23:00,2026-12-09 09:00,필름(마이크로필름),36,젖음,2026-12-12 10:00,2026-12-12 15:00,동결 보관,없음,촬영 6장,장갑,이도윤,박서준,2026-12-11,보관장 이슬
S-006,지하 서고 제본장,2026-12-09 07:10,2026-12-09 07:20,가죽(제본),12,젖음,2026-12-09 09:30,,상온 건조,없음,촬영 4장,장갑,김하늘,박서준,2026-12-09,
S-007,1층 전시홀,2026-12-09 08:00,2026-12-09 08:10,직물(현수막),3,젖음,2026-12-09 20:00,2026-12-10 08:00,동결 보관,2026-12-10 06:00,촬영 3장,없음,이도윤,박서준,2026-12-10,
S-008,,2026-12-09 09:15,2026-12-09 09:25,청사진(도면),240,젖음,,, ,없음,없음,장갑,김하늘,박서준,2026-12-09,창고 누수
S-009,2층 서고 C열,2026-12-09 10:00,2026-12-09 10:05,종이(신문),600,흠뻑 젖음,2026-12-09 12:30,2026-12-09 13:10,진공동결건조,없음,촬영 30장,장갑,김하늘,,2026-12-09,
S-010,수장고 3호,2026-12-09 11:00,2026-12-09 11:10,양피지(고문서),6,젖음,2026-12-09 13:00,2026-12-09 14:00,동결 보관,없음,촬영 6장,장갑,이도윤,박서준,2026-12-09,
S-011,별관 1서고 매체장,2026-12-09 12:00,2026-12-09 12:20,광디스크(CD),210,젖음,2026-12-09 14:00,,상온 건조,없음,촬영 8장,장갑,이도윤,박서준,2026-12-09,
S-012,별관 2서고 D열,2026-12-09 13:00,2026-12-09 18:00,복합,80,젖음,2026-12-10 16:00,2026-12-10 18:00,동결 보관,없음,촬영 5장,장갑,김하늘,박서준,2026-12-10,
`;

export const SAMPLE_CLEAN_KO = `사건번호,위치,발견일시,신고일시,재질,수량,상태,포장일시,동결일시,건조방식,곰팡이,사진기록,안전조치,담당자,검토자,검토일,비고
S-101,별관 2서고 B열,2026-12-08 21:40,2026-12-08 21:52,종이(문서철),320,흠뻑 젖음,2026-12-09 08:30,2026-12-09 14:00,진공동결건조,없음,촬영 42장,전원 차단·장갑,김하늘,박서준,2026-12-09,배관 파열
S-102,별관 2서고 사진장,2026-12-08 22:10,2026-12-08 22:25,사진(유리건판),48,젖음,2026-12-09 09:00,2026-12-09 13:30,동결 보관,없음,촬영 16장,장갑·분리 포장,김하늘,박서준,2026-12-09,
S-103,별관 1서고 매체장,2026-12-08 22:30,2026-12-08 22:38,자기매체(카세트),70,젖음,2026-12-09 06:00,,상온 건조,없음,촬영 12장,장갑,이도윤,박서준,2026-12-09,동결 금지 매체
S-104,별관 2서고 A열,2026-12-09 06:20,2026-12-09 06:30,종이(장부),120,젖음,2026-12-09 09:40,2026-12-09 10:30,동결 보관,없음,촬영 18장,전원 차단,김하늘,박서준,2026-12-09,
S-105,지하 서고 필름장,2026-12-08 23:00,2026-12-08 23:10,필름(마이크로필름),36,젖음,2026-12-09 12:00,2026-12-09 16:00,동결 보관,없음,촬영 6장,장갑,이도윤,박서준,2026-12-09,보관장 이슬
S-106,지하 서고 제본장,2026-12-09 07:10,2026-12-09 07:18,가죽(제본),12,젖음,2026-12-09 09:30,2026-12-09 11:00,동결 보관,없음,촬영 4장,장갑,김하늘,박서준,2026-12-09,
S-107,1층 전시홀,2026-12-09 08:00,2026-12-09 08:06,직물(현수막),3,젖음,2026-12-09 19:00,2026-12-10 08:00,동결 보관,없음,촬영 3장,격리·보호구,이도윤,박서준,2026-12-10,
S-108,별관 1서고 도면장,2026-12-09 09:15,2026-12-09 09:22,청사진(도면),240,젖음,2026-12-09 15:00,2026-12-09 18:00,동결 보관,없음,촬영 22장,전원 차단·장갑,김하늘,박서준,2026-12-09,창고 누수
S-109,2층 서고 C열,2026-12-09 10:00,2026-12-09 10:08,종이(신문),600,흠뻑 젖음,2026-12-09 12:30,2026-12-09 13:10,진공동결건조,없음,촬영 30장,장갑,김하늘,박서준,2026-12-09,
S-110,수장고 3호,2026-12-09 11:00,2026-12-09 11:09,양피지(고문서),6,젖음,2026-12-09 13:00,2026-12-09 14:00,동결 보관,없음,촬영 6장,장갑·완충,이도윤,박서준,2026-12-09,
S-111,별관 1서고 매체장,2026-12-09 12:00,2026-12-09 12:10,광디스크(CD),210,젖음,2026-12-09 14:00,,상온 건조,없음,촬영 8장,장갑,이도윤,박서준,2026-12-09,
S-112,별관 2서고 D열,2026-12-09 13:00,2026-12-09 13:12,종이(카드),80,젖음,2026-12-10 09:00,2026-12-10 11:00,동결 보관,없음,촬영 5장,전원 차단·장갑,김하늘,박서준,2026-12-10,
`;

export const SAMPLE_BAD_EN = `Incident no,Place,Found at,Reported at,Material,Qty,Condition,Packed at,Frozen at,Drying method,Mould,Photo record,Safety,Handler,Reviewer,Review date,Note
S-001,Annex store 2 aisle B,2026-12-08 21:40,2026-12-08 21:55,Paper (files),320,Soaked,2026-12-09 09:10,2026-12-09 15:00,Vacuum freeze-dry,None,42 photos,Power off,Kim Ha-neul,Park Seo-jun,2026-12-09,Pipe burst
S-002,Annex store 2 photo cabinet,2026-12-08 22:10,2026-12-09 10:20,Photographs (glass plate),48,Wet,2026-12-09 12:00,2026-12-09 14:20,Freezing,None,None,Gloves,Kim Ha-neul,Park Seo-jun,2026-12-09,
S-003,Annex store 1 media room,2026-12-08 22:30,2026-12-08 22:40,Magnetic tape (cassette),70,Wet,2026-12-10 08:00,2026-12-10 09:00,Freezing,None,12 photos,Gloves,Lee Do-yun,Park Seo-jun,2026-12-10,
,Annex store 2 aisle A,2026-12-09 06:20,2026-12-09 06:30,Paper (ledgers),120,Wet,2026-12-09 10:00,2026-12-09 11:00,Freezing,None,18 photos,Power off,Kim Ha-neul,Park Seo-jun,2026-12-09,
S-005,,2026-12-08 23:00,2026-12-09 09:00,Microfilm,36,Wet,2026-12-12 10:00,2026-12-12 15:00,Freezing,None,6 photos,Gloves,Lee Do-yun,Park Seo-jun,2026-12-11,Condensation
S-006,Basement bindery,2026-12-09 07:10,2026-12-09 07:20,Leather (bindings),12,Wet,2026-12-09 09:30,,Air drying,None,4 photos,Gloves,Kim Ha-neul,Park Seo-jun,2026-12-09,
S-007,Ground floor gallery,2026-12-09 08:00,2026-12-09 08:10,Textile (banner),3,Wet,2026-12-09 20:00,2026-12-10 08:00,Freezing,2026-12-10 06:00,3 photos,None,Lee Do-yun,Park Seo-jun,2026-12-10,
S-008,,2026-12-09 09:15,2026-12-09 09:25,Blueprint,240,Wet,,,None,None,None,Gloves,Kim Ha-neul,Park Seo-jun,2026-12-09,Store leak
S-009,Store 2 aisle C,2026-12-09 10:00,2026-12-09 10:05,Paper (newspapers),600,Soaked,2026-12-09 12:30,2026-12-09 13:10,Vacuum freeze-dry,None,30 photos,Gloves,Kim Ha-neul,,2026-12-09,
S-010,Vault 3,2026-12-09 11:00,2026-12-09 11:10,Parchment,6,Wet,2026-12-09 13:00,2026-12-09 14:00,Freezing,None,6 photos,Gloves,Lee Do-yun,Park Seo-jun,2026-12-09,
S-011,Annex store 1 media room,2026-12-09 12:00,2026-12-09 12:20,Optical disc (CD),210,Wet,2026-12-09 14:00,,Air drying,None,8 photos,Gloves,Lee Do-yun,Park Seo-jun,2026-12-09,
S-012,Annex store 2 aisle D,2026-12-09 13:00,2026-12-09 18:00,Mixed,80,Wet,2026-12-10 16:00,2026-12-10 18:00,Freezing,None,5 photos,Gloves,Kim Ha-neul,Park Seo-jun,2026-12-10,
`;

export const SAMPLE_CLEAN_EN = `Incident no,Place,Found at,Reported at,Material,Qty,Condition,Packed at,Frozen at,Drying method,Mould,Photo record,Safety,Handler,Reviewer,Review date,Note
S-101,Annex store 2 aisle B,2026-12-08 21:40,2026-12-08 21:52,Paper (files),320,Soaked,2026-12-09 08:30,2026-12-09 14:00,Vacuum freeze-dry,None,42 photos,Power off,Kim Ha-neul,Park Seo-jun,2026-12-09,Pipe burst
S-102,Annex store 2 photo cabinet,2026-12-08 22:10,2026-12-08 22:25,Photographs (glass plate),48,Wet,2026-12-09 09:00,2026-12-09 13:30,Freezing,None,16 photos,Gloves and separated,Kim Ha-neul,Park Seo-jun,2026-12-09,
S-103,Annex store 1 media room,2026-12-08 22:30,2026-12-08 22:38,Magnetic tape (cassette),70,Wet,2026-12-09 06:00,,Air drying,None,12 photos,Gloves,Lee Do-yun,Park Seo-jun,2026-12-09,Do not freeze
S-104,Annex store 2 aisle A,2026-12-09 06:20,2026-12-09 06:30,Paper (ledgers),120,Wet,2026-12-09 09:40,2026-12-09 10:30,Freezing,None,18 photos,Power off,Kim Ha-neul,Park Seo-jun,2026-12-09,
S-105,Basement film room,2026-12-08 23:00,2026-12-08 23:10,Microfilm,36,Wet,2026-12-09 12:00,2026-12-09 16:00,Freezing,None,6 photos,Gloves,Lee Do-yun,Park Seo-jun,2026-12-09,Condensation
S-106,Basement bindery,2026-12-09 07:10,2026-12-09 07:18,Leather (bindings),12,Wet,2026-12-09 09:30,2026-12-09 11:00,Freezing,None,4 photos,Gloves,Kim Ha-neul,Park Seo-jun,2026-12-09,
S-107,Ground floor gallery,2026-12-09 08:00,2026-12-09 08:06,Textile (banner),3,Wet,2026-12-09 19:00,2026-12-10 08:00,Freezing,None,3 photos,Isolated, Lee Do-yun,Park Seo-jun,2026-12-10,
S-108,Annex store 1 drawing room,2026-12-09 09:15,2026-12-09 09:22,Blueprint,240,Wet,2026-12-09 15:00,2026-12-09 18:00,Freezing,None,22 photos,Power off,Kim Ha-neul,Park Seo-jun,2026-12-09,Store leak
S-109,Store 2 aisle C,2026-12-09 10:00,2026-12-09 10:08,Paper (newspapers),600,Soaked,2026-12-09 12:30,2026-12-09 13:10,Vacuum freeze-dry,None,30 photos,Gloves,Kim Ha-neul,Park Seo-jun,2026-12-09,
S-110,Vault 3,2026-12-09 11:00,2026-12-09 11:09,Parchment,6,Wet,2026-12-09 13:00,2026-12-09 14:00,Freezing,None,6 photos,Gloves and padding,Lee Do-yun,Park Seo-jun,2026-12-09,
S-111,Annex store 1 media room,2026-12-09 12:00,2026-12-09 12:10,Optical disc (CD),210,Wet,2026-12-09 14:00,,Air drying,None,8 photos,Gloves,Lee Do-yun,Park Seo-jun,2026-12-09,
S-112,Annex store 2 aisle D,2026-12-09 13:00,2026-12-09 13:12,Paper (cards),80,Wet,2026-12-10 09:00,2026-12-10 11:00,Freezing,None,5 photos,Power off,Kim Ha-neul,Park Seo-jun,2026-12-10,
`;

export function sample(kind, lang = "ko") {
  const en = lang === "en";
  if (kind === "clean") return en ? SAMPLE_CLEAN_EN : SAMPLE_CLEAN_KO;
  return en ? SAMPLE_BAD_EN : SAMPLE_BAD_KO;
}
