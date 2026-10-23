import {
  ProjectSpecialtyBrand,
  ProjectSpecialtyData,
  ProjectSpecialtyProduct,
} from "./types";

const ASSETS = `${process.env.PUBLIC_URL}/assets/images`;

// 디자이너 브랜드관 데모 데이터 (브랜드명·상품은 임의의 더미)

const PRODUCT_POOL: Omit<ProjectSpecialtyProduct, "value">[] = [
  { price: "89,000", imgSrc: `${ASSETS}/shiru04.jpeg`, exclusive: true },
  { price: "129,000", imgSrc: `${ASSETS}/hodu04.jpeg` },
  { price: "59,000", imgSrc: `${ASSETS}/shiru05.jpeg` },
  { price: "248,000", imgSrc: `${ASSETS}/hodu05.jpeg`, exclusive: true },
  { price: "76,000", imgSrc: `${ASSETS}/shiru06.jpeg` },
  { price: "182,000", imgSrc: `${ASSETS}/hodu06.jpeg` },
  { price: "39,000", imgSrc: `${ASSETS}/shiru07.jpeg`, exclusive: true },
  { price: "98,000", imgSrc: `${ASSETS}/hodu07.jpeg` },
];

// 브랜드마다 상품 순서를 달리해 탭 전환이 보이도록 함
const getProducts = (brandIndex: number): ProjectSpecialtyProduct[] => {
  const start = (brandIndex * 3) % PRODUCT_POOL.length;
  return [...PRODUCT_POOL.slice(start), ...PRODUCT_POOL.slice(0, start)]
    .slice(0, 6)
    .map((product, i) => ({ ...product, value: `prd-${brandIndex}-${i}` }));
};

const BRAND_DATA: Omit<ProjectSpecialtyBrand, "products" | "value">[] = [
  {
    brandName: "오르브",
    brandNameEn: "ORBE",
    emblemSrc: `${ASSETS}/hodu01.jpeg`,
    imgSrc: `${ASSETS}/shiru08.jpeg`,
    desc: "곡선 실루엣과 부드러운 소재로 일상복의 편안함을 다시 그리는 브랜드입니다. 시즌마다 한 가지 컬러를 깊게 탐구하며 오래 입을 수 있는 옷을 만듭니다.",
    keywords: ["미니멀", "데일리", "니트"],
    myHeartItem: false,
    interview: {
      imgSrc: `${ASSETS}/hodu03.jpeg`,
      title: "오래 입을수록\n편해지는 옷을 만들어요",
    },
  },
  {
    brandName: "미드나잇무브",
    brandNameEn: "MIDNIGHT MOVE",
    emblemSrc: `${ASSETS}/shiru01.jpeg`,
    imgSrc: `${ASSETS}/hodu08.jpeg`,
    desc: "밤의 도시에서 영감을 받은 셋업과 아우터를 선보입니다. 테일러링 위에 스포티한 디테일을 더해 출근부터 주말까지 이어지는 룩을 제안합니다.",
    keywords: ["셋업", "아우터", "테일러링"],
    myHeartItem: true,
    interview: {
      imgSrc: `${ASSETS}/shiru02.jpeg`,
      title: "밤의 도시에서\n컬렉션이 시작됐어요",
    },
  },
  {
    brandName: "라운드앤라인",
    brandNameEn: "ROUND&LINE",
    emblemSrc: `${ASSETS}/hodu02.jpeg`,
    imgSrc: `${ASSETS}/shiru09.jpeg`,
    desc: "원과 선이라는 단순한 조형에서 출발한 액세서리 브랜드입니다. 손으로 다듬은 메탈 장식이 특징입니다.",
    keywords: ["주얼리", "핸드메이드"],
    myHeartItem: false,
  },
  {
    brandName: "페일블루룸",
    brandNameEn: "PALE BLUE ROOM",
    emblemSrc: `${ASSETS}/shiru03.jpeg`,
    imgSrc: `${ASSETS}/hodu09.jpeg`,
    desc: "옅은 블루 톤을 중심으로 셔츠와 원피스를 만드는 브랜드입니다. 빈티지 원단을 현대적인 패턴으로 재해석합니다.",
    keywords: ["셔츠", "원피스", "빈티지"],
    myHeartItem: false,
    interview: {
      imgSrc: `${ASSETS}/shiru17.jpeg`,
      title: "좋아하는 색 하나로\n옷장을 채워요",
    },
  },
  {
    brandName: "모노포엠",
    brandNameEn: "MONOPOEM",
    emblemSrc: `${ASSETS}/hodu10.jpeg`,
    imgSrc: `${ASSETS}/shiru10.jpeg`,
    desc: "흑백의 대비와 여백을 담은 니트웨어 브랜드입니다. 한 벌로 완성되는 단정한 스타일을 지향합니다.",
    keywords: ["니트", "모노톤"],
    myHeartItem: false,
  },
  {
    brandName: "써니사이드업",
    brandNameEn: "SUNNYSIDE UP",
    emblemSrc: `${ASSETS}/shiru11.jpeg`,
    imgSrc: `${ASSETS}/hodu12.jpeg`,
    desc: "밝은 컬러와 위트 있는 그래픽으로 주말의 기분을 담는 캐주얼 브랜드입니다.",
    keywords: ["캐주얼", "그래픽", "스웻"],
    myHeartItem: true,
  },
  {
    brandName: "어반 레이어드 아카이브",
    brandNameEn: "URBAN LAYERED ARCHIVE",
    emblemSrc: `${ASSETS}/hodu11.jpeg`,
    imgSrc: `${ASSETS}/shiru12.jpeg`,
    desc: "레이어링을 전제로 설계한 기본 아이템을 아카이브처럼 쌓아가는 브랜드입니다. 겹쳐 입을수록 실루엣이 완성됩니다.",
    keywords: ["레이어드", "베이직"],
    myHeartItem: false,
    interview: {
      imgSrc: `${ASSETS}/shiru22.png`,
      title: "겹쳐 입는 순서까지\n디자인해요",
    },
  },
  {
    brandName: "하이그라운드",
    brandNameEn: "HIGH GROUND",
    emblemSrc: `${ASSETS}/shiru13.jpeg`,
    imgSrc: `${ASSETS}/hodu01.jpeg`,
    desc: "아웃도어 기능성 소재를 도시적인 디자인에 담은 브랜드입니다.",
    keywords: ["고프코어", "아우터"],
    myHeartItem: false,
  },
  {
    brandName: "소프트에지",
    brandNameEn: "SOFT EDGE",
    emblemSrc: `${ASSETS}/hodu12.jpeg`,
    imgSrc: `${ASSETS}/shiru14.jpeg`,
    desc: "날렵한 재단 끝에 부드러운 소재를 더해 긴장과 편안함 사이의 균형을 찾는 브랜드입니다.",
    keywords: ["재킷", "팬츠", "오피스룩"],
    myHeartItem: false,
  },
  {
    brandName: "노드아틀리에",
    brandNameEn: "NODE ATELIER",
    emblemSrc: `${ASSETS}/shiru15.jpeg`,
    imgSrc: `${ASSETS}/hodu02.jpeg`,
    desc: "매듭과 연결을 모티프로 한 가방과 슈즈를 만드는 아틀리에입니다.",
    keywords: ["가방", "슈즈"],
    myHeartItem: false,
  },
];

export const specialtyData: ProjectSpecialtyData = {
  pageTitle: "디자이너 브랜드관",
  navi: [
    { title: "NEXT", value: "next", tabColorType: "white" },
    { title: "ICON", value: "icon", tabColorType: "black" },
  ],
  mainBanner: {
    title: "이번 시즌 주목할\n신진 디자이너 브랜드",
    items: [
      {
        title: "새로운 감도의 시작",
        subTitle: "신진 디자이너 단독 브랜드 위크",
        imgSrc: `${ASSETS}/shiru18.jpeg`,
        value: "main-1",
      },
      {
        title: "가을을 여는 아우터",
        subTitle: "디자이너 아우터 선공개",
        imgSrc: `${ASSETS}/hodu08.jpeg`,
        value: "main-2",
      },
      {
        title: "매일 입는 니트",
        subTitle: "니트웨어 브랜드 모음",
        imgSrc: `${ASSETS}/shiru19.jpeg`,
        value: "main-3",
      },
    ],
  },
  highlightTitle: "에디터가 고른 신진 디자이너 10",
  brands: BRAND_DATA.map((brand, i) => ({
    ...brand,
    products: getProducts(i),
    value: `brand-${i + 1}`,
  })),
  imgBanners: [
    {
      title1: "디자이너의",
      title2: "작업실 엿보기",
      imgSrc: `${ASSETS}/shiru20.jpeg`,
      value: "img-1",
    },
    {
      title1: "단독 발매",
      imgSrc: `${ASSETS}/hodu09.jpeg`,
      value: "img-2",
    },
    {
      title1: "주말의 룩",
      title2: "미리 보기",
      imgSrc: `${ASSETS}/shiru21.jpeg`,
      value: "img-3",
    },
    {
      imgSrc: `${ASSETS}/hodu10.jpeg`,
      value: "img-4",
    },
  ],
  collectionTitle: "지금 주목할 컬렉션",
  collections: [
    {
      subTitle: "오르브",
      title1: "어디에도 없는",
      title2: "단독 니트",
      imgSrc: `${ASSETS}/shiru16.jpeg`,
      value: "col-1",
    },
    {
      subTitle: "미드나잇무브",
      title1: "가을 셋업",
      imgSrc: `${ASSETS}/hodu11.jpeg`,
      value: "col-2",
    },
    {
      title1: "디자이너 슈즈",
      title2: "단독 선오픈",
      imgSrc: `${ASSETS}/shiru01.jpeg`,
      value: "col-3",
    },
    {
      subTitle: "페일블루룸",
      title1: "블루 셔츠 컬렉션",
      imgSrc: `${ASSETS}/hodu03.jpeg`,
      value: "col-4",
    },
  ],
};
