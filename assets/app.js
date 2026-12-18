/* 비쏙맵 BissokMap · ビッソクマップ — 앱 로직 (1단계) */
(function () {
  "use strict";

  var PLACES = window.RKM_PLACES || [];
  var DATA_DATE = "2026-12-18";

  /* ─────────── 문구 ─────────── */
  var T = {
    ko: {
      appTitle: "비쏙맵",
      appSub: "인천·서울·경기 실내 나들이",
      nearBtn: "가까운 순",
      nearTitle: "현재 위치 기준으로 가까운 순",
      nearLoading: "위치 확인 중…",
      nearDenied: "위치를 쓸 수 없어요. 기준점을 골라 주세요.",
      nearSongdo: "송도(센트럴파크)",
      nearSeoul: "서울(시청)",
      nearRetry: "현재 위치로 다시",
      nearOriginPrefix: "기준",
      nearOff: "거리순 끄기",
      popBtn: "인기순",
      popTitle: "인기·화제성 순으로 보기",
      popOff: "인기순 끄기",
      popRank: function (n) { return "인기 " + n + "위"; },
      topBtn: "TOP 순위",
      topTitle: "비쏙맵 인기·관심 순위 보기",
      topHeadEyebrow: "🏆 비쏙맵 인기·관심 순위",
      topHeadTitle: "많이 찾는 곳 TOP",
      topHeadNote: "인기·화제성 점수를 기준으로 매긴 순위예요. 실시간 검색량이 아니라 비쏙맵이 정리한 인기·관심 지표입니다.",
      topBadge: function (n) { return "인기·관심 " + n + "위"; },
      topScore: function (n) { return "관심 지수 " + n; },
      topRankUnit: "위",
      distAway: "약 ",
      seasonLabel: "행사 기간",
      seasonOngoing: "진행 중",
      seasonUpcoming: "개최 예정",
      seasonEnded: "종료",
      tipsLabel: "현장 꿀팁",
      foodLabel: "근처 아이랑 식사·카페",
      foodWalk: "이동",
      themeSeasonShort: "시즌",
      emptySeason: "지금은 진행 중인 시즌 행사가 없어요",
      emptySeasonBody: "종료된 행사는 목록에서 빼 두었습니다. 다른 테마를 골라 보세요.",
      searchPh: "장소·동네·키워드 검색",
      searchClear: "검색 지우기",
      filter: "필터",
      reset: "초기화",
      ageLabel: "연령", costLabel: "비용", tagLabel: "상황", themeLabel: "테마",
      agesRow: "추천 연령",
      today: "오늘 문 여는 곳만",
      count: function (n) { return n + "곳"; },
      emptyTitle: "조건에 맞는 곳이 없어요",
      emptyBody: "필터를 하나씩 풀거나 검색어를 지워보세요.",
      list: "목록",
      map: "지도",
      regions: [
        ["all", "전체"], ["seoul", "서울"],
        ["gyeonggi-south", "경기 남부"], ["gyeonggi-east", "경기 동부"],
        ["gyeonggi-west", "경기 서부·남서"], ["gyeonggi-north", "경기 북부"],
        ["songdo", "송도·연수"], ["oldtown", "원도심"],
        ["north", "계양·부평·검단"], ["yeongjong", "영종"], ["bucheon", "부천"], ["gimpo", "김포"]
      ],
      seoulRegions: [
        ["seoul", "서울 전체"], ["seoul-gangnam", "강남·서초·송파·강동"],
        ["seoul-downtown", "종로·중구·성동·광진"], ["seoul-seobuk", "마포·용산·서대문·은평"],
        ["seoul-seonam", "영등포·양천·강서·구로·관악"], ["seoul-dongbuk", "노원·성북·도봉·강북·중랑·동대문"]
      ],
      ages: [["all", "전체"], ["infant", "0~2세 영아"], ["toddler", "3~5세 유아"], ["kids", "6세+·초등"]],
      themes: [["all", "전체"], ["activity", "액티비티·놀이"], ["animal", "동물·바다·식물"],
               ["experience", "체험·만들기"], ["museum", "박물관·전시"], ["library", "도서관·북카페"],
               ["season", "시즌·팝업·행사"], ["cafe", "☕ 대형카페·휴식"]],
      costs: [["all", "전체"], ["free", "무료"], ["low", "1만원 이하"], ["high", "유료 (1만원 초과)"]],
      tags: [["rain", "비·눈 실내"], ["cold", "한파 완전실내"], ["dust", "미세먼지 청정"], ["stroller", "유모차·수유 편함"], ["reserve", "사전예약 필수"], ["baby", "수유실·기저귀"], ["hidden", "숨은 명소"]],
      quickAgeLabel: "연령 빠른 필터",
      quickTagLabel: "상황 빠른 필터",
      quickSeasonLabel: "행사 빠른 필터",
      quickSeason: [["season", "🎉 팝업·행사"]],
      quickAges: [["all", "전체"], ["infant", "영아 0~2"], ["toddler", "유아 3~5"], ["kids", "초등 6+"]],
      quickTags: [["rain", "🌧 비·눈"], ["cold", "❄ 한파 완전실내"], ["dust", "🌫 미세먼지 청정"], ["stroller", "🍼 유모차·수유 편함"]],
      hours: "운영시간", closed: "휴관일", fee: "입장료", reserve: "예약", parking: "주차",
      baby: "영아·유모차", tip: "한 줄 팁", caution: "주의",
      closedToday: "오늘 휴관",
      naver: "네이버지도", kakao: "카카오맵", google: "구글맵",
      subNaver: "한국", subKakao: "한국", subGoogle: "일본어",
      official: "공식 안내", reserveLink: "예약 페이지", copy: "주소 복사", copied: "복사했어요",
      legendFree: "무료", legendLow: "1만원 이하", legendHigh: "유료",
      updatedNote: "정보 확인 " + DATA_DATE + " · 방문 전 공식 안내를 다시 확인하세요.",
      coordNote: "지도 좌표는 도로명주소 기준 근사 위치입니다. 길찾기는 지도 앱 링크를 이용하세요.",
      close: "닫기",
      fav: "찜한 곳",
      favOn: "찜하기",
      favOff: "찜 해제",
      favAdd: "찜하기",
      favSaved: "찜했어요",
      favAdded: "찜한 곳에 담았어요",
      favEmptyTitle: "찜한 곳이 없어요",
      favEmptyBody: "목록 카드나 상세 화면의 ♡를 눌러 담아 두면 여기에 모여요.",
      copyLink: "링크 복사",
      share: "공유",
      linkCopied: "링크를 복사했어요",
      shareText: "비 오는 날 아이와 갈 만한 실내 명소"
    },
    ja: {
      appTitle: "ビッソクマップ",
      appSub: "雨の日・室内キッズマップ 仁川・ソウル・京畿",
      nearBtn: "近い順",
      nearTitle: "現在地から近い順に並べる",
      nearLoading: "位置情報を確認中…",
      nearDenied: "位置情報を使えません。基準地点を選んでください。",
      nearSongdo: "松島（セントラルパーク）",
      nearSeoul: "ソウル（市庁）",
      nearRetry: "現在地で再試行",
      nearOriginPrefix: "基準",
      nearOff: "近い順をオフ",
      popBtn: "人気順",
      popTitle: "人気・話題性の高い順に並べる",
      popOff: "人気順をオフ",
      popRank: function (n) { return "人気" + n + "位"; },
      topBtn: "TOPランキング",
      topTitle: "ビッソクマップ人気・関心ランキングを見る",
      topHeadEyebrow: "🏆 ビッソクマップ 人気・関心ランキング",
      topHeadTitle: "よく探されるスポット TOP",
      topHeadNote: "人気・話題性スコアをもとにした順位です。リアルタイム検索数ではなく、ビッソクマップがまとめた人気・関心の指標です。",
      topBadge: function (n) { return "人気・関心 " + n + "位"; },
      topScore: function (n) { return "関心スコア " + n; },
      topRankUnit: "位",
      distAway: "約",
      seasonLabel: "開催期間",
      seasonOngoing: "開催中",
      seasonUpcoming: "開催予定",
      seasonEnded: "終了",
      tipsLabel: "現地のコツ",
      foodLabel: "近くの子ども向け食事・カフェ",
      foodWalk: "移動",
      themeSeasonShort: "シーズン",
      emptySeason: "今は開催中のシーズンイベントがありません",
      emptySeasonBody: "終了したイベントは一覧から外しています。別のテーマを選んでください。",
      searchPh: "場所・エリア・キーワード",
      searchClear: "検索を消す",
      filter: "絞り込み",
      reset: "リセット",
      ageLabel: "年齢",
      costLabel: "料金",
      tagLabel: "状況",
      themeLabel: "テーマ",
      agesRow: "おすすめ年齢",
      today: "今日営業中のみ",
      count: function (n) { return n + "か所"; },
      emptyTitle: "条件に合う場所がありません",
      emptyBody: "絞り込みを一つずつ解除するか、検索語を消してみてください。",
      list: "リスト",
      map: "地図",
      regions: [
        ["all", "すべて"], ["seoul", "ソウル"],
        ["gyeonggi-south", "京畿南部"], ["gyeonggi-east", "京畿東部"],
        ["gyeonggi-west", "京畿西部・南西"], ["gyeonggi-north", "京畿北部"],
        ["songdo", "松島・延寿"], ["oldtown", "旧市街（開港場）"],
        ["north", "桂陽・富平・検丹"], ["yeongjong", "永宗"], ["bucheon", "富川"], ["gimpo", "金浦"]
      ],
      seoulRegions: [
        ["seoul", "ソウル全体"], ["seoul-gangnam", "江南・瑞草・松坡・江東"],
        ["seoul-downtown", "鍾路・中区・城東・広津"], ["seoul-seobuk", "麻浦・龍山・西大門・恩平"],
        ["seoul-seonam", "永登浦・陽川・江西・九老・冠岳"], ["seoul-dongbuk", "蘆原・城北・道峰・江北・中浪・東大門"]
      ],
      ages: [["all", "すべて"], ["infant", "0〜2歳"], ["toddler", "3〜5歳"], ["kids", "6歳以上（小学生）"]],
      themes: [["all", "すべて"], ["activity", "アクティビティ・遊び"], ["animal", "動物・海・植物"],
               ["experience", "体験・工作"], ["museum", "博物館・展示"], ["library", "図書館・ブックカフェ"],
               ["season", "シーズン・ポップアップ・イベント"], ["cafe", "☕ 大型カフェ・休憩"]],
      costs: [["all", "すべて"], ["free", "無料"], ["low", "1万ウォン以下"], ["high", "有料（1万ウォン超）"]],
      tags: [["rain", "雨・雪でも屋内"], ["cold", "寒波OK 完全屋内"], ["dust", "微細粉塵クリーン"], ["stroller", "ベビーカー・授乳快適"], ["reserve", "事前予約必須"], ["baby", "授乳室・おむつ"], ["hidden", "穴場"]],
      quickAgeLabel: "年齢クイック絞り込み",
      quickTagLabel: "状況クイック絞り込み",
      quickSeasonLabel: "イベントクイック絞り込み",
      quickSeason: [["season", "🎉 ポップアップ"]],
      quickAges: [["all", "すべて"], ["infant", "0〜2歳"], ["toddler", "3〜5歳"], ["kids", "小学生"]],
      quickTags: [["rain", "🌧 雨・雪でも"], ["cold", "❄ 寒波OK 完全屋内"], ["dust", "🌫 微細粉塵クリーン"], ["stroller", "🍼 ベビーカー・授乳快適"]],
      hours: "営業時間", closed: "休館日", fee: "料金", reserve: "予約", parking: "駐車場",
      baby: "乳幼児・ベビーカー", tip: "ひとこと", caution: "注意",
      closedToday: "本日休館",
      naver: "Naverマップ", kakao: "Kakaoマップ", google: "Googleマップ",
      subNaver: "韓国", subKakao: "韓国", subGoogle: "日本語",
      official: "公式案内", reserveLink: "予約ページ", copy: "住所をコピー", copied: "コピーしました",
      legendFree: "無料", legendLow: "1万ウォン以下", legendHigh: "有料",
      updatedNote: "情報確認 " + DATA_DATE + "・訪問前に公式案内をご確認ください。",
      coordNote: "地図の座標は住所によるおおよその位置です。経路は地図アプリのリンクをご利用ください。",
      close: "閉じる",
      fav: "お気に入り",
      favOn: "お気に入りに追加",
      favOff: "お気に入りから削除",
      favAdd: "お気に入り",
      favSaved: "登録済み",
      favAdded: "お気に入りに追加しました",
      favEmptyTitle: "お気に入りはまだありません",
      favEmptyBody: "リストや詳細の♡を押すと、ここにまとまります。",
      copyLink: "リンクをコピー",
      share: "シェア",
      linkCopied: "リンクをコピーしました",
      shareText: "雨の日に行ける室内スポット"
    }
  };

  var REGION_JA = {};
  T.ja.regions.forEach(function (r) { REGION_JA[r[0]] = r[1]; });

  /* ─────────── 상태 ─────────── */
  var state = {
    lang: "ko",
    region: "all",
    theme: "all",
    age: "all",
    cost: "all",
    tags: [],
    q: "",
    todayOnly: false,
    favOnly: false,
    favs: [],            /* 찜한 장소 id (최근에 담은 것이 앞) */
    selected: null,
    view: "list",
    sortNear: false,       /* 가까운 순 정렬 */
    sortPop: false,        /* 인기순 정렬 */
    origin: null           /* {lat, lng, key} 거리 기준점 */
  };

  var FAV_KEY = "rkm.favs";
  var ORIGIN_KEY = "rkm.origin";

  /* 위치를 못 쓸 때 고를 수 있는 기본 기준점 */
  var ORIGINS = {
    songdo: { lat: 37.3947, lng: 126.6386 },
    seoul: { lat: 37.5665, lng: 126.9780 },
    here: null
  };

  try {
    var savedLang = localStorage.getItem("rkm.lang");
    if (savedLang === "ko" || savedLang === "ja") state.lang = savedLang;
  } catch (e) { /* 저장소를 못 쓰는 환경(일부 file://)은 기본 한국어 */ }

  function validId(id) {
    for (var i = 0; i < PLACES.length; i++) if (PLACES[i].id === id) return id;
    return null;
  }

  try {
    var savedOrigin = JSON.parse(localStorage.getItem(ORIGIN_KEY) || "null");
    if (savedOrigin && typeof savedOrigin.lat === "number" && typeof savedOrigin.lng === "number") {
      state.origin = savedOrigin;
      state.sortNear = true;
    }
  } catch (e) { /* 기준점을 읽지 못하면 거리순 꺼진 채로 시작 */ }

  try {
    var savedFavs = JSON.parse(localStorage.getItem(FAV_KEY) || "[]");
    if (Object.prototype.toString.call(savedFavs) === "[object Array]") {
      savedFavs.forEach(function (id) {
        if (typeof id === "string" && validId(id) && state.favs.indexOf(id) === -1) state.favs.push(id);
      });
    }
  } catch (e) { /* 찜 목록을 읽지 못하면 빈 목록으로 시작 */ }

  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(state.favs)); } catch (e) { /* 무시 */ }
  }

  function isFav(id) { return state.favs.indexOf(id) !== -1; }

  var t = function () { return T[state.lang]; };
  var today = new Date().getDay(); // 0=일 … 6=토

  function isClosedToday(p) {
    return (p.closedDays || []).indexOf(today) !== -1;
  }

  /* ─────────── 거리 · 시즌 ─────────── */
  function todayISO() {
    var d = new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }

  function seasonState(p) {
    if (!p.season || !p.season.start) return null;
    var now = todayISO();
    if (now < p.season.start) return "upcoming";
    if (now > p.season.end) return "ended";
    return "ongoing";
  }

  function md(iso) {
    var parts = iso.split("-");
    return parts[1].replace(/^0/, "") + "/" + parts[2].replace(/^0/, "");
  }

  function seasonShort(p) {
    if (!p.season) return "";
    return md(p.season.end);
  }

  function distanceKm(p) {
    if (!state.origin) return null;
    var R = 6371;
    var dLat = (p.lat - state.origin.lat) * Math.PI / 180;
    var dLng = (p.lng - state.origin.lng) * Math.PI / 180;
    var la1 = state.origin.lat * Math.PI / 180, la2 = p.lat * Math.PI / 180;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
  }

  function distText(km) {
    if (km == null) return "";
    if (km < 1) return t().distAway + (Math.max(10, Math.round(km * 1000 / 10) * 10)) + "m";
    return t().distAway + (km < 10 ? km.toFixed(1) : String(Math.round(km))) + "km";
  }

  function originLabel() {
    if (!state.origin) return "";
    if (state.origin.key === "songdo") return t().nearSongdo;
    if (state.origin.key === "seoul") return t().nearSeoul;
    return state.lang === "ja" ? "現在地" : "현재 위치";
  }

  function setOrigin(key, lat, lng) {
    state.origin = key ? { key: key, lat: lat, lng: lng } : null;
    try {
      localStorage.setItem(ORIGIN_KEY, JSON.stringify(state.origin));
    } catch (e) { /* 무시 */ }
    renderNearUI();
    render(true);
  }

  var nearPanelOpen = false;

  function renderNearUI() {
    var btn = $("nearBtn");
    if (btn) {
      var on = !!(state.sortNear && state.origin);
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("title", on ? t().nearOff : t().nearTitle);
      $("nearBtnLabel").textContent = t().nearBtn + (on ? " · " + originLabel() : "");
    }
    var panel = $("nearPanel");
    if (panel) {
      panel.hidden = !nearPanelOpen;
      var nb = panel.querySelectorAll("[data-origin]");
      var labels = { songdo: t().nearSongdo, seoul: t().nearSeoul, here: t().nearRetry };
      Array.prototype.forEach.call(nb, function (b) {
        var k = b.getAttribute("data-origin");
        if (labels[k]) b.textContent = labels[k];
      });
    }
  }

  function nearFail() {
    nearPanelOpen = true;
    var note = $("nearNote");
    if (note) note.textContent = t().nearDenied;
    renderNearUI();
  }

  function useLocation() {
    if (state.view === "top") setView("list");
    state.sortPop = false;
    renderSortUI();
    nearPanelOpen = true;
    var note = $("nearNote");
    if (note) note.textContent = t().nearLoading;
    renderNearUI();
    /* 토스 미니앱(WebView)에서는 SDK 위치 API를 먼저 쓴다 (bridged by toss-bridge.js) */
    if (window.__BISSOK_TOSS && typeof window.__BISSOK_TOSS.getLocation === "function") {
      window.__BISSOK_TOSS.getLocation().then(function (loc) {
        if (!loc) { nearFail(); return; }
        nearPanelOpen = false;
        state.sortNear = true;
        state.sortPop = false;
        setOrigin("here", loc.lat, loc.lng);
      }, function () { nearFail(); });
      return;
    }
    if (!navigator.geolocation) { nearFail(); return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      nearPanelOpen = false;
      state.sortNear = true;
      state.sortPop = false;
      setOrigin("here", pos.coords.latitude, pos.coords.longitude);
    }, function () { nearFail(); }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 600000 });
  }

  function toggleNear() {
    if (state.view === "top") setView("list");
    if (state.sortNear && state.origin) {
      state.sortNear = false;
      nearPanelOpen = false;
      renderNearUI();
      renderSortUI();
      render(true);
      return;
    }
    if (state.origin) {
      state.sortNear = true;
      state.sortPop = false;
      renderNearUI();
      renderSortUI();
      render(true);
      return;
    }
    state.sortPop = false;      /* 거리순을 고르면 인기순은 바로 끈다 */
    renderSortUI();
    useLocation();
  }

  /* ─────────── 인기순 정렬 ─────────── */
  var POP_SORTED = null;

  function popCompare(a, b) {
    var pa = a.popularity || 0, pb = b.popularity || 0;
    if (pa !== pb) return pb - pa;
    var c = String(a.name.ko).localeCompare(String(b.name.ko), "ko");
    if (c !== 0) return c;
    return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0);
  }

  function popRank(id) {
    if (!POP_SORTED) POP_SORTED = PLACES.slice().sort(popCompare);
    for (var i = 0; i < POP_SORTED.length; i++) if (POP_SORTED[i].id === id) return i + 1;
    return 0;
  }

  function renderSortUI() {
    var btn = $("popBtn");
    if (!btn) return;
    btn.classList.toggle("is-active", state.sortPop);
    btn.setAttribute("aria-pressed", state.sortPop ? "true" : "false");
    btn.setAttribute("title", state.sortPop ? t().popOff : t().popTitle);
    var lab = $("popBtnLabel");
    if (lab) lab.textContent = t().popBtn;
  }

  function togglePop() {
    if (state.view === "top") setView("list");
    if (state.sortPop) {
      state.sortPop = false;
      renderSortUI();
      render(true);
      return;
    }
    state.sortPop = true;
    state.sortNear = false;      /* 인기순과 거리순은 함께 쓰지 않는다 */
    nearPanelOpen = false;
    renderNearUI();
    renderSortUI();
    render(true);
  }

  /* ─────────── 유틸 ─────────── */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function pick(obj) {
    return obj ? (obj[state.lang] || obj.ko || "") : "";
  }

  function regionLabel(id) {
    var lists = [t().seoulRegions, t().regions];
    for (var k = 0; k < lists.length; k++) {
      for (var i = 0; i < lists[k].length; i++) {
        if (lists[k][i][0] === id) return lists[k][i][1];
      }
    }
    return id;
  }

  function costLabel(id) {
    var map = { free: "free", low: "low", high: "high" };
    var arr = t().costs;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i][0] === map[id]) return arr[i][1];
    }
    return id;
  }

  function tagLabel(id) {
    var arr = t().tags;
    for (var i = 0; i < arr.length; i++) if (arr[i][0] === id) return arr[i][1];
    return id;
  }

  function themeLabel(id) {
    var arr = t().themes;
    for (var i = 0; i < arr.length; i++) if (arr[i][0] === id) return arr[i][1];
    return id;
  }

  function themeText(p) {
    return (p.themes || []).map(themeLabel).join(" · ");
  }

  var $ = function (id) { return document.getElementById(id); };

  /* ──────── 찜하기 · 링크 공유 ──────── */
  var pendingFocusId = null;   /* ?place= 딥링크로 열린 장소: 지도가 준비되면 그 위치로 이동 */
  var favDirty = false;        /* 모달에서 찜을 바꿈: 닫을 때 목록을 다시 그린다 */
  var toastTimer = null;

  function showToast(msg) {
    var el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-on"); }, 2200);
  }

  function toggleFav(id, source) {
    if (!validId(id)) return;
    var i = state.favs.indexOf(id);
    var added = i === -1;
    if (added) state.favs.unshift(id); else state.favs.splice(i, 1);
    saveFavs();

    if (state.favOnly) {
      if (source === "modal") { favDirty = true; syncFavUI(); }
      else render(false);            /* 목록에서 바로 빠진다 */
    } else {
      syncFavUI();
    }
    if (added) showToast(t().favAdded);
  }

  function syncFavUI() {
    var n = state.favs.length;
    var chip = $("favChip");
    if (chip) {
      chip.classList.toggle("is-active", state.favOnly);
      chip.classList.toggle("is-empty", n === 0 && !state.favOnly);
      chip.setAttribute("aria-pressed", state.favOnly ? "true" : "false");
      chip.setAttribute("aria-label", t().fav + " " + n);
      chip.setAttribute("title", t().fav);
      $("favChipLabel").textContent = t().fav;
      $("favCount").textContent = n;
    }
    Array.prototype.forEach.call(document.querySelectorAll(".card__fav"), function (b) {
      var on = isFav(b.getAttribute("data-fav"));
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-label", on ? t().favOff : t().favOn);
      b.setAttribute("title", on ? t().favOff : t().favOn);
      b.textContent = on ? "♥" : "♡";
    });
    var ft = document.getElementById("favToggle");
    if (ft) {
      var on2 = isFav(ft.getAttribute("data-id"));
      ft.classList.toggle("is-on", on2);
      ft.setAttribute("aria-pressed", on2 ? "true" : "false");
      ft.setAttribute("aria-label", on2 ? t().favOff : t().favOn);
      var ico = ft.querySelector(".share__ico"), lab = ft.querySelector(".share__lab");
      if (ico) ico.textContent = on2 ? "♥" : "♡";
      if (lab) lab.textContent = on2 ? t().favSaved : t().favAdd;
    }
  }

  function canShare() {
    return typeof navigator !== "undefined" && typeof navigator.share === "function";
  }

  /* 공유 주소: https://bissokmap.github.io/?place={id} (언어도 함께 넘긴다) */
  function shareUrlFor(p) {
    var base = (location.protocol === "file:" || !location.origin || location.origin === "null")
      ? "https://bissokmap.github.io/"
      : location.origin + location.pathname;
    return base + "?place=" + encodeURIComponent(p.id) + (state.lang === "ja" ? "&lang=ja" : "");
  }

  function readDeepLink() {
    var id = null, lang = null;
    try {
      var q = new URLSearchParams(location.search);
      lang = q.get("lang");
      id = q.get("place");
    } catch (e) { return null; }
    if (lang === "ja" || lang === "ko") state.lang = lang;   /* 공유 링크의 언어를 우선 */
    return id && validId(id) ? id : null;
  }

  /* 클립보드 복사(보안 컨텍스트가 아니면 textarea 폴백) — 토스 미니앱은 SDK Clipboard 사용 */
  function copyText(text) {
    if (window.__BISSOK_TOSS && typeof window.__BISSOK_TOSS.copyText === "function") {
      return window.__BISSOK_TOSS.copyText(text);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.cssText = "position:fixed;top:-1000px;left:-1000px;opacity:0";
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) resolve(); else reject(new Error("copy-failed"));
      } catch (err) { reject(err); }
    });
  }

  /* ─────────── 필터링 ─────────── */
  function matches(p) {
    if (state.favOnly && !isFav(p.id)) return false;
    if (state.region !== "all") {
      if (state.region === "seoul") {
        if (p.region.indexOf("seoul") !== 0) return false;
      } else if (p.region !== state.region) {
        return false;
      }
    }
    if (state.age !== "all" && (p.ages || []).indexOf(state.age) === -1) return false;
    if (state.theme !== "all" && (p.themes || []).indexOf(state.theme) === -1) return false;
    /* 시즌 칩에서는 끝난 행사를 빼고 보여 준다 */
    if (state.theme === "season" && seasonState(p) === "ended") return false;
    if (state.cost !== "all" && p.cost !== state.cost) return false;
    for (var i = 0; i < state.tags.length; i++) {
      if ((p.tags || []).indexOf(state.tags[i]) === -1) return false;
    }
    if (state.todayOnly && isClosedToday(p)) return false;
    if (state.q) {
      var q = state.q.toLowerCase();
      var hay = [
        p.name.ko, p.name.ja, p.addr.ko, p.addr.ja,
        (p.tags || []).map(tagLabel).join(" "),
        themeText(p),
        p.desc ? p.desc.ko + " " + p.desc.ja : "",
        regionLabel(p.region)
      ].join(" ").toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  }

  function visiblePlaces() {
    var list = PLACES.filter(matches);
    if (state.view === "top") {
      list = list.slice().sort(popCompare);
    } else if (state.sortPop) {
      list = list.slice().sort(popCompare);
    } else if (state.sortNear && state.origin) {
      list = list.slice().sort(function (a, b) {
        var da = distanceKm(a), db = distanceKm(b);
        if (da == null || db == null) return 0;
        return da - db;
      });
    }
    return list;
  }

  function activeFilterCount() {
    var n = state.tags.length;
    if (state.age !== "all") n++;
    if (state.cost !== "all") n++;
    if (state.todayOnly) n++;
    return n;
  }

  /* ─────────── 칩 렌더 ─────────── */
  function chipRow(container, items, current, onPick, disabledIds) {
    container.innerHTML = "";
    items.forEach(function (item) {
      var id = item[0], label = item[1];
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (current === id ? " is-active" : "");
      b.textContent = label;
      b.setAttribute("data-value", id);
      if (disabledIds && disabledIds.indexOf(id) !== -1) {
        b.disabled = true;
        b.title = state.lang === "ja" ? "フェーズ2で追加予定" : "2단계에서 추가됩니다";
      } else {
        b.addEventListener("click", function () { onPick(id); });
      }
      container.appendChild(b);
    });
  }

  function renderChips() {
    // 테마(유형) 칩 — 검색 바로 아래, 한 줄 가로 스크롤
    chipRow($("themeChips"), t().themes, state.theme, function (id) {
      state.theme = id; renderChips(); render(true);
    });
    Array.prototype.forEach.call($("themeChips").children, function (b) {
      b.classList.add("chip--theme");
    });

    chipRow($("regionChips"), t().regions, state.region, function (id) {
      state.region = id; renderChips(); render();
    });

    // 서울을 고르면 권역(5개) 칩이 한 줄 더 열린다
    var sub = $("regionSubChips");
    var showSub = state.region.indexOf("seoul") === 0;
    sub.hidden = !showSub;
    if (showSub) {
      chipRow(sub, t().seoulRegions, state.region, function (id) {
        state.region = id; renderChips(); render();
      });
    } else {
      sub.innerHTML = "";
    }

    chipRow($("ageChips"), t().ages, state.age, function (id) {
      state.age = id; renderChips(); render();
    });

    chipRow($("costChips"), t().costs, state.cost, function (id) {
      state.cost = id; renderChips(); render();
    });

    chipRow($("tagChips"), t().tags,
      state.tags.length === 0 ? null : "__multi__",
      function (id) {
        var i = state.tags.indexOf(id);
        if (i === -1) state.tags.push(id); else state.tags.splice(i, 1);
        renderChips(); render();
      });

    // 다중 선택 태그의 활성 표시
    Array.prototype.forEach.call($("tagChips").children, function (b) {
      if (state.tags.indexOf(b.getAttribute("data-value")) !== -1) b.classList.add("is-active");
    });

    renderQuickChips();

    var badge = $("filterBadge");
    var n = activeFilterCount();
    badge.hidden = n === 0;
    badge.textContent = n;
  }

  /* 한 번의 탭으로 거는 빠른 필터 — 팝업·행사 1개 + 연령 3개 + 상황 4개 */
  function renderQuickChips() {
    var qs = $("quickSeasonChips");
    var qa = $("quickAgeChips");
    var qt = $("quickTagChips");
    if (!qa || !qt) return;
    if (qs) {
      qs.setAttribute("aria-label", t().quickSeasonLabel);
      chipRow(qs, t().quickSeason, state.theme === "season" ? "season" : null, function (id) {
        state.theme = (state.theme === id) ? "all" : id;
        renderChips(); render(true);
      });
    }
    qa.setAttribute("aria-label", t().quickAgeLabel);
    qt.setAttribute("aria-label", t().quickTagLabel);

    chipRow(qa, t().quickAges, state.age, function (id) {
      state.age = (id !== "all" && id === state.age) ? "all" : id;
      renderChips(); render(true);
    });
    chipRow(qt, t().quickTags, null, function (id) {
      var i = state.tags.indexOf(id);
      if (i === -1) state.tags.push(id); else state.tags.splice(i, 1);
      renderChips(); render(true);
    });
    Array.prototype.forEach.call(qt.children, function (b) {
      if (state.tags.indexOf(b.getAttribute("data-value")) !== -1) b.classList.add("is-active");
    });
  }

  /* ─────────── 카드 ─────────── */
  function topHeaderHtml() {
    return '<div class="tophead">' +
      '<p class="tophead__eyebrow">' + esc(t().topHeadEyebrow) + '</p>' +
      '<h2 class="tophead__title">' + esc(t().topHeadTitle) + '</h2>' +
      '<p class="tophead__note">' + esc(t().topHeadNote) + '</p>' +
      '</div>';
  }

  function renderCards(list) {
    var box = $("results");
    box.innerHTML = "";
    var isTop = state.view === "top";

    if (!list.length) {     
      if (isTop) {
        var th0 = document.createElement("div");
        th0.innerHTML = topHeaderHtml();
        box.appendChild(th0.firstChild);
      }
      var e = document.createElement("div");
      e.className = "empty";
      if (state.favOnly && !state.favs.length) {
        e.innerHTML = "<strong>" + esc(t().favEmptyTitle) + "</strong>" + esc(t().favEmptyBody);
      } else if (state.theme === "season") {
        e.innerHTML = "<strong>" + esc(t().emptySeason) + "</strong>" + esc(t().emptySeasonBody);
      } else {
        e.innerHTML = "<strong>" + esc(t().emptyTitle) + "</strong>" + esc(t().emptyBody);
      }
      box.appendChild(e);
      return;
    }

    if (isTop) {
      box.innerHTML = topHeaderHtml();
    }

    var frag = document.createDocumentFragment();
    list.forEach(function (p, i) {
      var closed = isClosedToday(p);
      var fav = isFav(p.id);
      var rank = isTop ? popRank(p.id) : 0;
      var card = document.createElement("article");
      card.className = "card" + (isTop ? " card--rank" : "") + (closed ? " is-closed-today" : "") +
        (state.selected === p.id ? " is-active" : "");
      card.setAttribute("data-id", p.id);
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", pick(p.name));

      var tags = [];
      if (closed) tags.push('<span class="tag tag--closed">' + esc(t().closedToday) + "</span>");
      var ss = seasonState(p);
      var seasonBadge = "";
      if (ss) {
        var sRange = md(p.season.start) + "~" + md(p.season.end);
        var sState = ss === "ended" ? t().seasonEnded : (ss === "upcoming" ? t().seasonUpcoming : t().seasonOngoing);
        var stTitle = p.season.title ? pick(p.season.title) : "";
        seasonBadge = '<p class="card__season">' +
          '<span class="tag tag--season' + (ss === "ended" ? " is-ended" : "") + (ss === "upcoming" ? " is-upcoming" : "") + '"' +
            (stTitle ? ' title="' + esc(stTitle) + '"' : "") + '>📅 ' + esc(sRange) + "</span>" +
          '<span class="card__season-state card__season-state--' + ss + '">' + esc(sState) + "</span>" +
          "</p>";
      }
      tags.push('<span class="tag tag--' + p.cost + '">' + esc(costLabel(p.cost)) + "</span>");
      tags.push('<span class="tag tag--theme">' + esc(themeText(p)) + "</span>");
      var distHtml = "";
      if (isTop) {
        distHtml = '<span class="card__dist card__pop">🔥 ' + esc(t().topBadge(rank)) + " · " + esc(t().topScore(p.popularity || 0)) + "</span>";
      } else {
        var dist = state.sortPop ? null : distanceKm(p);
        if (dist != null) distHtml = '<span class="card__dist">📍 ' + esc(distText(dist)) + "</span>";
        if (state.sortPop) distHtml += '<span class="card__dist card__pop">🔥 ' + esc(t().popRank(i + 1)) + "</span>";
      }
      (p.tags || []).slice(0, 2).forEach(function (tg) {
        tags.push('<span class="tag">' + esc(tagLabel(tg)) + "</span>");
      });

      var numHtml = isTop
        ? '<span class="rankbadge rankbadge--' + (rank <= 3 ? rank : "n") + '" aria-label="' + esc(t().topBadge(rank)) + '">' +
            '<span class="rankbadge__n">' + rank + '</span><span class="rankbadge__u">' + esc(t().topRankUnit) + "</span></span>"
        : '<span class="card__num" data-cost="' + esc(p.cost) + '">' + (i + 1) + "</span>";

      card.innerHTML =
        numHtml +
        '<div class="card__main">' +
          seasonBadge +
          '<h3 class="card__title">' + esc(pick(p.name)) + "</h3>" +
          '<p class="card__meta">' + esc(regionLabel(p.region)) + distHtml + "</p>" +
          '<p class="card__hours">' + esc(pick(p.hours)) + "</p>" +
          '<div class="card__tags">' + tags.join("") + "</div>" +
        "</div>" +
        '<button class="card__fav' + (fav ? " is-on" : "") + '" type="button" data-fav="' + esc(p.id) + '"' +
          ' aria-pressed="' + (fav ? "true" : "false") + '"' +
          ' aria-label="' + esc(fav ? t().favOff : t().favOn) + '"' +
          ' title="' + esc(fav ? t().favOff : t().favOn) + '">' + (fav ? "♥" : "♡") + "</button>";

      card.addEventListener("click", function () { openModal(p.id, true); });
      card.addEventListener("keydown", function (ev) {
        if (ev.target !== card) return;
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openModal(p.id, true); }
      });

      var favBtn = card.querySelector(".card__fav");
      favBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        ev.preventDefault();
        toggleFav(p.id, "card");
      });
      favBtn.addEventListener("keydown", function (ev) { ev.stopPropagation(); });

      frag.appendChild(card);
    });
    box.appendChild(frag);
  }

  /* ─────────── 지도: 카카오맵 SDK 기본 + OSM Leaflet 자동 폴백 ─────────── */
  /* 카카오 JavaScript 키(appkey)는 index.html의 SDK 태그에서만 쓴다(5319f5b0184334165a52b3413de7b6d8) */
  var HOME = { lat: 37.545, lng: 126.86 };               // 인천·서울을 함께 담는 기본 중심
  var HOME_ZOOM = 10;                                    // Leaflet 기준 (카카오 레벨 9와 같은 정도)
  var COST_COLOR = { free: "#60754f", low: "#9a6f45", high: "#9d4a36" };
  var KAKAO_CLUSTER_MINLEVEL = 7;                        // 이 레벨 이상: 클러스터 / 미만: 개별 핀

  var mapKind = null;                                    // 'kakao' | 'leaflet'
  var mapReady = false;
  var lastList = [];
  var needsFit = false, fitted = false;

  /* 카카오맵 상태 */
  var kMap = null, kClusterer = null, kMarkers = {}, kPinNo = {}, kPinCache = {};

  /* Leaflet 폴백 상태 */
  var lMap = null, lLayer = null, lMarkers = {}, lShown = 0, tileSwitched = false;
  var L_CLUSTER_MAXZOOM = 18;      // 클러스터를 눌렀을 때 당길 수 있는 최대 배율 (기존 16 → 18)
  var L_SAME_POINT_PX = 8;         // 이보다 가까우면 사실상 같은 자리 → 확대 대신 고르기 팝업
  var L_NO_CLUSTER_ZOOM = 17;      // 이 배율 이상에서는 아예 묶지 않는다

  var OSM_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

  function mapEl() { return $("map"); }
  function mapHasSize() {
    var el = mapEl();
    return !!el && el.clientWidth > 2 && el.clientHeight > 2;
  }
  function byId(id) {
    for (var i = 0; i < PLACES.length; i++) if (PLACES[i].id === id) return PLACES[i];
    return null;
  }

  /* ─────────── 같은 자리(같은 건물·같은 좌표) 장소의 표시용 미세 오프셋 ───────────
     현대백화점·롯데월드몰·DDP·코엑스처럼 한 건물에 여러 곳이 있으면 좌표가 똑같아서
     핀이 완전히 겹쳤다. 그러면 클러스터(2)를 눌러도 확대할 여지가 없어 풀리지 않는다.
     places.json 원본 좌표는 그대로 두고(길찾기·지도 링크는 정확한 주소로) 화면에 찍는
     핀만 28m 남짓 원형으로 조금씩 흩어 놓는다. 계산은 한 번만 하고 결과를 재사용한다. */
  var COLOCATE_M = 15;              // 이 거리(미터) 안이면 같은 자리로 본다
  var OFFSET_DEG = 0.00025;         // 위도 기준 약 28m
  var displayLLMap = null;          // id → { lat, lng } (표시 전용)

  function metersBetween(a, b) {
    var R = 6371000;
    var la1 = a.lat * Math.PI / 180, la2 = b.lat * Math.PI / 180;
    var dLat = la2 - la1;
    var dLng = (b.lng - a.lng) * Math.PI / 180;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function displayCoords() {
    if (displayLLMap) return displayLLMap;
    var n = PLACES.length, parent = [], i, j;
    for (i = 0; i < n; i++) parent[i] = i;
    function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
    function union(a, b) { a = find(a); b = find(b); if (a !== b) parent[b] = a; }
    for (i = 0; i < n; i++) {
      for (j = i + 1; j < n; j++) {
        if (Math.abs(PLACES[i].lat - PLACES[j].lat) > 0.002 ||
            Math.abs(PLACES[i].lng - PLACES[j].lng) > 0.003) continue;   // 빠른 거르기
        if (metersBetween(PLACES[i], PLACES[j]) <= COLOCATE_M) union(i, j);
      }
    }
    var groups = {};
    for (i = 0; i < n; i++) {
      var r = find(i);
      if (!groups[r]) groups[r] = [];
      groups[r].push(i);
    }
    displayLLMap = {};
    Object.keys(groups).forEach(function (k) {
      var idx = groups[k];
      idx.forEach(function (ix, m) {
        var p = PLACES[ix];
        if (idx.length < 2) { displayLLMap[p.id] = { lat: p.lat, lng: p.lng }; return; }
        /* 결정적(deterministic) 방사형 배치 — 같은 데이터면 언제나 같은 자리 */
        var ang = (2 * Math.PI * m) / idx.length - Math.PI / 2;
        var cosLat = Math.cos(p.lat * Math.PI / 180) || 1;
        displayLLMap[p.id] = {
          lat: p.lat + OFFSET_DEG * Math.sin(ang),
          lng: p.lng + (OFFSET_DEG * Math.cos(ang)) / cosLat
        };
      });
    });
    return displayLLMap;
  }

  /* 화면에 그릴 좌표 (원본 p.lat / p.lng 는 건드리지 않는다) */
  function dLL(p) {
    var m = displayCoords();
    return m[p.id] || { lat: p.lat, lng: p.lng };
  }

  /* ============ 1) 카카오맵 ============ */

  /* 비용 색 + 목록 번호가 보이는 핀 (선택·오늘 휴관 상태까지 그림에 담는다) */
  function kPinUri(p, no, active, closed) {
    var key = p.cost + "|" + no + "|" + (active ? 1 : 0) + "|" + (closed ? 1 : 0);
    if (kPinCache[key]) return kPinCache[key];
    var color = COST_COLOR[p.cost] || "#8a6247";
    var r = active ? 12 : 10;
    var fs = active ? 12 : 11;
    var fill = active ? color : "#ffffff";
    var txt = active ? "#ffffff" : color;
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34">' +
        (active ? '<circle cx="17" cy="17" r="15.2" fill="' + color + '" opacity="0.18"/>' : "") +
        '<circle cx="17" cy="18.2" r="' + r + '" fill="rgba(58,40,28,0.16)"/>' +
        '<circle cx="17" cy="17" r="' + r + '" fill="' + fill + '" stroke="' + color + '" stroke-width="2"' +
          (closed ? ' stroke-dasharray="3.2 2.6" opacity="0.72"' : "") + '/>' +
        '<text x="17" y="' + (17 + fs * 0.36).toFixed(1) + '" text-anchor="middle" ' +
          'font-family="Apple SD Gothic Neo, Noto Sans KR, sans-serif" ' +
          'font-size="' + fs + '" font-weight="800" fill="' + txt + '">' + no + "</text>" +
      "</svg>";
    kPinCache[key] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    return kPinCache[key];
  }

  function kPinImage(p, no, active, closed) {
    return new kakao.maps.MarkerImage(kPinUri(p, no, active, closed),
      new kakao.maps.Size(34, 34), { offset: new kakao.maps.Point(17, 17) });
  }

  /* 웜 그레이지 · 코코아 브라운 클러스터 버블 (핀과 헷갈리지 않게 더 진한 코코아 + 크림 테두리) */
  function kClusterStyle(size, fs) {
    return {
      width: size + "px", height: size + "px",
      background: "#5c3f2e", color: "#fff",
      textAlign: "center", lineHeight: (size - 4) + "px",
      borderRadius: "50%",
      border: "2px solid #fff",
      fontSize: fs + "px", fontWeight: "800",
      boxShadow: "0 0 0 2px rgba(250,246,240,.85), 0 0 0 3px rgba(138,98,71,.34), 0 4px 12px rgba(58,40,28,.38)"
    };
  }

  function kSyncSelection() {
    Object.keys(kMarkers).forEach(function (id) {
      var p = byId(id), m = kMarkers[id];
      if (!p || !m) return;
      m.setImage(kPinImage(p, kPinNo[id], state.selected === id, isClosedToday(p)));
      if (m.setZIndex) m.setZIndex(state.selected === id ? 10 : 1);
    });
  }

  function kFit(list) {
    if (!kMap || !list.length) return;
    if (!mapHasSize()) { needsFit = true; return; }
    if (list.length === 1) {
      kMap.setLevel(5, { animate: false });
      kMap.panTo(new kakao.maps.LatLng(list[0].lat, list[0].lng));
    } else {
      var b = new kakao.maps.LatLngBounds();
      list.forEach(function (p) { b.extend(new kakao.maps.LatLng(p.lat, p.lng)); });
      kMap.setBounds(b, 46, 46, 46, 46);
      if (kMap.getLevel() < 5) kMap.setLevel(5, { animate: false });   /* 너무 당겨지지 않게 */
    }
    needsFit = false;
    fitted = true;
  }

  function kRender(list, fit) {
    if (!kMap) return;
    if (kClusterer) { try { kClusterer.clear(); } catch (e) { /* 무시 */ } kClusterer = null; }
    Object.keys(kMarkers).forEach(function (id) {
      try { kMarkers[id].setMap(null); } catch (e) { /* 무시 */ }
    });
    kMarkers = {}; kPinNo = {};

    var arr = [];
    list.forEach(function (p, i) {
      var dp = dLL(p);
      var m = new kakao.maps.Marker({
        position: new kakao.maps.LatLng(dp.lat, dp.lng),
        image: kPinImage(p, i + 1, state.selected === p.id, isClosedToday(p)),
        title: pick(p.name),
        clickable: true,
        zIndex: state.selected === p.id ? 10 : 1
      });
      kakao.maps.event.addListener(m, "click", function () { openModal(p.id, false); });
      kMarkers[p.id] = m;
      kPinNo[p.id] = i + 1;
      arr.push(m);
    });

    if (arr.length) {
      kClusterer = new kakao.maps.MarkerClusterer({
        map: kMap,
        markers: arr,
        gridSize: 58,
        averageCenter: true,
        minLevel: KAKAO_CLUSTER_MINLEVEL,
        minClusterSize: 2,
        disableClickZoom: false,
        calculator: [10, 30, 70],
        styles: [kClusterStyle(34, 11.5), kClusterStyle(40, 12), kClusterStyle(47, 13), kClusterStyle(55, 14)]
      });
    }
    if (fit) kFit(list);
  }

  /* 지도에 실제 타일이 한 장이라도 그려졌는지 (도메인 미허용·앱키 오류 판별) */
  function kakaoTilesLoaded() {
    var box = mapEl();
    if (!box) return false;
    var imgs = box.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      var s = imgs[i].getAttribute("src") || "";
      if (s.indexOf("/tile/") === -1) continue;      /* 로고·교통 아이콘은 제외하고 타일만 */
      if (imgs[i].complete && imgs[i].naturalWidth > 0) return true;
    }
    return false;
  }

  function buildKakaoMap() {
    if (mapReady) return;
    var box = mapEl();
    box.innerHTML = "";
    kMap = new kakao.maps.Map(box, {
      center: new kakao.maps.LatLng(HOME.lat, HOME.lng),
      level: 9,
      draggable: true,
      scrollwheel: true,
      disableDoubleClickZoom: false
    });
    try { kMap.addControl(new kakao.maps.ZoomControl(), kakao.maps.ControlPosition.RIGHT); } catch (e) { /* 무시 */ }
    mapKind = "kakao";
    mapReady = true;
    document.body.classList.add("engine-kakao");
    document.body.classList.remove("engine-leaflet");
    exposeMapDebug();
    renderMarkers(lastList, true);
    focusPending();
  }

  function destroyKakao() {
    if (kClusterer) { try { kClusterer.clear(); } catch (e) { /* 무시 */ } kClusterer = null; }
    Object.keys(kMarkers).forEach(function (id) {
      try { kMarkers[id].setMap(null); } catch (e) { /* 무시 */ }
    });
    kMarkers = {}; kPinNo = {}; kMap = null;
    if (mapKind === "kakao") { mapKind = null; mapReady = false; }
    document.body.classList.remove("engine-kakao");
    var box = mapEl();
    if (box) box.innerHTML = "";
  }

  function kakaoUsable() {
    return !window.__kakaoFailed && !window.__rkmKakaoOff &&
      typeof window.kakao !== "undefined" && window.kakao &&
      window.kakao.maps && typeof window.kakao.maps.load === "function";
  }

  function initKakaoMap() {
    function fallback(reason) {
      if (mapKind === "leaflet") return;
      window.__rkmKakaoOff = true;
      window.__rkmFallbackReason = String(reason || "unknown");
      destroyKakao();
      initLeafletMap();
    }
    var guard = setTimeout(function () { if (!mapReady) fallback("sdk-timeout"); }, 7000);
    try {
      kakao.maps.load(function () {
        clearTimeout(guard);
        try {
          buildKakaoMap();
        } catch (e) {
          fallback(e && e.message ? e.message : String(e));
          return;
        }
        /* 로컬 file:// 이거나 등록되지 않은 도메인이면 타일이 한 장도 오지 않는다 */
        setTimeout(function () { if (!kakaoTilesLoaded()) fallback("no-tiles"); }, 4000);
      });
    } catch (e) {
      clearTimeout(guard);
      fallback(e && e.message ? e.message : String(e));
    }
  }

  /* ============ 2) Leaflet + OpenStreetMap 폴백 ============ */

  function osmBase() {
    return L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: OSM_ATTR
    });
  }

  function lSyncSelection() {
    Object.keys(lMarkers).forEach(function (id) {
      var m = lMarkers[id];
      var el = m.getElement ? m.getElement() : null;
      if (!el) return;
      var pin = el.querySelector(".pin");
      if (!pin) return;
      if (id === state.selected) pin.classList.add("is-active");
      else pin.classList.remove("is-active");
    });
  }

  function lRender(list, fit) {
    if (!lMap) return;
    lLayer.clearLayers();
    lMarkers = {};
    var bounds = [];

    var items = list.map(function (p, i) { return { p: p, i: i }; });
    var placed = declutter(items);

    placed.forEach(function (item) {
      var p = item.p, i = item.i;
      var closed = isClosedToday(p);
      var isCluster = item.kind === "cluster";
      var icon = L.divIcon({
        className: "pin-wrap",
        html: isCluster
          ? '<div class="pin pin--cluster" data-count="' + item.members.length + '">' + item.members.length + "</div>"
          : '<div class="pin' + (state.selected === p.id ? " is-active" : "") +
            (closed ? " is-closed" : "") + '" data-cost="' + esc(p.cost) + '">' + (i + 1) + "</div>",
        iconSize: isCluster ? [34, 30] : [25, 25],
        iconAnchor: isCluster ? [17, 15] : [12, 12]
      });
      var m = L.marker(item.ll, {
        icon: icon,
        title: isCluster ? (item.members.length + " " + (state.lang === "ja" ? "か所" : "곳")) : pick(p.name),
        keyboard: true
      });
      m.on("click", function () {
        if (isCluster) lClusterClick(item);
        else openModal(p.id, false);
      });
      m.addTo(lLayer);
      if (!isCluster) lMarkers[p.id] = m;
      item.members.forEach(function (mm) { bounds.push([mm.p.lat, mm.p.lng]); });
    });
    lShown = list.length;

    if (fit && bounds.length) {
      if (!lMap.getSize().x) {
        needsFit = true;
      } else if (bounds.length === 1) {
        lMap.setView(bounds[0], 14);
        needsFit = false; fitted = true;
      } else {
        lMap.fitBounds(L.latLngBounds(bounds), { padding: [36, 36], maxZoom: 13 });
        needsFit = false; fitted = true;
      }
    }
    lSyncSelection();
  }

  function initLeafletMap() {
    if (mapReady) return;
    var box = mapEl();
    box.innerHTML = "";
    if (typeof window.L === "undefined") {
      $("mapwrap").style.display = "none";
      return;
    }
    lMap = L.map(box, {
      center: [HOME.lat, HOME.lng],
      zoom: HOME_ZOOM,
      zoomControl: true,
      scrollWheelZoom: true
    });

    var base = osmBase().addTo(lMap);
    var baseGroup = base;

    // 타일 제공자가 막히면 OSM France 타일로 자동 전환
    base.on("tileerror", function () {
      if (tileSwitched) return;
      tileSwitched = true;
      lMap.removeLayer(baseGroup);
      L.tileLayer("https://a.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: OSM_ATTR
      }).addTo(lMap);
    });

    lLayer = L.layerGroup().addTo(lMap);
    lMap.on("zoomend", function () {
      if (lastList.length) lRender(lastList, false);
    });

    mapKind = "leaflet";
    mapReady = true;
    document.body.classList.add("engine-leaflet");
    document.body.classList.remove("engine-kakao");
    exposeMapDebug();
    renderMarkers(lastList, true);
    focusPending();
  }

  /* ============ 3) 엔진 선택 · 공통 진입점 ============ */

  function initMap() {
    if (mapReady) return;
    if (!mapHasSize()) { needsFit = true; return; }   /* 모바일 목록 화면: 지도 탭에서 초기화 */
    if (kakaoUsable()) initKakaoMap();
    else initLeafletMap();
  }

  /* 필터·검색·언어가 바뀔 때마다 마커/클러스터를 다시 구성한다 */
  function renderMarkers(list, fit) {
    lastList = list;
    if (!mapReady) { needsFit = true; return; }
    if (mapKind === "kakao") kRender(list, fit !== false);
    else lRender(list, fit !== false);
  }

  function countClusters() {
    var box = mapEl();
    if (!box) return 0;
    if (mapKind === "kakao") {
      var n = 0, ds = box.querySelectorAll("div");
      for (var i = 0; i < ds.length; i++) {
        var d = ds[i];
        if (d.children.length || !/^\d+$/.test((d.textContent || "").trim())) continue;
        var r = d.getBoundingClientRect();
        if (r.width > 0 && r.width <= 64 && r.height >= 22) n++;
      }
      return n;
    }
    return box.querySelectorAll(".pin--cluster").length;
  }

  function exposeMapDebug() {
    window.__RKM = {
      engine: mapKind,
      map: mapKind === "kakao" ? kMap : lMap,
      state: state,
      places: PLACES,
      level: function () {
        if (mapKind === "kakao") return kMap ? kMap.getLevel() : null;
        return lMap ? 19 - lMap.getZoom() : null;
      },
      markerCount: function () {
        return mapKind === "kakao" ? Object.keys(kMarkers).length : lShown;
      },
      clusterCount: countClusters,
      displayLL: function (id) {
        var p = byId(id);
        return p ? dLL(p) : null;
      },
      /* 검증용: 같은 자리 고르기 팡업을 직접 띄운다 (Leaflet 폴백에서만) */
      openPicker: function (ids) {
        if (mapKind !== "leaflet" || !lMap) return false;
        var members = [];
        (ids || []).forEach(function (id) {
          var p = byId(id);
          if (!p) return;
          var d = dLL(p);
          members.push({ p: p, i: lastList.indexOf(p), pt: lMap.project([d.lat, d.lng], lMap.getZoom()) });
        });
        if (members.length < 2) return false;
        var sum = L.point(0, 0);
        members.forEach(function (mm) { sum = sum.add(mm.pt); });
        lClusterPick({ members: members, ll: lMap.unproject(sum.multiplyBy(1 / members.length), lMap.getZoom()) });
        return true;
      },
      pinUri: function (id) {
        var p = byId(id);
        if (!p || mapKind !== "kakao" || !kPinNo[id]) return "";
        return kPinUri(p, kPinNo[id], state.selected === id, isClosedToday(p));
      },
      relayout: function () {
        if (mapKind === "kakao" && kMap) kMap.relayout();
        else if (lMap) lMap.invalidateSize();
      }
    };
  }

  function syncMarkerSelection() {
    if (mapKind === "kakao") kSyncSelection();
    else if (mapKind === "leaflet") lSyncSelection();
  }

  function focusPlaceOnMap(p) {
    if (!mapReady) return;
    if (mapKind === "kakao" && kMap) {
      if (kMap.getLevel() >= KAKAO_CLUSTER_MINLEVEL) kMap.setLevel(5, { animate: true });
      var dp = dLL(p);
      kMap.panTo(new kakao.maps.LatLng(dp.lat, dp.lng));
      return;
    }
    if (mapKind === "leaflet" && lMap) {
      if (lMarkers[p.id]) lMap.panTo(lMarkers[p.id].getLatLng(), { animate: true });
      else lMap.setView([p.lat, p.lng], Math.max(lMap.getZoom(), 14));
    }
  }

  /* 지도가 나중에 준비됐을 때(모바일 지도 탭·SDK 로딩) ?place= 장소로 이동 */
  function focusPending() {
    if (!pendingFocusId) return;
    var pp = byId(pendingFocusId);
    pendingFocusId = null;
    if (pp) focusPlaceOnMap(pp);
  }

  /* 가까이 붙은 핀은 개수 배지로 묶는다. 배지를 누르면 그 지역으로 확대된다. (Leaflet 폴백 전용) */
  function declutter(items) {
    var zoom = lMap.getZoom();
    var R = 32;
    var groups = [];

    /* 충분히 당겨 놓았으면 묶지 않고 하나씩 보여 준다 (겹치던 핀이 마지막까지 풀리지 않던 문제) */
    if (zoom >= L_NO_CLUSTER_ZOOM) {
      return items.map(function (item) {
        var d = dLL(item.p);
        return { kind: "single", p: item.p, i: item.i, ll: [d.lat, d.lng],
                 members: [{ p: item.p, i: item.i }] };
      });
    }

    items.forEach(function (item) {
      var d = dLL(item.p);
      var pt = lMap.project([d.lat, d.lng], zoom);
      var g = null;
      for (var k = 0; k < groups.length; k++) {
        if (groups[k].center.distanceTo(pt) < R) { g = groups[k]; break; }
      }
      if (!g) {
        g = { center: pt, members: [], sum: L.point(0, 0) };
        groups.push(g);
      }
      g.members.push({ p: item.p, i: item.i, pt: pt });
      g.sum = g.sum.add(pt);
      g.center = g.sum.multiplyBy(1 / g.members.length);
    });

    // 그룹 중심이 서로 가까우면 합쳐 배지가 겹치지 않게 한다
    var merged = true;
    while (merged) {
      merged = false;
      outer:
      for (var a = 0; a < groups.length; a++) {
        for (var b = a + 1; b < groups.length; b++) {
          if (groups[a].center.distanceTo(groups[b].center) < R) {
            groups[a].members = groups[a].members.concat(groups[b].members);
            groups[a].sum = groups[a].sum.add(groups[b].sum);
            groups[a].center = groups[a].sum.multiplyBy(1 / groups[a].members.length);
            groups.splice(b, 1);
            merged = true;
            break outer;
          }
        }
      }
    }

    var out = [];
    groups.forEach(function (g) {
      var n = g.members.length;
      if (n === 1) {
        var m = g.members[0];
        var d1 = dLL(m.p);
        out.push({ kind: "single", p: m.p, i: m.i, ll: [d1.lat, d1.lng], members: g.members });
      } else {
        out.push({ kind: "cluster", p: g.members[0].p, i: g.members[0].i,
                   ll: lMap.unproject(g.center, zoom), members: g.members });
      }
    });
    return out;
  }

  /* 클러스터 전체가 target 배율에서 몇 px 크기인지 (모두 같은 자리면 0) */
  function clusterSpanPx(b, target) {
    var sw = lMap.project(b.getSouthWest(), target);
    var ne = lMap.project(b.getNorthEast(), target);
    return Math.max(Math.abs(ne.x - sw.x), Math.abs(ne.y - sw.y));
  }

  /* 클러스터를 눌렀을 때: 확대할 수 있으면 확대, 더 당길 수 없거나 모두 같은 자리면 고르기 팝업 */
  function lClusterClick(item) {
    if (!lMap) return;
    var b = L.latLngBounds(item.members.map(function (mm) {
      var d = dLL(mm.p);
      return [d.lat, d.lng];
    }));
    var before = lMap.getZoom();
    var target = Math.min(lMap.getBoundsZoom(b, false, L.point(70, 70)), L_CLUSTER_MAXZOOM);
    var span = clusterSpanPx(b, target);
    if (target > before && span >= L_SAME_POINT_PX) {
      lMap.fitBounds(b, { padding: [70, 70], maxZoom: L_CLUSTER_MAXZOOM });
      /* 혹시 확대가 실제로 일어나지 않았다면(한계 배율·제로 영역) 그 자리에서 골라 준다 */
      setTimeout(function () {
        if (lMap && lMap.getZoom() <= before) lClusterPick(item);
      }, 420);
      return;
    }
    /* 더 당길 수 없거나(이미 최대 배율) 핀이 그래도 붙어 있으면 → 목록을 바로 띄운다 */
    lClusterPick(item);
  }

  /* 같은 자리 클러스터용 가벼운 고르기 팡업 (장소 이름을 누르면 상세 모달) */
  function lClusterPick(item) {
    if (!lMap) return;
    var ja = state.lang === "ja";
    var html =
      '<div class="pickbox" role="group" aria-label="' + esc(ja ? "同じ場所の施設" : "같은 자리 장소") + '">' +
        '<div class="pickbox__h">' + esc(ja
          ? item.members.length + "か所 — 選んでください"
          : "이 자리에 " + item.members.length + "곳 · 골라 주세요") + "</div>" +
        item.members.map(function (mm) {
          var sub = mm.p.season
            ? (mm.p.season.start + " ~ " + mm.p.season.end)
            : pick(mm.p.addr);
          return '<button type="button" class="pickbox__b" data-pick="' + esc(mm.p.id) + '">' +
            '<span class="pickbox__no">' + (mm.i + 1) + "</span>" +
            '<span class="pickbox__t"><span class="pickbox__n">' + esc(pick(mm.p.name)) + "</span>" +
              '<span class="pickbox__m">' + esc(sub) + "</span></span>" +
            "</button>";
        }).join("") +
      "</div>";
    var pop = L.popup({
      className: "map-pick",
      closeButton: true,
      autoPan: true,
      maxWidth: 280,
      minWidth: 210,
      offset: [0, -4]
    }).setLatLng(item.ll).setContent(html).openOn(lMap);
    var el = pop.getElement();
    if (!el) return;
    Array.prototype.forEach.call(el.querySelectorAll("[data-pick]"), function (btn) {
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        lMap.closePopup(pop);
        openModal(btn.getAttribute("data-pick"), false);
      });
    });
  }

  /* ─────────── 렌더 ─────────── */
  function render(fit) {
    var list = visiblePlaces();
    $("count").textContent = t().count(list.length);
    $("headerCount").textContent = t().count(list.length);
    renderCards(list);
    renderMarkers(list, fit !== false);
    syncTexts();
    syncFavUI();
  }

  function syncTexts() {
    document.documentElement.lang = state.lang;
    document.title = (state.lang === "ja"
      ? "ビッソクマップ（BissokMap）｜雨の日・室内キッズマップ 仁川・ソウル・京畿"
      : "비쏙맵 · BissokMap — 인천·서울·경기 실내 아이 나들이");
    $("appTitle").textContent = t().appTitle;
    $("appSub").textContent = t().appSub;
    $("searchInput").placeholder = t().searchPh;
    $("searchInput").setAttribute("aria-label", t().searchPh);
    $("searchClear").setAttribute("aria-label", t().searchClear);
    $("filterToggleLabel").textContent = t().filter;
    $("resetBtn").textContent = t().reset;
    $("lblAge").textContent = t().ageLabel;
    $("lblCost").textContent = t().costLabel;
    $("lblTag").textContent = t().tagLabel;
    $("lblTheme").textContent = t().themeLabel;
    $("lblToday").textContent = t().today;
    $("tabList").textContent = t().list;
    $("tabMap").textContent = t().map;
    $("tabTop").textContent = t().topBtn;
    $("topBtnLabel").textContent = t().topBtn;
    $("topBtn").setAttribute("title", t().topTitle);
    $("topBtn").setAttribute("aria-label", t().topTitle);
    $("tabTop").setAttribute("aria-label", t().topTitle);
    renderNearUI();
    renderSortUI();
    $("updatedNote").textContent = t().updatedNote;
    $("coordNote").textContent = t().coordNote;
    $("modalClose").setAttribute("aria-label", t().close);
    $("mapLegend").innerHTML =
      '<span><i class="dot dot--free"></i>' + esc(t().legendFree) + "</span>" +
      '<span><i class="dot dot--low"></i>' + esc(t().legendLow) + "</span>" +
      '<span><i class="dot dot--high"></i>' + esc(t().legendHigh) + "</span>";
    Array.prototype.forEach.call(document.querySelectorAll(".lang__btn"), function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-lang") === state.lang);
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === state.lang ? "true" : "false");
    });
  }

  /* ─────────── 상세 모달 ─────────── */
  var lastFocus = null;

  function mapLinks(p) {
    var qKo = encodeURIComponent(p.name.ko + " " + p.addr.ko);
    return {
      naver: "https://map.naver.com/p/search/" + qKo,
      kakao: "https://map.kakao.com/?q=" + qKo,
      google: "https://www.google.com/maps/search/?api=1&query=" + p.lat + "," + p.lng
    };
  }

  function row(label, value, sub) {
    if (!value) return "";
    return "<div class=\"dl__row\"><dt>" + esc(label) + "</dt><dd>" + esc(value) +
      (sub ? "<span class=\"sub\">" + esc(sub) + "</span>" : "") + "</dd></div>";
  }

  function seasonLine(p) {
    if (!p.season) return "";
    var ss = seasonState(p);
    var label = ss === "ended" ? t().seasonEnded : (ss === "upcoming" ? t().seasonUpcoming : t().seasonOngoing);
    var title = p.season.title ? pick(p.season.title) + " · " : "";
    return title + p.season.start + " ~ " + p.season.end + " (" + label + ")";
  }

  function tipsHtml(p) {
    var list = p.tips || [];
    if (!list.length) return "";
    return '<div class="tips"><h4 class="tips__h"><span aria-hidden="true">💡</span> ' + esc(t().tipsLabel) + "</h4><ul>" +
      list.map(function (x) { return "<li>" + esc(pick(x)) + "</li>"; }).join("") + "</ul></div>";
  }

  function foodHtml(p) {
    var list = p.nearbyFood || [];
    if (!list.length) return "";
    return '<div class="foods"><h4 class="tips__h"><span aria-hidden="true">🍽</span> ' + esc(t().foodLabel) + "</h4><ul>" +
      list.map(function (f) {
        var walk = f.walk ? '<span class="foods__walk">' + esc(t().foodWalk) + " " + esc(pick(f.walk)) + "</span>" : "";
        return "<li><strong>" + esc(f.name) + "</strong>" + walk +
          (f.note ? '<span class="foods__note">' + esc(pick(f.note)) + "</span>" : "") + "</li>";
      }).join("") + "</ul></div>";
  }

  function buildModal(p) {
    var l = mapLinks(p);
    var closed = isClosedToday(p);
    var tr = t();
    var pills = [];
    if (closed) pills.push('<span class="tag tag--closed">' + esc(tr.closedToday) + "</span>");
    pills.push('<span class="tag">' + esc(costLabel(p.cost)) + "</span>");
    pills.push('<span class="tag tag--theme">' + esc(themeText(p)) + "</span>");
    pills.push('<span class="tag tag--pop">🔥 ' + esc(tr.popRank(popRank(p.id))) + "</span>");
    (p.tags || []).forEach(function (tg) {
      pills.push('<span class="tag">' + esc(tagLabel(tg)) + "</span>");
    });

    var reserveText = pick(p.reserve && p.reserve.note);
    var reserveSub = p.reserve && p.reserve.req
      ? (state.lang === "ja" ? "事前予約が必要です" : "사전 예약이 필요합니다")
      : "";

    var ageText = (p.ages || []).map(function (a) {
      for (var i = 0; i < tr.ages.length; i++) if (tr.ages[i][0] === a) return tr.ages[i][1];
      return a;
    }).filter(Boolean).join(" · ");

    var html =
      '<div class="mh">' +
        '<div class="mh__lang" role="group" aria-label="Language">' +
          '<button type="button" class="mh__langbtn' + (state.lang === "ko" ? " is-active" : "") + '" data-lang="ko">KR</button>' +
          '<button type="button" class="mh__langbtn' + (state.lang === "ja" ? " is-active" : "") + '" data-lang="ja">JP</button>' +
        "</div>" +
        '<span class="mh__region">' + esc(regionLabel(p.region)) + "</span>" +
        "<h2 id=\"modalTitle\">" + esc(pick(p.name)) + "</h2>" +
        '<p class="mh__addr">' + esc(pick(p.addr)) + "</p>" +
        '<div class="mh__pills">' + pills.join("") + "</div>" +
      "</div>" +
      '<div class="mb">' +
        '<p class="mb__desc">' + esc(pick(p.desc)) + "</p>" +
        '<div class="tipbox"><span class="tipbox__ico" aria-hidden="true">💡</span><p>' + esc(pick(p.tip)) + "</p></div>" +
        (p.caution ? '<div class="warnbox"><span class="tipbox__ico" aria-hidden="true">⚠️</span><p>' + esc(pick(p.caution)) + "</p></div>" : "") +
        '<dl class="dl">' +
          row(tr.hours, pick(p.hours)) +
          row(tr.agesRow, ageText) +
          row(tr.closed, pick(p.closed)) +
          row(tr.fee, pick(p.fee)) +
          row(tr.reserve, reserveText, reserveSub) +
          row(tr.parking, pick(p.parking)) +
          row(tr.baby, pick(p.baby)) +
          row(tr.seasonLabel, seasonLine(p)) +
        "</dl>" +
        tipsHtml(p) +
        foodHtml(p) +
        '<div class="maplinks">' +
          '<a href="' + l.naver + '" target="_blank" rel="noopener noreferrer">' + esc(tr.naver) + "</a>" +
          '<a href="' + l.kakao + '" target="_blank" rel="noopener noreferrer">' + esc(tr.kakao) + "</a>" +
          '<a href="' + l.google + '" target="_blank" rel="noopener noreferrer">' + esc(tr.google) + "</a>" +
        "</div>" +
        '<div class="share">' +
          '<button class="share__btn' + (isFav(p.id) ? " is-on" : "") + '" type="button" id="favToggle" data-id="' + esc(p.id) + '"' +
            ' aria-pressed="' + (isFav(p.id) ? "true" : "false") + '"' +
            ' aria-label="' + esc(isFav(p.id) ? tr.favOff : tr.favOn) + '">' +
            '<span class="share__ico" aria-hidden="true">' + (isFav(p.id) ? "♥" : "♡") + '</span>' +
            '<span class="share__lab">' + esc(isFav(p.id) ? tr.favSaved : tr.favAdd) + "</span>" +
          "</button>" +
          '<button class="share__btn" type="button" id="copyLink">' +
            '<span class="share__ico" aria-hidden="true">🔗</span>' +
            '<span class="share__lab">' + esc(tr.copyLink) + "</span>" +
          "</button>" +
          (canShare()
            ? '<button class="share__btn" type="button" id="shareBtn">' +
                '<span class="share__ico" aria-hidden="true">📤</span>' +
                '<span class="share__lab">' + esc(tr.share) + "</span>" +
              "</button>"
            : "") +
        "</div>" +
        '<div class="actions">' +
          (p.reserve && p.reserve.url && p.reserve.req
            ? '<a class="btn btn--primary" href="' + esc(p.reserve.url) + '" target="_blank" rel="noopener noreferrer">' + esc(tr.reserveLink) + "</a>"
            : "") +
          '<a class="btn" href="' + esc(p.official) + '" target="_blank" rel="noopener noreferrer">' + esc(tr.official) + "</a>" +
          '<button class="btn" type="button" id="copyAddr" data-copy="' + esc(p.addr.ko) + '">' + esc(tr.copy) + "</button>" +
        "</div>" +
        '<p class="mb__foot">' + esc(tr.updatedNote) + "</p>" +
      "</div>";

    return html;
  }

  function openModal(id, fromList) {
    var p = null;
    for (var i = 0; i < PLACES.length; i++) if (PLACES[i].id === id) p = PLACES[i];
    if (!p) return;

    state.selected = id;
    lastFocus = document.activeElement;

    var body = $("modalBody");
    body.innerHTML = buildModal(p);

    var modal = $("modal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";

    $("modalClose").focus();

    // 목록에서 열면 카드 강조 + 스크롤
    Array.prototype.forEach.call(document.querySelectorAll(".card"), function (c) {
      var on = c.getAttribute("data-id") === id;
      c.classList.toggle("is-active", on);
      if (on) c.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    syncMarkerSelection();
    focusPlaceOnMap(p);
    bindModalActions(p);
  }

  /* 모달 안 버튼 연결 — 언어를 바꾸면 내용이 다시 그려지므로 다시 연결한다 */
  function bindModalActions(p) {
    Array.prototype.forEach.call(document.querySelectorAll(".mh__langbtn"), function (b) {
      b.addEventListener("click", function (ev) {
        ev.stopPropagation();
        setLang(b.getAttribute("data-lang"));
      });
    });

    var copyBtn = document.getElementById("copyAddr");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = copyBtn.getAttribute("data-copy");
        var done = function () {
          copyBtn.textContent = t().copied;
          setTimeout(function () { copyBtn.textContent = t().copy; }, 1600);
        };
        copyText(text).then(done, function () { done(); });
      });
    }

    /* 상세: 찜하기 · 링크 복사 · 공유 */
    var favBtn = document.getElementById("favToggle");
    if (favBtn) {
      favBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        toggleFav(p.id, "modal");
      });
    }

    var linkBtn = document.getElementById("copyLink");
    if (linkBtn) {
      linkBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var url = shareUrlFor(p);
        copyText(url).then(function () {
          showToast(t().linkCopied);
        }, function () {
          showToast(url);          /* 복사가 막힌 환경: 주소를 그대로 보여 준다 */
        });
      });
    }

    var shareBtn = document.getElementById("shareBtn");
    if (shareBtn) {
      shareBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        try {
          navigator.share({
            title: t().appTitle + " · " + pick(p.name),
            text: pick(p.name) + " — " + t().shareText,
            url: shareUrlFor(p)
          }).catch(function () { /* 사용자가 취소했거나 공유를 쓸 수 없을 때 */ });
        } catch (e) {
          copyText(shareUrlFor(p)).then(function () { showToast(t().linkCopied); }, function () { /* 무시 */ });
        }
      });
    }
  }

  function closeModal() {
    var modal = $("modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    state.selected = null;
    Array.prototype.forEach.call(document.querySelectorAll(".card.is-active"), function (c) {
      c.classList.remove("is-active");
    });
    syncMarkerSelection();
    if (favDirty) { favDirty = false; render(false); }   /* 모달에서 바꾼 찜을 목록에 반영 */
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ─────────── 보기 전환 (목록 / 지도 / TOP 순위) ─────────── */
  function setView(v) {
    var prev = state.view;
    state.view = v;
    var isMap = v === "map";
    var isTop = v === "top";
    document.body.classList.toggle("view-map", isMap);
    document.body.classList.toggle("view-list", v === "list");
    document.body.classList.toggle("view-top", isTop);
    $("tabList").classList.toggle("is-active", v === "list");
    $("tabMap").classList.toggle("is-active", isMap);
    $("tabTop").classList.toggle("is-active", isTop);
    $("tabList").setAttribute("aria-selected", v === "list" ? "true" : "false");
    $("tabMap").setAttribute("aria-selected", isMap ? "true" : "false");
    $("tabTop").setAttribute("aria-selected", isTop ? "true" : "false");
    var tb = $("topBtn");
    if (tb) {
      tb.classList.toggle("is-active", isTop);
      tb.setAttribute("aria-pressed", isTop ? "true" : "false");
    }
    if ((prev === "top") !== isTop) render(true);
    if (isMap) {
      setTimeout(function () {
        if (!mapReady) initMap();
        else if (mapKind === "kakao" && kMap) kMap.relayout();
        else if (lMap) lMap.invalidateSize();
        if (mapReady && (needsFit || !fitted)) renderMarkers(lastList, true);
      }, 120);
    }
  }

  /* ─────────── 언어 ─────────── */
  function setLang(lang) {
    state.lang = lang;
    try { localStorage.setItem("rkm.lang", lang); } catch (e) { /* 무시 */ }
    renderChips();
    render(false);
    if (!$("modal").hidden && state.selected) {
      var p = byId(state.selected);
      if (p) {
        $("modalBody").innerHTML = buildModal(p);
        bindModalActions(p);      /* 새로 그린 버튼에 다시 연결 */
      }
    }
  }

  /* ─────────── 이벤트 ─────────── */
  function bind() {
    var search = $("searchInput");
    var timer = null;

    search.addEventListener("input", function () {
      $("searchClear").hidden = !search.value;
      clearTimeout(timer);
      timer = setTimeout(function () {
        state.q = search.value.trim();
        render(true);
      }, 120);
    });

    $("searchClear").addEventListener("click", function () {
      search.value = "";
      $("searchClear").hidden = true;
      state.q = "";
      render(true);
      search.focus();
    });

    $("filterToggle").addEventListener("click", function () {
      var panel = $("filters");
      var open = panel.classList.toggle("is-open");
      this.setAttribute("aria-expanded", open ? "true" : "false");
    });

    $("resetBtn").addEventListener("click", function () {
      state.region = "all"; state.theme = "all"; state.age = "all"; state.cost = "all";
      state.tags = []; state.q = ""; state.todayOnly = false; state.favOnly = false;
      state.sortPop = false;
      nearPanelOpen = false;
      $("searchInput").value = "";
      $("searchClear").hidden = true;
      $("todayOnly").checked = false;
      renderChips();
      render(true);
      setTimeout(function () { if (lastList.length) renderMarkers(lastList, true); }, 30);
    });

    $("favChip").addEventListener("click", function () {
      state.favOnly = !state.favOnly;
      render(true);
    });

    $("nearBtn").addEventListener("click", toggleNear);
    $("popBtn").addEventListener("click", togglePop);
    Array.prototype.forEach.call(document.querySelectorAll("#nearPanel [data-origin]"), function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-origin");
        if (k === "here") { useLocation(); return; }
        var o = ORIGINS[k];
        if (!o) return;
        nearPanelOpen = false;
        state.sortNear = true;
        state.sortPop = false;
        setOrigin(k, o.lat, o.lng);
      });
    });

    $("todayOnly").addEventListener("change", function () {
      state.todayOnly = this.checked;
      render(true);
    });

    Array.prototype.forEach.call(document.querySelectorAll(".lang__btn"), function (b) {
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });

    $("tabList").addEventListener("click", function () { setView("list"); });
    $("tabMap").addEventListener("click", function () { setView("map"); });
    $("tabTop").addEventListener("click", function () { setView("top"); });
    $("topBtn").addEventListener("click", function () { setView(state.view === "top" ? "list" : "top"); });

    $("modalClose").addEventListener("click", closeModal);
    $("modal").addEventListener("click", function (ev) {
      if (ev.target.getAttribute("data-close")) closeModal();
    });

    /* 토스 미니앱: 외부 지도·공식·예약 링크는 SDK openURL 로 연다. (웹에서는 그냥 새 탭) */
    document.addEventListener("click", function (ev) {
      if (!(window.__BISSOK_TOSS && typeof window.__BISSOK_TOSS.openURL === "function")) return;
      var a = ev.target && ev.target.closest ? ev.target.closest("a[href^='http']") : null;
      if (!a) return;
      ev.preventDefault();
      try { window.__BISSOK_TOSS.openURL(a.href); } catch (e) { window.open(a.href, "_blank", "noopener"); }
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !$("modal").hidden) closeModal();
    });

    window.addEventListener("resize", function () {
      syncLayoutHeights();
      if (!mapReady) { if (mapHasSize()) initMap(); return; }
      if (mapKind === "kakao" && kMap) kMap.relayout();
      else if (lMap) lMap.invalidateSize();
      if (!fitted || needsFit) renderMarkers(lastList, true);
    });
  }

  /* 모바일 탭 바 높이를 CSS 변수에 넣어 지도가 화면 밖으로 넘치지 않게 한다 */
  function syncLayoutHeights() {
    var tabs = document.querySelector(".mobile-tabs");
    var h = 0;
    if (tabs) {
      var cs = window.getComputedStyle(tabs);
      if (cs.display !== "none") h = Math.round(tabs.getBoundingClientRect().height);
    }
    document.documentElement.style.setProperty("--tabs-h", h + "px");
  }

  /* ─────────── 시작 ─────────── */
  function start() {
    var deepId = readDeepLink();     /* ?place=...&lang=ja (공유 링크) */
    syncLayoutHeights();
    // 모바일 기본 필터 접힘
    if (window.matchMedia("(max-width: 879px)").matches) {
      $("filters").classList.remove("is-open");
      $("filterToggle").setAttribute("aria-expanded", "false");
    } else {
      $("filters").classList.add("is-open");
      $("filterToggle").setAttribute("aria-expanded", "true");
    }

    initMap();
    renderChips();
    render(true);
    bind();
    setView("list");

    /* 공유 링크: 해당 장소의 상세를 바로 열고, 지도도 그 위치로 이동 */
    if (deepId) {
      pendingFocusId = deepId;
      setTimeout(function () { openModal(deepId, true); }, 60);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
