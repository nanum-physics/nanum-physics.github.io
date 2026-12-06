/* =========================================================
   나눔물리학 자료 목록
   이 파일만 고치면 홈페이지와 단원 페이지가 함께 바뀝니다.

   ■ 자료 추가: MATERIALS 안의 { ... }, 블록 하나를 복사해서 붙여넣고 내용을 고치세요.
   ■ 순서 바꾸기: { ... }, 블록을 통째로 잘라서 원하는 위치에 붙여넣으세요.
      같은 단원 안에서는 위에 있을수록 먼저 보입니다.
   ■ 숨기기: 블록 맨 앞에 // 를 붙이거나, hidden: true 를 넣으세요.

   항목 설명 (필요 없는 항목은 지워도 됩니다)
     unit    : 단원 — "force-energy"(힘과 에너지), "electricity-magnetism"(전기와 자기), "light-matter"(빛과 물질)
     topic   : 단원 안의 작은 주제 (같은 주제끼리 묶여서 보입니다)
     title   : 자료 제목
     desc    : 한두 줄 설명
     youtube : 유튜브 주소 (유튜브에서 공유 → 링크 복사한 주소 그대로)
     video   : 홈페이지에 직접 올린 영상 파일 경로 (예: "media/파일이름.mp4")
     poster  : 영상 미리보기 그림 경로
     page    : 조작형 애니메이션 등 자료 페이지 경로
     date    : 올린 날짜 (최근 날짜가 홈 화면 '새로 올라온 자료'에 나옵니다)
   주의: 따옴표(" ")와 쉼표(,)를 지워지지 않게 해 주세요.
   ========================================================= */

window.UNITS = [
  { id: "force-energy",          name: "Ⅰ. 힘과 에너지", desc: "운동과 힘, 에너지와 열" },
  { id: "electricity-magnetism", name: "Ⅱ. 전기와 자기", desc: "전기장과 전류, 자기장과 전자기 유도" },
  { id: "light-matter",          name: "Ⅲ. 빛과 물질",   desc: "파동의 성질, 빛과 물질의 이중성" },
];

window.MATERIALS = [
  {
    unit: "light-matter",
    topic: "파동의 중첩과 간섭",
    title: "두 파동이 만나면 P는 어떻게 움직일까?",
    desc: "주기 4초, 파장 4 m인 두 파동이 반대 방향으로 진행할 때 P점의 변위와 이동 거리를 1초씩 따라가요.",
    video: "media/wave-superposition-voice.mp4",
    poster: "media/wave-poster.jpg",
    page: "materials/wave-superposition.html",
    date: "2026-12-07",
  },
  {
    unit: "light-matter",
    topic: "파동의 중첩과 간섭",
    title: "파동 실험 영상",
    desc: "실제 실험으로 파동의 중첩을 확인해 보세요.",
    youtube: "https://youtu.be/ET-8lcoMLmU",
    date: "2026-12-07",
  },
];
