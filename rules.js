// 규칙 값은 이 파일에서만 바꾼다.
const RULES = {
  upload: {
    // 받는 이미지 형식 (type: 파일 종류, name: 화면에 보이는 이름, ext: 저장할 파일 이름 끝에 붙는 글자)
    formats: [
      { type: "image/jpeg", name: "JPG", ext: "jpg" },
      { type: "image/png", name: "PNG", ext: "png" },
      { type: "image/webp", name: "WebP", ext: "webp" }
    ],
    // 이미지 한 장의 최대 용량 (MB)
    maxSizeMB: 20,
    // 목록에 올릴 수 있는 최대 수
    maxFiles: 30
  },
  resize: {
    // 자주 쓰는 가로 크기 버튼 (width: 가로 px, name: 버튼에 보이는 이름)
    presets: [
      { width: 1000, name: "상품·썸네일" },
      { width: 860, name: "상세페이지" },
      { width: 1080, name: "인스타" }
    ],
    // 입력할 수 있는 가로 크기 (px)
    minWidth: 1,
    maxWidth: 5000
  },
  compress: {
    // 품질 막대 (클수록 화질이 좋고 용량이 크다)
    minQuality: 10,
    maxQuality: 100,
    defaultQuality: 80,
    // 품질로 용량을 줄일 수 없어서 막대를 끄는 형식
    noQualityTypes: ["image/png"]
  },
  convert: {
    // 투명한 배경이 있을 수 있는 형식
    transparentTypes: ["image/png", "image/webp"],
    // 투명한 배경을 저장할 수 없는 형식 (흰색 배경이 생긴다)
    noTransparencyTypes: ["image/jpeg"]
  },
  crop: {
    // 목록에서 고를 수 있는 크기 (가로, 세로 픽셀). 이 비율로 자르고, 고르면 가로 칸에도 이 가로가 들어간다
    sizes: [
      { name: "PC 배너", width: 1920, height: 400 },
      { name: "모바일 배너", width: 750, height: 600 },
      { name: "인스타 피드", width: 1080, height: 1350 },
      { name: "스마트스토어 썸네일", width: 1000, height: 1000 }
    ],
    // 직접 넣을 수 있는 자르기 가로, 세로 (px)
    minSize: 1,
    maxSize: 5000
  },
  download: {
    // 여러 장을 차례대로 저장할 때 파일 사이에 쉬는 시간(1000 = 1초). 너무 짧으면 빠지는 파일이 생길 수 있다
    pauseMs: 300,
    // ZIP 파일 이름의 앞부분 (예: 이미지가공_2026-12-31_9장.zip)
    zipName: "이미지가공"
  },
  removeBackground: {
    // 이 형식을 올려서 저 형식으로 바꿀 때 배경을 지운다
    fromTypes: ["image/jpeg"],
    toTypes: ["image/png"],
    // "배경 지우기"를 처음부터 켜 둘지
    defaultOn: false,
    // 배경색과 이만큼까지 달라도 배경으로 본다 (클수록 많이 지운다)
    tolerance: 30,
    // 가장자리의 이 비율(0~1) 이상이 같은 색이면 단색 배경으로 본다
    solidShare: 0.7,
    // 단색이 아닐 때 배경색으로 볼 색의 최대 개수와, 가장자리에서 차지해야 하는 최소 비율(0~1)
    maxColors: 8,
    minColorShare: 0.05,
    // 배경에 남은 이 크기(픽셀 수) 이하의 점은 지운다
    speckSize: 12
  }
};
