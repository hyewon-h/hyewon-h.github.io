import { Project } from "./types";

const ASSETS = `${process.env.PUBLIC_URL}/assets/images`;

// 프로젝트 카드 썸네일: 실제 캡쳐 이미지로 교체 전까지 사용하는 임시 더미
const THUMBNAIL_PLACEHOLDER = `${ASSETS}/thumbnail-placeholder.svg`;

// 회사 작업은 workProjects.ts 참고
export const projects: Project[] = [
  {
    id: 1,
    title: "메인 비주얼 배너",
    description:
      "이미지·영상 슬라이드를 함께 지원하는 메인 비주얼 배너입니다. 타이틀/설명 텍스트와 슬라이드를 조합해 랜딩 상단에 사용합니다.",
    tags: ["Swiper", "Video Slide"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "MainVisualBnrList",
    codeSnippet: `function chkVideo(swiperInst) {
  initVideo();
  const activeSlide = swiperInst.slides[swiperInst.activeIndex];
  activeSlideVideoRef.current =
    activeSlide?.getElementsByTagName("video")[0] ?? null;

  if (activeSlideVideoRef.current) {
    // 영상 슬라이드는 오토플레이를 멈추고, 영상 재생 우선
    swiperInst.autoplay.stop();
    activeSlideVideoRef.current.play().catch(() => {});
    activeSlideVideoRef.current.addEventListener("ended", endedVideo);
  } else {
    autoPlay(swiperInst);
  }
}

// 영상이 끝나면 다음 슬라이드로 넘기고, 오토플레이 재개
function endedVideo() {
  swiper.slideNext(300);
  autoPlay(swiper);
  initVideo();
}`,
    detail: {
      type: "mainVisual",
      title: "메인 비주얼 타이틀",
      desc: "메인 비주얼 설명",
      slides: [
        { imgSrc: `${ASSETS}/shiru01.jpeg`, value: "배너1" },
        { imgSrc: `${ASSETS}/shiru02.jpeg`, value: "배너2" },
        { videoSrc: `${ASSETS}/video01.mp4`, value: "배너3" },
        { imgSrc: `${ASSETS}/shiru03.jpeg`, value: "배너4" },
        { imgSrc: `${ASSETS}/shiru04.jpeg`, value: "배너5" },
        { videoSrc: `${ASSETS}/video02.mp4`, value: "배너6" },
      ],
    },
  },
  {
    id: 2,
    title: "카드형 배너 스와이퍼",
    description:
      "이미지·영상 카드를 가로로 넘겨보는 스와이퍼입니다. 데스크톱/모바일에서 노출 개수가 반응형으로 달라집니다.",
    tags: ["Swiper", "Responsive Slide"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "CardBannerSwiperType",
    codeSnippet: `// 모바일: creative 효과로 카드가 겹쳐지듯 넘어가고, 5개 초과면 무한 루프
const paramMo = {
  autoplay: autoPlayEnabled ? { delay: 3000, disableOnInteraction: false } : false,
  effect: "creative",
  creativeEffect: {
    prev: { translate: ["-117%", 0, 0], shadow: true },
    next: { translate: [0, 0, -40], rotate: [0, 0, -7], shadow: true },
  },
  virtual: items.length > 5,
};

// 데스크톱: 폭에 맞춰 슬라이드 개수가 유동적으로 바뀌고, 마우스 오버 시 자동재생 정지
const paramPc = {
  autoplay: { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
  spaceBetween: 18,
  slidesPerView: "auto",
};`,
    detail: {
      type: "cardBanner",
      items: [
        {
          imgSrc: `${ASSETS}/shiru06.jpeg`,
          title1: "카드 타이틀 1",
          subTitle: "서브 타이틀 1",
        },
        {
          imgSrc: `${ASSETS}/shiru07.jpeg`,
          title1: "카드 타이틀 2",
          subTitle: "서브 타이틀 2",
        },
        {
          videoSrc: `${ASSETS}/video01.mp4`,
          title1: "카드 타이틀 3",
          subTitle: "서브 타이틀 3",
        },
        {
          imgSrc: `${ASSETS}/shiru08.jpeg`,
          title1: "카드 타이틀 4",
          subTitle: "서브 타이틀 4",
        },
        {
          imgSrc: `${ASSETS}/shiru09.jpeg`,
          title1: "카드 타이틀 5",
          subTitle: "서브 타이틀 5",
        },
        {
          videoSrc: `${ASSETS}/video02.mp4`,
          title1: "카드 타이틀 6",
          subTitle: "서브 타이틀 6",
        },
      ],
    },
  },
  {
    id: 3,
    title: "커머스 필터 모달",
    description:
      "카테고리·컬러·가격(듀얼 레인지 슬라이더)·혜택·브랜드를 탭으로 묶은 필터 모달입니다. 선택 항목은 칩으로 노출되고 개별 삭제·전체 리셋, 실시간 결과 개수 계산을 지원합니다.",
    tags: ["Filter Modal", "Dual Range Slider"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "RangeSlider",
    codeSnippet: `const toPercent = (v) => ((v - min) / (max - min)) * 100;

// 최소값 thumb: 최대값보다 gap 이상 넘지 않도록 클램프
const handleLow = (e) => {
  const next = Math.min(Number(e.target.value), high - gap);
  onChange([Math.max(min, next), high]);
};

// 최대값 thumb: 최소값보다 gap 이상 낮아지지 않도록 클램프
const handleHigh = (e) => {
  const next = Math.max(Number(e.target.value), low + gap);
  onChange([low, Math.min(max, next)]);
};`,
    detail: {
      type: "filterModal",
    },
  },
  {
    id: 4,
    title: "쇼케이스 배너 리스트",
    description:
      "배너 슬라이드 안에 상품 캐러셀이 중첩된 구조입니다. 배너가 전환되면 활성화된 슬라이드의 상품 스와이퍼만 자동재생되고, 상품을 넘기는 동안엔 부모 배너 스와이프가 잠깁니다.",
    tags: ["Swiper", "Nested Carousel"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "ShowcaseBannerList",
    codeSnippet: `// 자식(상품 스와이퍼) 조작 중에는 부모 배너 스와이프 잠금
const preventSwipe = (enable) => {
  if (swiperRef.current) {
    swiperRef.current.allowTouchMove = !enable;
  }
};

// 배너가 전환되면 활성 인덱스를 갱신하고, 자식 스와이퍼를 초기 위치로 리셋
const handleSlideChange = (swiper) => {
  setActiveIndex(swiper.realIndex);
  setShouldResetChild((prev) => prev + 1);
};`,
    detail: {
      type: "showcaseBanner",
      banners: [
        {
          title: "배너 타이틀 1",
          bannerImgSrc: [
            `${ASSETS}/shiru05.jpeg`,
            `${ASSETS}/shiru06.jpeg`,
            `${ASSETS}/shiru07.jpeg`,
          ],
          products: [`${ASSETS}/hodu01.jpeg`, `${ASSETS}/hodu02.jpeg`],
        },
        {
          title: "배너 타이틀 2",
          bannerImgSrc: [`${ASSETS}/shiru08.jpeg`, `${ASSETS}/shiru09.jpeg`],
          products: [
            `${ASSETS}/hodu03.jpeg`,
            `${ASSETS}/hodu04.jpeg`,
            `${ASSETS}/hodu05.jpeg`,
          ],
        },
        {
          title: "배너 타이틀 3",
          bannerImgSrc: [`${ASSETS}/shiru10.jpeg`],
          products: [`${ASSETS}/hodu06.jpeg`, `${ASSETS}/hodu07.jpeg`],
        },
      ],
    },
  },
  {
    id: 5,
    title: "퀵메뉴 2줄 연동 스크롤",
    description:
      "두 줄의 가로 스크롤 메뉴가 Swiper Controller로 연동되어 함께 움직입니다. 두 줄의 콘텐츠 길이 차이가 일정 이상이면 저항값을 낮춰 스크롤이 서로 밀리지 않게 보정합니다.",
    tags: ["Swiper", "Sync Scroll"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "QuickMenuBar",
    codeSnippet: `// 두 줄의 콘텐츠 길이 차이가 100px 이상이면 저항값을 낮춰(0.02) 서로 밀리지 않게 보정
const checkLengthDifference = () => {
  const width1 = calculateTotalWidth(swiperItem1);
  const width2 = calculateTotalWidth(swiperItem2);
  setShouldDampen(Math.abs(width1 - width2) >= 100);
};

<Swiper
  modules={[FreeMode, Controller]}
  freeMode
  controller={{ control: swiperItem2 }}
  resistanceRatio={shouldDampen ? 0.02 : 0.1}
/>`,
    detail: {
      type: "quickMenu",
      row1: [
        { text: "전체", imgSrc: `${ASSETS}/hodu01.jpeg` },
        { text: "신상품", imgSrc: `${ASSETS}/hodu02.jpeg` },
        { text: "베스트", imgSrc: `${ASSETS}/hodu03.jpeg` },
        { text: "위클리 특가", imgSrc: `${ASSETS}/hodu04.jpeg`, isAd: true },
        { text: "브랜드관", imgSrc: `${ASSETS}/hodu05.jpeg` },
        { text: "아울렛", imgSrc: `${ASSETS}/hodu06.jpeg` },
      ],
      row2: [
        { text: "쿠폰", imgSrc: `${ASSETS}/hodu01.jpeg`, isAd: true },
        { text: "기획전" },
        { text: "이벤트" },
        { text: "럭키드로우" },
        { text: "선물하기" },
        { text: "매거진" },
        { text: "고객센터" },
      ],
    },
  },
  {
    id: 6,
    title: "상품 카드 인터랙션 세트",
    description:
      "찜 토글, 품절 태그, 할인율 자동 계산 뱃지를 갖춘 상품 카드에 별점(0.5 단위)과 수량 조절 스텝퍼를 더한 PDP형 인터랙션 모음입니다.",
    tags: ["Like Toggle", "Rating & Stepper"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "ProductItem",
    codeSnippet: `const hasDiscount = !!originPrice && originPrice > price;
const discountRate = hasDiscount
  ? Math.round(((originPrice - price) / originPrice) * 100)
  : 0;

<button
  className={classNameBind(["btn-like", liked ? "liked" : ""])}
  aria-pressed={liked}
  onClick={() => onToggleLike()}
>
  <IconHeart />
</button>`,
    detail: {
      type: "productShowcase",
      items: [
        {
          imgSrc: `${ASSETS}/hodu01.jpeg`,
          brand: "SHIRU",
          name: "오버핏 데일리 니트",
          price: 49000,
          originPrice: 89000,
          isNew: true,
        },
        {
          imgSrc: `${ASSETS}/hodu02.jpeg`,
          brand: "HODU",
          name: "광고 상품 예시",
          price: 29000,
          isAd: true,
        },
        {
          imgSrc: `${ASSETS}/hodu03.jpeg`,
          brand: "SHIRU",
          name: "품절된 인기 상품",
          price: 59000,
          originPrice: 79000,
          soldOut: true,
        },
      ],
    },
  },
  {
    id: 7,
    title: "가로 스크롤 2줄 그리드",
    description:
      "아이템을 2줄로 나눠 배치하는 가로 스크롤 스냅 컴포넌트입니다. perView·gap·rowGap·offsetLR을 조절해 다양한 그리드 밀도를 만들 수 있습니다.",
    tags: ["Scroll Snap", "2-Row Grid"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "ItemsScrollBar",
    codeSnippet: `// 아이템 배열을 줄 수(line)만큼 균등한 청크로 나눠, 각 줄을 가로 스크롤 그룹으로 묶음
const chunkArray = (children, size) => {
  const array = React.Children.toArray(children);
  if (array.length <= size) return [array];

  const remainder = array.length % size;
  const chunked = [];
  let start = 0;

  for (let i = 0; i < size; i++) {
    const end = start + Math.floor(array.length / size) + (i < remainder ? 1 : 0);
    chunked.push(array.slice(start, end));
    start = end;
  }
  return chunked;
};`,
    detail: {
      type: "itemsScrollBar",
      items: Array.from({ length: 10 }, (_, i) => `Item ${i + 1}`),
    },
  },
  {
    id: 8,
    title: "옵션 선택 커스텀 셀렉트",
    description:
      "배송 예정일, 추가 금액, 품절 옵션의 재입고 알림 신청 버튼까지 옵션별 부가 정보를 노출하는 커스텀 셀렉트입니다.",
    tags: ["Custom Select", "Restock Alert"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "CustomSelect",
    codeSnippet: `// 바깥 클릭 시 옵션 목록 닫기
useEffect(() => {
  function handleClickOutside(e) {
    if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
      setOpen(false);
    }
  }
  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);

const handleSelect = (opt) => {
  onChange(opt.optionvalue ?? opt.value);
  setOpen(false);
};`,
    detail: {
      type: "customSelect",
      price: 39000,
      options: [
        {
          value: "1",
          label: "색상/사이즈 선택1",
          optionvalue: "색상/사이즈 선택1",
        },
        {
          value: "2",
          label: "색상/사이즈 선택2",
          optionvalue: "색상/사이즈 선택2",
          deliveryDate: "내일 도착",
          surcharge: "+2,000원",
          restockBtn: true,
          restockUrl: "#",
        },
        {
          value: "3",
          label: "품절 옵션",
          optionvalue: "품절 옵션",
          disabled: true,
        },
      ],
    },
  },
  {
    id: 9,
    title: "GNB 검색창",
    description:
      "최근/인기 검색어를 보여주는 PC 검색창입니다. 바깥을 클릭하면 자동으로 닫히고, 검색한 단어는 중복 제거 후 최신순으로 최대 10개까지 유지됩니다.",
    tags: ["Click Outside", "Recent/Popular"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "GnbSearch",
    codeSnippet: `// 바깥 클릭 시 드롭다운 닫기 (공통 훅으로 분리)
useClickOutside(wrapRef, () => setOpen(false));

// 최근 검색어에 추가: 중복 제거 후 맨 앞으로, 최대 10개까지만 유지
const addRecent = (word) => {
  setRecent((prev) => [word, ...prev.filter((w) => w !== word)].slice(0, MAX_RECENT));
};`,
    detail: {
      type: "gnbSearch",
    },
  },
  {
    id: 10,
    title: "가로 메뉴 + 펼침 버튼",
    description:
      "가로 스크롤 카테고리 메뉴입니다. ResizeObserver로 콘텐츠가 넘치는지 감지해서 넘칠 때만 펼침 버튼을 노출하고, 펼치면 전체 목록이 그리드로 펼쳐집니다.",
    tags: ["ResizeObserver", "Overflow Detect"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "CategoryMenuBar",
    codeSnippet: `// 메뉴 폭이 컨테이너보다 넓어지면(스크롤 발생) 펼침 버튼 노출
const checkOverflow = () => {
  const swiperEl = root.querySelector(".swiper");
  const wrapperEl = root.querySelector(".swiper-wrapper");
  setIsOverflow(swiperEl.clientWidth < wrapperEl.scrollWidth);
};

// 리사이즈에도 실시간으로 다시 계산
const resizeObserver = new ResizeObserver(() => checkOverflow());
resizeObserver.observe(swiperEl);`,
    detail: {
      type: "categoryMenu",
      items: [
        "전체",
        "아우터",
        "니트",
        "티셔츠",
        "원피스",
        "팬츠",
        "스커트",
        "가방",
        "슈즈",
        "액세서리",
        "주얼리",
        "언더웨어",
        "라이프",
        "뷰티",
      ],
    },
  },
  {
    id: 11,
    title: "해시태그 하이라이트 에디터",
    description:
      "입력한 해시태그를 실시간으로 하이라이트하는 텍스트 에디터입니다. 투명한 textarea 아래 하이라이트 레이어를 겹쳐 스크롤을 동기화하고, 공백을 제외한 글자수를 제한합니다.",
    tags: ["Hashtag Highlight", "Synced Overlay"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "TextEditor",
    codeSnippet: `// 해시태그(#로 시작하는 단어)만 찾아 span으로 감싸 하이라이트
const regex = /(^|\\s)(#[^\\s#]+(?:[^\\s]+)*)/g;
result += \`<span class="hashtag">\${hashtag}</span>\`;

// textarea를 투명하게 만들고, 아래 하이라이트 레이어의 스크롤 위치를 동기화
const handleScroll = () => {
  highlightLayerRef.current.style.top = \`-\${textareaRef.current.scrollTop}px\`;
};`,
    detail: {
      type: "textEditor",
      placeholder: "해시태그를 입력해 보세요 (예: #오늘의코디)",
    },
  },
  {
    id: 12,
    title: "PC 드래그 가로 스크롤",
    description:
      "PC에서 마우스로 끌어 가로 스크롤하는 래퍼입니다. 드래그 이동 거리가 임계값을 넘어야 드래그로 판정해, 살짝 눌렀다 떼는 클릭 동작과 구분합니다.",
    tags: ["Drag to Scroll", "Click/Drag 구분"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "DraggableScroller",
    codeSnippet: `// 이동 거리가 threshold를 넘어야 드래그로 판정 (그 전엔 클릭으로 인식)
const DRAG_THRESHOLD_PX = 10;

const handleMouseMove = (e) => {
  const movedX = Math.abs(e.clientX - startPosRef.current.x);
  const movedY = Math.abs(e.clientY - startPosRef.current.y);
  if (movedX > DRAG_THRESHOLD_PX || movedY > DRAG_THRESHOLD_PX) {
    ref.current.classList.add("dragging"); // 드래그 중엔 클릭 이벤트 무시
  }
};`,
    detail: {
      type: "draggableScroll",
      items: Array.from({ length: 10 }, (_, i) => `Item ${i + 1}`),
    },
  },
  {
    id: 13,
    title: "전역 토스트 알림",
    description:
      "Provider 없이 어디서든 바로 호출할 수 있는 토스트입니다. 최초 호출 시 body에 별도 root를 마운트하고, useSyncExternalStore로 모듈 스코프 상태를 구독합니다.",
    tags: ["useSyncExternalStore", "Imperative UI"],
    thumbnailUrl: THUMBNAIL_PLACEHOLDER,
    componentName: "Toast",
    codeSnippet: `// 모듈 스코프 상태를 useSyncExternalStore로 구독
let toasts = [];
const listeners = new Set();

export const showToast = (message, options) => {
  toasts = [...toasts, { id: ++idSeed, message, ...options }];
  ensureMounted(); // 최초 호출 시에만 body에 root 생성
  listeners.forEach((listener) => listener());
};`,
    detail: {
      type: "toast",
    },
  },
];
