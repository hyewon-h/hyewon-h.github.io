import { Project } from "./types";
import { lnbBrand, lnbCategories, lnbServices } from "./lnb";
import { specialtyData } from "./specialty";

const ASSETS = `${process.env.PUBLIC_URL}/assets/images`;

// 회사 작업은 workProjects.ts 참고
export const projects: Project[] = [
  {
    id: 1,
    title: "메인 비주얼 배너",
    description:
      "이미지와 영상을 함께 구성하고, 영상 재생 상태에 따라 자동 슬라이드 동작을 제어하는 메인 배너",
    tags: ["Autoplay", "Video"],
    thumbnailUrl: `${ASSETS}/thumbnails/main-visual.svg`,
    thumbnailUrlMobile: `${ASSETS}/thumbnails/main-visual-mobile.svg`,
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
    title: "쇼케이스 배너",
    description:
      "배너 안에 상품 목록을 중첩해서 보여주고, 상품을 넘기는 동안에는 배너가 함께 넘어가지 않도록 만든 쇼케이스 배너",
    tags: ["Nested", "Lock"],
    thumbnailUrl: `${ASSETS}/thumbnails/showcase-banner.svg`,
    thumbnailUrlMobile: `${ASSETS}/thumbnails/showcase-banner-mobile.svg`,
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
    id: 3,
    title: "커머스 필터 모달",
    description:
      "카테고리·색상·가격·혜택·브랜드 조건을 한 화면에서 선택하고, 선택 조건과 결과 수를 함께 확인할 수 있는 필터 UI",
    tags: ["Filter", "Slider"],
    thumbnailUrl: `${ASSETS}/thumbnails/filter-modal.svg`,
    thumbnailUrlMobile: `${ASSETS}/thumbnails/filter-modal-mobile.svg`,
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
    title: "상품 카드",
    description:
      "정가만 입력하면 할인율을 자동으로 계산해서 보여주고, 품절이나 찜 상태에 따라 카드 표시가 달라지는 상품 카드",
    tags: ["Like", "Rating"],
    thumbnailUrl: `${ASSETS}/thumbnails/product-card.svg`,
    componentName: "ProductItem",
    codeSnippet: `const hasDiscount = !!originPrice && originPrice > price;
const discountRate = hasDiscount
  ? Math.round(((originPrice - price) / originPrice) * 100)
  : 0;

<LikeBtn
  active={liked}
  onClick={(e) => {
    e.stopPropagation(); // 카드 클릭으로 번지지 않게
    onToggleLike();
  }}
/>`,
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
    id: 5,
    title: "퀵메뉴 2줄 연동 스크롤",
    description:
      "두 줄의 가로 메뉴가 함께 스크롤되도록 연결하고, 두 줄의 길이 차이가 크면 서로 밀리지 않도록 보정한 퀵메뉴",
    tags: ["Dual Row", "Sync"],
    thumbnailUrl: `${ASSETS}/thumbnails/quickmenu.svg`,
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
    title: "카드형 배너 스와이퍼",
    description:
      "모바일에서는 카드가 겹치듯 넘어가고, 데스크톱에서는 화면 폭에 맞춰 카드 개수가 달라지는 배너 스와이퍼",
    tags: ["Stack", "Flex"],
    thumbnailUrl: `${ASSETS}/thumbnails/card-banner-mobile.svg`,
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
    id: 7,
    title: "상품 옵션 셀렉트",
    description:
      "옵션마다 배송 예정일과 추가 금액을 함께 보여주고, 품절 옵션은 재입고 알림 신청으로 이어지는 상품 옵션 셀렉트",
    tags: ["Select", "Restock"],
    thumbnailUrl: `${ASSETS}/thumbnails/product-option-select.svg`,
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
    id: 8,
    title: "GNB 검색창",
    description:
      "최근 검색어와 인기 검색어를 함께 보여주고, 바깥을 클릭하면 자동으로 닫히는 검색창",
    tags: ["Outside", "Recent"],
    thumbnailUrl: `${ASSETS}/thumbnails/gnb-search.svg`,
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
    id: 9,
    title: "가로 스크롤 카테고리 메뉴",
    description:
      "가로 영역을 넘어가는 메뉴를 감지해, 콘텐츠가 많을 때만 전체 메뉴를 펼칠 수 있도록 구현",
    tags: ["Resize", "Overflow"],
    thumbnailUrl: `${ASSETS}/thumbnails/category-menu.svg`,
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
    id: 10,
    title: "해시태그 하이라이트 에디터",
    description:
      "입력하는 동안 해시태그만 실시간으로 강조해서 보여주고, 공백을 제외한 글자수로 길이를 제한하는 에디터",
    tags: ["Hashtag", "Synced"],
    thumbnailUrl: `${ASSETS}/thumbnails/hashtag-editor.svg`,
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
    id: 11,
    title: "토스트 알림",
    description:
      "화면 어디서든 호출해서 띄울 수 있고, 성공·실패·안내 같은 상태에 따라 다르게 표시되는 토스트 알림",
    tags: ["Store", "Imperative"],
    thumbnailUrl: `${ASSETS}/thumbnails/toast.svg`,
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
  {
    id: 12,
    title: "PC 드래그 가로 스크롤",
    description:
      "마우스로 눌러 끌면 가로로 스크롤되고, 짧게 누르고 뗀 클릭은 그대로 클릭으로 동작하도록 구분한 스크롤",
    tags: ["Drag", "Click/Drag"],
    thumbnailUrl: `${ASSETS}/thumbnails/draggable-scroll.svg`,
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
    title: "가로 스크롤 2줄 그리드",
    description:
      "아이템을 2줄로 나눠 배치하고, 화면에 다 담기지 않는 만큼은 가로로 스크롤해서 볼 수 있는 그리드",
    tags: ["Snap", "2-Row"],
    thumbnailUrl: `${ASSETS}/thumbnails/scroll-grid-mobile.svg`,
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
    id: 14,
    title: "카테고리 LNB",
    description:
      "2depth 스크롤에 맞춰 1depth가 따라오는 카테고리 탭과, 초성으로 브랜드를 찾는 브랜드 탭으로 구성된 모바일 LNB",
    tags: ["Scroll Spy", "Chosung"],
    thumbnailUrl: `${ASSETS}/thumbnails/lnb-mobile.svg`,
    componentName: "LnbTemplate",
    codeSnippet: `// 우측 2depth 스크롤 위치에 따라 좌측 1depth 활성 항목 동기화
const onScroll = () => {
  if (isScrollingByClick.current) return; // 1depth 클릭으로 이동 중에는 감지 중단

  const { scrollTop, clientHeight, scrollHeight } = scrollEl;

  // 바닥 도달 시 마지막 카테고리 활성 (뒤쪽 섹션은 기준선까지 못 올라옴)
  if (scrollTop + clientHeight >= scrollHeight - BOTTOM_TOLERANCE) {
    setActiveValue(lastCategory.value);
    return;
  }

  // 섹션 상단이 기준선(스크롤 영역 상단 30% 지점)을 넘으면 활성 처리
  const lineIndex = getSectionIndexAt(scrollTop + clientHeight * 0.3);

  // 단, 상단에 붙은 섹션은 유지하고 이후에도 바로 다음 섹션까지만
  // (기준선보다 짧은 섹션을 건너뛰지 않도록)
  const topIndex = getSectionIndexAt(scrollTop + TOP_TOLERANCE);
  const isTopAligned = sectionTop(topIndex) >= scrollTop - TOP_TOLERANCE;
  const maxIndex = isTopAligned ? topIndex : topIndex + 1;

  setActiveValue(categories[Math.min(lineIndex, maxIndex)].value);
};

// 클릭 이동 후에는 사용자가 직접 조작할 때 감지 재개
["wheel", "touchstart", "pointerdown", "keydown"].forEach((event) =>
  scrollEl.addEventListener(event, releaseClickScroll, { passive: true }),
);

// 브랜드 탭: 초성 검색 정규식 (예: "ㅎㄱ", "한ㄱ" → "한글")
// 초성 글자는 그 초성으로 시작하는 완성형 음절 범위(588자)까지 함께 매칭
const getHangulSearchRegex = (query) => {
  const pattern = Array.from(query)
    .map((char) => {
      const choIdx = CHOSUNG_LIST.indexOf(char);
      if (choIdx === -1) return escapeRegExp(char);

      const start = (0xac00 + choIdx * 588).toString(16);
      const end = (0xac00 + choIdx * 588 + 587).toString(16);
      return \`[\${char}\\\\u\${start}-\\\\u\${end}]\`;
    })
    .join("");

  return new RegExp(pattern, "i");
};`,
    detail: {
      type: "lnb",
      services: lnbServices,
      categories: lnbCategories,
      brand: lnbBrand,
    },
  },
  {
    id: 15,
    title: "브랜드 탭 스티키",
    description:
      "탭 텍스트가 내비 아래에 닿으면 축약형으로 고정되고, 브랜드별 인터뷰 유무에 따라 고정 해제 지점이 달라지는 디자이너 브랜드관 브랜드 탭",
    tags: ["Sticky", "rAF"],
    thumbnailUrl: `${ASSETS}/thumbnails/specialty-mobile.svg`,
    componentName: "SpecialtyTemplate",
    codeSnippet: `// 브랜드 탭 스티키: 시작은 탭 텍스트 상단이 내비 하단에 닿을 때,
// 해제는 유지 구간(인터뷰, 없으면 하이라이트 영역) 하단이 내비 하단을 지날 때
const handleScroll = () => {
  // 스티키 시 탭이 흐름에서 빠지므로 평상시 측정값을 기억
  if (!wrap.classList.contains("is-sticky")) {
    brandListHeight = wrap.offsetHeight;
    tabTextOffset = tabText.getBoundingClientRect().top - wrap.getBoundingClientRect().top;
  }

  const naviBottom = navi.getBoundingClientRect().bottom;
  const stickyEnd = interview ?? highlight;
  const reached = wrap.getBoundingClientRect().top + tabTextOffset <= naviBottom;
  const passed = stickyEnd.getBoundingClientRect().bottom <= naviBottom;
  const willBeSticky = reached && !passed;
  if (willBeSticky === wrap.classList.contains("is-sticky")) return;

  // 축약형(텍스트만) 전환으로 탭 폭이 바뀌므로 전환 전 간격·스크롤 위치를 먼저 확보
  const pitchBefore = items[1].offsetLeft - items[0].offsetLeft;
  const scrollLeftBefore = list.scrollLeft;
  const maxBefore = list.scrollWidth - list.clientWidth;

  wrap.style.height = willBeSticky ? \`\${brandListHeight}px\` : ""; // 자리 유지
  wrap.classList.toggle("is-sticky", willBeSticky); // 리렌더 없이 클래스만 토글

  // 전환 전후로 같은 탭이 보이도록 가로 스크롤 비례 보정 (끝에 있었으면 끝 유지)
  const pitchAfter = items[1].offsetLeft - items[0].offsetLeft;
  list.scrollLeft =
    scrollLeftBefore >= maxBefore - 1
      ? list.scrollWidth - list.clientWidth
      : (scrollLeftBefore - padLeft) * (pitchAfter / pitchBefore) + padLeft;
};

// 스크롤마다 rect를 재면 리플로우가 몰리므로 프레임당 한 번으로 묶음
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    handleScroll();
    ticking = false;
  });
};`,
    detail: {
      type: "specialty",
      specialty: specialtyData,
    },
  },
];
