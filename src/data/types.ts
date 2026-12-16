// Profile
export interface Profile {
  name: string;
  nameEn: string;
  role: string;
  tagline: string;
  description: string;
  avatar: string;
  tel: string;
  email: string;
  github: string;
}

// Skills
export interface Skill {
  name: string;
  description: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

// Projects
export interface ProjectBannerSlide {
  imgSrc?: string;
  videoSrc?: string;
  value?: string;
}

export interface ProjectCardBannerItem {
  imgSrc?: string;
  videoSrc?: string;
  title1?: string;
  subTitle?: string;
}

export interface ProjectShowcaseBanner {
  title: string;
  bannerImgSrc: string[];
  products: string[];
}

export interface ProjectQuickMenuItem {
  text: string;
  imgSrc?: string;
  isAd?: boolean;
}

export interface ProjectShowcaseProduct {
  imgSrc: string;
  brand?: string;
  name: string;
  price: number;
  originPrice?: number;
  isNew?: boolean;
  isAd?: boolean;
  soldOut?: boolean;
}

export interface ProjectCustomSelectOption {
  value: string;
  label: string;
  optionvalue?: string;
  disabled?: boolean;
  deliveryDate?: string;
  surcharge?: string;
  restockBtn?: boolean;
  restockUrl?: string;
}

export interface ProjectLnbService {
  text: string;
  value: string;
  imgSrc: string;
  /** 우상단 뉴 뱃지 */
  dot?: boolean;
}

export interface ProjectLnbDepth2 {
  text: string;
  value: string;
  badgeText?: string;
}

export interface ProjectLnbTheme {
  text: string;
  value: string;
  imgSrc: string;
}

export interface ProjectLnbCategory {
  text: string;
  value: string;
  imgSrc: string;
  /** 전체보기 경로 (없으면 전체보기 비활성) */
  allPath?: string;
  /** 1depth 뉴 뱃지 */
  dot?: boolean;
  depth2: ProjectLnbDepth2[];
  /** 테마 전문관 */
  themes?: ProjectLnbTheme[];
}

export interface ProjectBrandFilter {
  text: string;
  value: string;
}

export interface ProjectSortOption {
  text: string;
  value: string;
  checked: boolean;
}

export interface ProjectBrand {
  imgSrc: string;
  brandNameKo: string;
  brandNameEn: string;
  /** 단독 등 태그 */
  tag?: string;
  /** 마이하트(찜) 여부 */
  myHeartItem: boolean;
  value: string;
}

export interface ProjectRisingBrand {
  title: string;
  titleEn: string;
  imgSrc: string;
  myHeartItem: boolean;
  value: string;
}

/** LNB 브랜드 탭 데모 데이터 */
export interface ProjectLnbBrandData {
  filters: ProjectBrandFilter[];
  sortOptions: ProjectSortOption[];
  brands: ProjectBrand[];
  risingBrands: ProjectRisingBrand[];
}

export interface ProjectSpecialtyNavi {
  title: string;
  value: string;
  tabColorType: "white" | "black";
}

export interface ProjectSpecialtyBanner {
  title: string;
  subTitle?: string;
  imgSrc: string;
  value: string;
}

export interface ProjectSpecialtyProduct {
  price: string;
  imgSrc: string;
  /** 단독 상품 */
  exclusive?: boolean;
  value: string;
}

export interface ProjectSpecialtyBrand {
  brandName: string;
  brandNameEn: string;
  /** 원형 탭 이미지 */
  emblemSrc: string;
  /** 하이라이트 카드 이미지 */
  imgSrc: string;
  desc: string;
  keywords: string[];
  /** 마이하트(찜) 여부 */
  myHeartItem: boolean;
  products: ProjectSpecialtyProduct[];
  /** 인터뷰 배너 (없으면 인터뷰 영역 미노출) */
  interview?: {
    imgSrc: string;
    title: string;
  };
  value: string;
}

export interface ProjectSpecialtyImgBanner {
  title1?: string;
  title2?: string;
  subTitle?: string;
  imgSrc: string;
  value: string;
}

/** 디자이너 브랜드관 데모 데이터 */
export interface ProjectSpecialtyData {
  pageTitle: string;
  navi: ProjectSpecialtyNavi[];
  mainBanner: {
    title: string;
    items: ProjectSpecialtyBanner[];
  };
  highlightTitle: string;
  brands: ProjectSpecialtyBrand[];
  imgBanners: ProjectSpecialtyImgBanner[];
  collectionTitle: string;
  collections: ProjectSpecialtyImgBanner[];
}

// Modal 안에 어떤 컴포넌트로 상세를 보여줄지: type으로 분기
export type ProjectDetail =
  | {
      type: "mainVisual";
      title?: string;
      desc?: string;
      slides: ProjectBannerSlide[];
    }
  | {
      type: "cardBanner";
      items: ProjectCardBannerItem[];
    }
  | {
      type: "filterModal";
    }
  | {
      type: "showcaseBanner";
      banners: ProjectShowcaseBanner[];
    }
  | {
      type: "quickMenu";
      row1: ProjectQuickMenuItem[];
      row2: ProjectQuickMenuItem[];
    }
  | {
      type: "productShowcase";
      items: ProjectShowcaseProduct[];
    }
  | {
      type: "itemsScrollBar";
      items: string[];
    }
  | {
      type: "customSelect";
      options: ProjectCustomSelectOption[];
      /** 선택 옵션 영역에서 총 금액 계산에 쓰는 상품 기본 단가 (원) */
      price?: number;
    }
  | {
      type: "gnbSearch";
    }
  | {
      type: "categoryMenu";
      items: string[];
    }
  | {
      type: "textEditor";
      placeholder?: string;
    }
  | {
      type: "draggableScroll";
      items: string[];
    }
  | {
      type: "toast";
    }
  | {
      type: "lnb";
      services: ProjectLnbService[];
      /** 노출 순서대로 정렬된 카테고리 */
      categories: ProjectLnbCategory[];
      /** 헤더 브랜드 탭 */
      brand: ProjectLnbBrandData;
    }
  | {
      type: "specialty";
      specialty: ProjectSpecialtyData;
    };

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  thumbnailUrl?: string;
  thumbnailUrlMobile?: string;
  siteUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  detail?: ProjectDetail;
  componentName: string;
  codeSnippet: string;
}

// Career
export interface Career {
  company: string;
  role: string;
  period: string;
  description: string[];
}

// Work Projects (회사 작업 - 텍스트 서술 전용)
export type WorkProjectCategory =
  | "사내 해커톤"
  | "대규모 프로젝트"
  | "주요 기능 개선"
  | "마케팅 & 광고";

export interface WorkProjectImage {
  src: string;
  alt: string;
  /** 이미지 아래 짧은 설명 */
  caption?: string;
}

export interface WorkProject {
  id: number;
  title: string;
  category: WorkProjectCategory;
  period: string;
  summary: string;
  tasks: string[];
  achievements: string[];
  tags: string[];
  siteUrl?: string;
  /** 제목 옆 수상 뱃지 (예: "1등") */
  award?: string;
  /** 화면 캡처 (모바일 세로 화면 기준) */
  images?: WorkProjectImage[];
}
