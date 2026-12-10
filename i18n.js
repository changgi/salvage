/*!
 * i18n.js — KO/EN bilingual overlay, zero network requests. (i18n.template v2.1 런타임)
 *
 * Dictionary keys are Korean strings exactly as rendered; values are the English edition.
 * Language resolution: ?lang=ko|en → localStorage i18n-lang → timezone/language.
 */
(function () {
  'use strict';

  var DICT = {
"Salvage — 물에 젖은 기록물, 48시간": "Salvage — wet records, 48 hours",
"대장 넣기로 바로 가기": "Skip to the register",
"Salvage 홈": "Salvage home",
"습식 기록물 응급구조": "Wet-records salvage",
"주요 섹션": "Main sections",
"대장": "Register",
"판정": "Verdict",
"사건별": "By incident",
"할 일": "To do",
"보고서": "Report",
"기준": "Rules",
"물에 젖은 기록물,": "Wet records,",
"48시간": "48 hours",
"물에 젖은 종이는 48시간 안에 포장해 동결 보관으로 넘겨야 합니다. 그 시간이 지나면 곰팡이가 자라고 장이 서로 붙어 굳으며, 72시간을 넘기면 복원 비용이 급격히 오릅니다. 재질도 갈라야 합니다 — 종이·사진·필름·가죽·직물·양피지는 동결이 원칙이고, 테이프·디스크·CD는 동결하면 층이 벌어지므로 젖은 채 두지 말고 48시간 안에 상온 건조해야 합니다. 이 도구는 응급구조 대장을 여덟 신호에 견주어, 발견과 신고, 재질, 포장·동결 시각, 곰팡이, 사진과 안전 조치 가운데 어긋난 자리를 행 번호로 먼저 짚습니다. 재난 직후, 또는 처리 경과를 보고하기 전에 한 번 돌려 보세요. 대장은 저장되지도 전송되지도 않습니다.": "Wet paper has to be packed and moved to frozen storage within 48 hours. After that mould grows and the leaves block together, and past 72 hours the cost of recovery climbs sharply. The material matters too — paper, photographs, film, leather, textile and parchment are frozen, while tapes, disks and CDs delaminate in a freezer and must be air-dried within 48 hours instead of left wet. This tool sets a salvage register against eight signals and points, row by row, to what does not line up — discovery and report, material, packing and freezing times, mould, photographs and safety measures. Run it right after a disaster, or before reporting how the response went. The register is neither stored nor sent.",
"바로 판정하기": "Try the sample",
"내 대장 넣기": "Check my own register",
"판정 기준": "How it judges",
"표본 사건": "sample incidents",
"판정 신호": "signals",
"대장 항목": "register fields",
"전송": "sent",
"표본 습식 기록물 응급구조 판정 요약": "Sample wet-records salvage verdict summary",
"표본 · 가상 응급구조 대장 12건": "Sample · 12 fictional incidents",
"12행 · 17열": "12 rows · 17 fields",
"지적 15건": "15 findings",
"사건별 판정 분포 — 정상 3 · 동결·건조 2 · 48시간 2 · 사건·신고·곰팡이·검토 5": "Verdict mix — 3 sound · 2 freeze or dry · 2 48-hour window · 5 incident, report, mould or review",
"정상": "Sound",
"동결·건조": "Freeze & dry",
"사건·신고·곰팡이·검토": "Incident, report, mould, review",
"사건": "Incident",
"어긋난 자리": "Where it fails",
"별관 사진장 유리건판": "Annex photo cabinet, glass plates",
"신고 지연": "Late report",
"발견 12시간 뒤 신고": "Reported 12 hours after discovery",
"매체장 카세트": "Media room cassettes",
"동결 금지 매체": "Must not freeze",
"동결 보관으로 넘김": "Sent to freezing",
"도면장 청사진": "Drawing room blueprints",
"48시간 기록 없음": "No 48-hour record",
"포장·동결 미기재": "Packing and freezing blank",
"48시간 초과": "Past 48 hours",
"동결 누락·오류": "Missing or wrong freeze",
"곰팡이": "Mould",
"01 — 대장": "01 — Register",
"사건 한 건에 한 줄이면 됩니다": "One line per incident is enough",
"머리글 한 줄과 피해 건당 한 줄입니다. 쉼표와 탭을 모두 받고, 엑셀에서 복사한 표를 붙여넣어도 됩니다. 재질에는 종이·사진·필름·자기매체·광매체·가죽·직물·양피지·청사진처럼 적습니다. 괄호 안 설명은 없어도 되고, “종이(문서철)”처럼 적어도 알아봅니다. 시각은 2026-12-08 21:40 형식이 가장 안전하며, 날짜만 적으면 00:00으로 셉니다. 포장일시와 동결일시 가운데 이른 시각을 48시간의 도착점으로 봅니다. 곰팡이 칸에는 발생일시나 “발생”을 적고, 안전조치 칸에는 전원 차단·장갑·격리·보호구처럼 적습니다. 대장은 브라우저 안에서만 읽습니다.": "A header line, then one line per damaged item. Commas and tabs both work, and a table copied from Excel pastes straight in. Write the material as paper, photographs, film, magnetic, optical, leather, textile, parchment or blueprint; the bracket note is optional and “paper (files)” is understood. Times in 2026-12-08 21:40 form are safest, and a date alone counts as 00:00. The earlier of the packing and freezing times is taken as the end of the 48 hours. In the mould field write the time it appeared or “found”, and in the safety field write power off, gloves, isolation or protection. The register is read inside the browser only.",
"습식 기록물 응급구조 대장": "Wet-records salvage register",
"대장 파일 고르기": "Choose a register file",
"표본 — 시간과 재질이 어긋난 대장": "Sample — times and materials that do not match",
"표본 — 제때 처리한 대장": "Sample — a register done in time",
"판정하기": "Judge",
"비우기": "Clear",
"머리글 예 — 사건번호, 위치, 발견일시, 신고일시, 재질, 수량, 상태, 포장일시, 동결일시, 건조방식, 곰팡이, 사진기록, 안전조치, 담당자, 검토자, 검토일, 비고. 열 이름이 조금 달라도 알아보고, 없는 열은 건너뜁니다.": "Header example — incident no, place, found at, reported at, material, qty, condition, packed at, frozen at, drying method, mould, photo record, safety, handler, reviewer, review date, note. Similar column names are recognised; missing ones are skipped.",
"02 — 판정": "02 — Verdict",
"이 대장은 48시간을 지켰는가": "Did this register hold the 48 hours?",
"여덟 신호는 각각 다른 자리를 봅니다. 사건·위치는 번호와 장소·발견 시각으로 이 피해를 특정할 수 있는가, 신고·초동은 발견 뒤 2시간 안에 알렸는가, 재질 분류는 동결과 상온 건조를 가를 수 있게 적었는가, 48시간은 포장이나 동결까지 48시간을 넘기지 않았는가, 동결·건조는 재질에 맞는 방식인가, 곰팡이는 동결 전에 나지 않았고 격리·보호구를 표시했는가, 기록·안전은 현장 사진과 안전 조치가 있는가, 검토·보고는 담당자·검토자·검토일이 남았는가입니다. 각 신호는 그 신호에 걸린 행의 비율만큼 점수를 잃습니다.": "Each of the eight signals looks at a different place. Incident and place: can this damage be fixed by number, place and found time? Report and first action: was anyone told within two hours of discovery? Material: is it written so freezing or air drying can be chosen? The 48-hour window: did packing or freezing come within 48 hours? Freeze and dry: is the treatment right for the material? Mould: did it appear before freezing, and were isolation and protection noted? Record and safety: are there scene photographs and a safety measure? Review: are the handler, reviewer and review date kept? Each signal loses points in proportion to the rows it catches.",
"대장 점수": "Register score",
"높음": "High",
"보통": "Medium",
"낮음": "Low",
"여덟 신호": "Eight signals",
"발견한 것": "What was found",
"심각도 필터": "Severity filter",
"전체": "All",
"03 — 사건별": "03 — By incident",
"어느 사건부터 다시 볼까": "Which incident to look at first",
"막대 하나가 피해 건 하나이고, 길이는 그 행에 사건·신고·재질·48시간·동결·곰팡이·기록·검토가 얼마나 붙었는지입니다. 낮은 행은 “아직 응급처리를 확인할 수 없는 사건”입니다. 48시간을 넘긴 사건과 곰팡이가 난 사건부터 손대면, 복원 비용이 달라질 사건과 서류만 고칠 사건을 나눌 수 있습니다.": "One bar is one damaged item, and its length is how much incident, report, material, 48-hour window, freezing, mould, record and review that row carries. A low row is an incident whose salvage cannot yet be confirmed. Starting with the ones past 48 hours and the ones with mould splits the list into incidents whose recovery cost changes and incidents where only the papers change.",
"행별 완성도": "Row completeness",
"90점 이상": "90 and above",
"75–90점": "75–90",
"75점 미만": "Below 75",
"사건·48시간·동결·곰팡이": "Incident, 48 hours, freeze, mould",
"문제 유형 필터": "Issue filter",
"사건·신고": "Incident & report",
"기록·검토": "Record & review",
"포장·동결까지": "To pack or freeze",
"04 — 할 일": "04 — To do",
"이번에 바꿀 세 가지": "Three things to change now",
"점수를 가장 많이 잃은 신호부터 정합니다. 발견 시각이 비었거나 48시간이 넘은 사건은 발견·포장·동결 시각을 원본 일지에서 다시 옮겨 적고, 그때부터 남은 시간을 셉니다. 동결이 원칙인 재질에 동결일시가 없으면 동결 보관으로 넘긴 시각을 남기고, 자기·광매체를 동결한 사건은 즉시 꺼내 상온 건조로 바꿉니다. 곰팡이가 동결 전에 났다면 격리하고 보호구를 쓰며, 복원 우선순위를 다시 잡습니다. 고친 뒤 같은 대장을 다시 넣어 점수와 지적 수가 어떻게 움직이는지 남기세요.": "Start with the signal that lost the most. For an incident with no found time or past 48 hours, copy the found, packed and frozen times again from the original log and count what was left from there. For a freezable material with no freezing time, record when it reached frozen storage; for a magnetic or optical medium that was frozen, take it out now and switch to air drying. If mould appeared before freezing, isolate it, wear protection and re-set the recovery priority. After fixing, run the same register again and note how the score and the finding count moved.",
"확인 목록": "Check list",
"05 — 보고서": "05 — Report",
"숫자에 조건을 붙여": "Put the conditions beside the numbers",
"몇 건 가운데 몇 건인지, 어느 시한과 재질 기준으로 보았는지를 함께 적습니다. 이 보고서는 복원 가능성이나 담당자의 책임을 판정하지 않고, 재난 조사나 복원 의뢰 전에 다시 볼 자리를 정리할 뿐입니다.": "How many out of how many, and against which deadline and material rules. The report does not judge whether a record can be recovered or hold anyone responsible; it lists what to look at again before a disaster investigation or a conservation request.",
"문장 복사": "Copy text",
"Markdown 저장": "Save Markdown",
"TXT 저장": "Save TXT",
"JSON 저장": "Save JSON",
"CSV 저장": "Save CSV",
"인쇄 · PDF": "Print · PDF",
"06 — 기준": "06 — Rules",
"무엇을 세고, 무엇은 세지 않는가": "What is counted, and what is not",
"48시간이 첫 번째 시한이다": "48 hours is the first deadline",
"국가기록원 「기록물 재난 대응 매뉴얼」과 수해 기록물 응급처리 지침은 물에 젖은 종이 기록물을 발견 뒤 48시간 안에 포장해 동결 보관으로 넘기도록 정합니다. 48시간이 지나면 곰팡이가 자라고 장이 서로 붙어 굳으며, 72시간을 넘기면 복원 비용이 급격히 오릅니다. 이 도구는 발견일시에서 포장일시·동결일시 가운데 이른 시각까지를 시간으로 세고, 48시간을 넘긴 행과 아예 기록이 없는 행을 함께 짚습니다.": "The national archives disaster response manual and wet-records salvage guidance require water-damaged paper records to be packed and moved to frozen storage within 48 hours of discovery. After 48 hours mould grows and the leaves block together; past 72 hours the cost of recovery climbs sharply. This tool measures from the found time to the earlier of the packed and frozen times, and points to rows past 48 hours as well as rows with no record at all.",
"재질이 처리 방법을 가른다": "The material decides the treatment",
"종이·사진·필름·가죽·직물·양피지는 동결 보관이 원칙입니다. 자기매체(테이프·카세트·디스크)와 광매체(CD·DVD)는 동결하면 층이 벌어지고 코팅이 손상되므로, 젖은 채로 두지 말고 48시간 안에 상온 건조해야 합니다. 사진, 특히 유리건판과 네거티브는 동결 전에 서로 분리하고 완충 포장합니다. 이 도구는 재질 표기가 동결 대상인지 아닌지 가려, 동결 누락과 동결 금지 매체의 동결을 나눠 짚습니다.": "Paper, photographs, film, leather, textile and parchment are frozen as a rule. Magnetic media (tape, cassette, disk) and optical media (CD, DVD) delaminate and lose their coating in a freezer, so they must not be left wet — air-dry them within 48 hours. Photographs, especially glass plates and negatives, are separated and padded before freezing. This tool reads the material and splits a missing freeze from freezing a medium that must not be frozen.",
"곰팡이는 시각으로 드러난다": "Mould shows itself in the times",
"곰팡이는 습도 70% 이상에서 48~72시간 뒤 발생합니다. 곰팡이가 핀 기록물은 다른 기록물과 같은 공간에 두지 않고 격리하며, 마스크·장갑 같은 보호구를 착용합니다. 이 도구는 곰팡이 발생일시가 동결·포장 시각보다 앞서면 “동결 전 발생”으로, 발생했는데 격리·보호구 표시가 없으면 “격리 누락”으로 짚습니다. 발견 즉시 신고했는지도 2시간을 기준으로 함께 봅니다.": "Mould appears after 48–72 hours above 70% humidity. Mouldy records are kept out of the room with the rest, isolated, and handled with masks and gloves. This tool marks “mould before freezing” when the mould time precedes packing or freezing, and “isolation missing” when mould is recorded without isolation or protection. It also checks the report against a two-hour limit.",
"낮은 점수는 “이 대장으로는 응급구조가 제때 됐는지 확인할 수 없다”는 뜻입니다. 기록물의 복원 가능성이나 담당자의 책임에 대한 판단이 아니며, 재난 조사·감사를 대신하지 않습니다. 기관의 재난 대응 매뉴얼과 보존과학 담당자가 다른 시한·방법을 두면 그 값이 우선입니다. 이 페이지는 감사나 인사 평가가 아닙니다.": "A low score means “this register cannot show that the salvage was done in time”. It is not a judgment on whether a record can be recovered or on anyone's responsibility, and does not replace a disaster investigation or an audit. Where an institution's manual or a conservator sets another deadline or method, that prevails. This page is not an audit or a staff appraisal.",
"수해·누수로 젖은 기록물의 발견·신고·재질·포장·동결·건조·곰팡이를 여덟 신호와 견주어, 48시간을 넘긴 사건과 재질에 맞지 않는 처리를 행 번호로 짚는 정적 페이지입니다. 대장을 저장하거나 어디로 보내지 않습니다.": "A static page that compares the discovery, report, material, packing, freezing, drying and mould of water-damaged records against eight signals and points, row by row, to incidents past 48 hours and treatments that do not suit the material. The register is neither stored nor sent anywhere.",
"바닥글 링크": "Footer links",
"GitHub 저장소": "GitHub repository",
"사용 안내": "Guide",
"MIT 라이선스": "MIT licence",
"만든 사람": "Made by",
"© 2026 송창기 · MIT License · 개인정보 처리 없음": "© 2026 Song Chang-gi · MIT License · no personal data",
"버전": "Version",
"· 외부 CDN 0 · 정적 페이지": "· zero external CDN · static page"
};
  var RULES = [];
  var TITLE_EN = "Salvage — wet records, 48 hours";
  var META_EN = {"og:locale": "en_US", "og:title": "Wet records, 48 hours", "og:description": "Wet paper must reach frozen storage within 48 hours; tapes and CDs must not be frozen. Those two lines are what this tool checks in a register. Never sent.", "twitter:title": "Salvage — wet records, 48 hours", "twitter:description": "The 48-hour freeze window, treatment by material, when mould appeared. Eight signals on a wet-records salvage register.", "og:image:alt": "Salvage screen — eight signals on a wet-records salvage register"};
  var SITE_CSS = "";

  var KO = /[\uac00-\ud7af]/;
  var KO_G = /[\uac00-\ud7af]/g;
  var LS_KEY = 'i18n-lang';
  var BOT = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|pinterest|kakaotalk|telegrambot|whatsapp|discordbot/i;

  var script = document.currentScript || document.querySelector('script[src*="i18n.js"]');
  var ds = (script && script.dataset) || {};
  var slotSel = ds.slot || '';
  var baseLang = (ds.base || 'ko').toLowerCase().slice(0, 2) === 'en' ? 'en' : 'ko';
  if (ds.key) LS_KEY = ds.key;

  var params = null;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }

  function paramLang() {
    try {
      var v = String((params && params.get('lang')) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function storedLang() {
    try {
      var v = String(localStorage.getItem(LS_KEY) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function remember(lang) {
    try { localStorage.setItem(LS_KEY, lang); } catch (e) { /* private mode */ }
  }

  function autoLang() {
    try {
      if (BOT.test(navigator.userAgent || '')) return baseLang;
      var tz = '';
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { tz = ''; }
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      if (tz === 'Asia/Seoul' || nav.indexOf('ko') === 0) return 'ko';
      return 'en';
    } catch (e) { return baseLang; }
  }

  var qLang = paramLang();
  var lang, source;
  if (qLang) {
    lang = qLang;
    source = 'url';
    remember(lang);          // a shared ?lang=en link keeps its language on later pages
  } else {
    var s = storedLang();
    if (s) { lang = s; source = 'stored'; }
    else { lang = autoLang(); source = 'auto'; }
  }
  var isEN = lang === 'en';

  /* 계열 내비(hub-nav.js)가 실행 순서와 무관하게 같은 언어를 보도록 즉시 동기화한다. */
  try {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('data-i18n-source', source);
  } catch (e) { /* noop */ }

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function lookup(s) {
    var k = norm(s);
    if (!k || !KO.test(k)) return null;
    return Object.prototype.hasOwnProperty.call(DICT, k) ? DICT[k] : null;
  }

  /* Dynamic strings (counts, dates, numbers) — an ordered rule list per site. */
  /* 억원 → KRW with a readable magnitude (437억원 → KRW 43.7bn, 74,000억원 → KRW 7.4tn). */
  function eok(n) {
    if (!isFinite(n)) return null;
    var v, u;
    if (n >= 10000) { v = n / 10000; u = 'tn'; }
    else if (n >= 10) { v = n / 10; u = 'bn'; }
    else { v = n * 100; u = 'm'; }
    var d = v >= 100 ? 0 : 1;
    return 'KRW ' + v.toFixed(d).replace(/\.0$/, '') + u;
  }

  function ruleify(s) {
    if (!KO.test(s)) return null;
    var out = s;
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i], fmt = r[3] || '';
      try {
        if (fmt === 'eok') {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), function (m, g1) {
            var t = eok(parseFloat(String(g1).replace(/,/g, '')));
            return t == null ? m : t;
          });
        } else {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), r[2]);
        }
      } catch (e) { /* noop */ }
    }
    /* Accept a partial rule pass when most of the Korean is gone — the echo of a
       user's own query (?q=진료기록부) legitimately stays in Korean. */
    if (out === s) return null;
    var before = (s.match(KO_G) || []).length, after = (out.match(KO_G) || []).length;
    return !after || after <= before * 0.4 ? out : null;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description'];

  function applyAttrs(root) {
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt],[aria-description]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], tag = (el.tagName || '').toLowerCase();
      if (tag === 'script' || tag === 'style') continue;
      for (var j = 0; j < ATTRS.length; j++) {
        var a = ATTRS[j], v = el.getAttribute(a);
        if (!v || !KO.test(v)) continue;
        var t = lookup(v) || ruleify(v);
        if (t != null) el.setAttribute(a, t);
      }
    }
  }

  /* A text node inside <pre>/<code> can hold several lines; translate line by line so the
     terminal layout and its indentation survive. */
  function applyLines(n) {
    var raw = n.nodeValue;
    if (raw.indexOf('\n') < 0) return null;
    var lines = raw.split('\n'), hit = false;
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !KO.test(m[2])) continue;
      var t = lookup(m[2]) || ruleify(m[2]);
      if (t != null) { lines[i] = m[1] + t + m[3]; hit = true; }
    }
    return hit ? lines.join('\n') : null;
  }

  function applyTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var jobs = [], n, t, r;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !KO.test(n.nodeValue)) continue;
      var parent = (n.parentNode && n.parentNode.nodeName || '').toLowerCase();
      if (parent === 'script' || parent === 'style') continue;   /* JS/CSS 문자열은 건드리지 않는다 */
      t = lookup(n.nodeValue);
      if (t != null) { jobs.push([n, t, 1]); continue; }
      var pl = applyLines(n);
      if (pl != null) { jobs.push([n, pl, 0]); continue; }
      r = ruleify(n.nodeValue);
      if (r != null) jobs.push([n, r, 0]);
    }
    for (var i = 0; i < jobs.length; i++) {
      if (!jobs[i][2]) { jobs[i][0].nodeValue = jobs[i][1]; continue; }
      var raw = jobs[i][0].nodeValue;
      var lead = (raw.match(/^\s*/) || [''])[0];
      var trail = (raw.match(/\s*$/) || [''])[0];
      jobs[i][0].nodeValue = lead + jobs[i][1] + trail;
    }
  }

  /* Block pass: a sentence split by inline markup (<b>, <br>, <em>) is matched whole.
     Only an element that holds Korean in its *own* text nodes qualifies — a decorative
     container (<div class="ph"><span class="dots">…</span><b>실측 규모</b></div>) whose
     Korean sits inside styled children keeps its structure; the child is translated by
     the text-node pass instead. Interactive or media descendants are never replaced
     unless the EN edition carries its own <a>/<button> markup. */
  var BLOCK_SEL = 'h1,h2,h3,h4,h5,h6,p,li,td,th,summary,figcaption,dt,dd,blockquote,caption,label,div,strong,em,b,small';
  var GUARD = 'a,button,input,select,textarea,img,svg,video,iframe,audio,[role="button"],[onclick]';

  function ownText(el) {
    var s = '';
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) s += n.nodeValue;
    }
    return s;
  }

  function applyBlocks(root) {
    var els = root.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.children.length) continue;
      if (!KO.test(ownText(el))) continue;
      if (!KO.test(el.textContent)) continue;
      var t = lookup(el.innerText) || lookup(el.textContent);
      if (t == null) continue;
      if (el.querySelector(GUARD) && t.indexOf('<a ') === -1 && t.indexOf('<button') === -1) continue;
      el.innerHTML = t;
    }
  }

  function setMeta() {
    if (!isEN) return;
    if (TITLE_EN && document.title !== TITLE_EN) document.title = TITLE_EN;
    for (var k in META_EN) {
      if (!Object.prototype.hasOwnProperty.call(META_EN, k)) continue;
      var el = document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]');
      if (el) el.setAttribute('content', META_EN[k]);
    }
  }

  var applying = false;
  function applyAll() {
    if (applying) return;
    applying = true;
    try {
      if (document.body) {
        applyBlocks(document.body);
        applyTextNodes(document.body);
        applyAttrs(document.body);
      }
      setMeta();
    } finally { applying = false; }
  }

  /* ── KO/EN control — header slot, fixed pill as fallback ─────────────────── */
  var CSS = '' +
    '.ls{--ls-line:rgba(127,127,127,.42);--ls-hover:rgba(127,127,127,.14);--ls-on:rgba(127,127,127,.20);' +
    '--ls-ink:#0f172a;color:var(--ls-ink);' +
    'display:inline-flex;align-items:center;gap:0;flex:0 0 auto;padding:2px;border:1px solid var(--ls-line);' +
    'border-radius:999px;font:800 12px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;' +
    'letter-spacing:.04em;vertical-align:middle}' +
    '.ls[data-ink="light"]{--ls-ink:#f5f7fa;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24)}' +
    '.ls a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 10px;' +
    'border-radius:999px;color:var(--ls-ink);text-decoration:none;transition:background-color .18s,color .18s}' +
    '.ls a:hover{background:var(--ls-hover)}' +
    '.ls a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '.ls a[aria-current="true"]{background:var(--ls-on);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px}' +
    '.ls-sep{width:1px;height:14px;background:var(--ls-line)}' +
    '.ls .ls-d{display:contents}' +
    '.ls .ls-m{display:none}' +
    '@media (max-width:640px){.ls .ls-d{display:none}.ls .ls-m{display:inline-flex}}' +
    /* 떠 있는 필: backdrop-filter/transform 이 걸린 헤더 안에서는 position:fixed 의 기준이
       그 헤더가 되므로 body 로 옮겨 단다. 어두운 판 위에서도 4.5:1 이 넘는 밝은 잉크. */
    '.ls[data-placed="float"]{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    '--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    'background:rgba(18,22,30,.92);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);' +
    'box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '.ls[data-placed="float"] a{min-width:44px;min-height:44px}' +
    '#ls-fixed{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    'background:rgba(18,22,30,.92);color:#f8fafc;--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);' +
    '--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    '-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '#ls-fixed a{min-width:44px;min-height:44px}' +
    '#ls-fixed[data-inv="1"]{background:rgba(255,255,255,.94);color:#0f172a;--ls-ink:#0f172a;' +
    '--ls-line:rgba(15,23,42,.20);--ls-hover:rgba(15,23,42,.06);--ls-on:rgba(15,23,42,.12)}' +
    '@media print{.ls,#ls-fixed{display:none}}';

  function hrefFor(target) {
    var u;
    try { u = new URL(location.href); } catch (e) {
      return target === 'en' ? '?lang=en' : '?lang=ko';
    }
    u.searchParams.set('lang', target);   /* KO 쪽도 lang=ko 로 못 박아 공유·재방문에 같은 언어가 뜨게 */
    return u.pathname + (u.search || '') + u.hash;
  }

  function esc(s) { return String(s).replace(/"/g, '%22').replace(/</g, '%3C'); }

  function buildSwitch() {
    if (document.getElementById('ls-fixed') || document.querySelector('.ls')) return;
    var st = document.createElement('style');
    st.textContent = CSS + SITE_CSS;
    document.head.appendChild(st);

    var box = document.createElement('div');
    box.className = 'ls';
    box.setAttribute('data-ink', ds.ink || 'dark');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', isEN ? 'Language' : 'Language / 언어');
    box.innerHTML =
      '<span class="ls-d">' +
      '<a href="' + esc(hrefFor('ko')) + '" lang="ko" hreflang="ko" data-set="ko"' + (isEN ? '' : ' aria-current="true"') + '>KO</a>' +
      '<span class="ls-sep" aria-hidden="true"></span>' +
      '<a href="' + esc(hrefFor('en')) + '" lang="en" hreflang="en" data-set="en"' + (isEN ? ' aria-current="true"' : '') + '>EN</a>' +
      '</span>' +
      '<a class="ls-m" href="' + esc(hrefFor(isEN ? 'ko' : 'en')) + '" lang="' + (isEN ? 'ko' : 'en') + '"' +
      ' data-set="' + (isEN ? 'ko' : 'en') + '" hreflang="' + (isEN ? 'ko' : 'en') + '"' +
      ' aria-label="' + (isEN ? 'View in Korean' : 'View in English') + '">' +
      (isEN ? 'KO' : 'EN') + '</a>';

    /* 토글 클릭 = 수동 선택 → localStorage 에 남겨 다음 페이지·재방문에도 유지. */
    box.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target;
      while (a && a !== box && !(a.getAttribute && a.getAttribute('data-set'))) a = a.parentNode;
      if (a && a !== box) remember(a.getAttribute('data-set'));
    });

    var host = null;
    if (slotSel) {
      try { host = document.querySelector(slotSel); } catch (e) { host = null; }
    }

    function narrow() {
      try { return window.matchMedia('(max-width:640px)').matches; } catch (e) { return false; }
    }
    /* 헤더에 backdrop-filter 가 있으면 fixed 자식이 뷰포트가 아니라 그 헤더 기준으로
       놓인다 → body 로 옮긴다(transform 은 애니메이션 중인 헤더까지 끌어내지 않도록 보지 않는다). */
    function filtered(el) {
      try {
        var cs = window.getComputedStyle(el);
        var v = cs.backdropFilter || cs.webkitBackdropFilter || '';
        return !!v && v !== 'none';
      } catch (e) { return false; }
    }
    function place() {
      if (!host) {
        box.id = 'ls-fixed';
        box.setAttribute('data-placed', 'float');
        if (box.parentNode !== document.body) document.body.appendChild(box);
        return;
      }
      var float = narrow() || filtered(host);
      var target = float ? document.body : host;
      if (box.parentNode !== target) target.appendChild(box);
      box.setAttribute('data-placed', float ? 'float' : 'header');
    }
    place();
    if (window.matchMedia) {
      try {
        var mq = window.matchMedia('(max-width:640px)');
        if (mq.addEventListener) mq.addEventListener('change', place);
        else if (mq.addListener) mq.addListener(place);
      } catch (e) { /* noop */ }
    }
    window.addEventListener('resize', place, { passive: true });
  }

  function start() {
    if (isEN) applyAll();
    buildSwitch();
    if (!isEN) return;
    // dynamic content (React views, hub-nav, tab panels) — re-apply as it appears
    var pending = false;
    var obs = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; applyAll(); }, 60);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function boot() {
    var delay = Number(ds.delay || 0);
    if (ds.when === 'load') setTimeout(start, delay || 150);
    else start();
  }
  if (document.readyState === 'complete') boot();
  else if (ds.when === 'load') window.addEventListener('load', boot);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
