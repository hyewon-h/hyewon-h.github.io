import { WorkProject } from "./types";

const HACKATHON_IMG = `${process.env.PUBLIC_URL}/assets/images/hackathon`;

export const workProjects: WorkProject[] = [
  // ─── 사내 해커톤 ─────────────────────────────────────────────────
  {
    id: 13,
    title: "GIFT ARCHIVE: 상황별 선물 큐레이션",
    category: "사내 해커톤",
    period: "2026",
    award: "사내 해커톤 1등",
    summary:
      "3인 팀(FE·BE·UI 디자인/구현)으로 참가한 사내 해커톤에서, 실제 선물 주문·검색 데이터로 상황별 선물을 골라 주는 선물하기 서비스를 기획·디자인·화면 구현해 1등 수상",
    tasks: [
      "서비스 기획안 작성: 선물 상황 7개 분류, 상황별 전문관·메인 구좌 구성, 사용자 플로우 설계",
      "PC·모바일 메인, 상황별·랭킹 전문관, 바로 선물 레이어 화면 디자인",
      "PC·모바일 화면 구현: 코치마크, 상품 이미지 슬라이드, 칩 필터 등 인터랙션 포함",
    ],
    achievements: [
      "해커톤 결과물을 바탕으로 실서비스 적용 추진 중",
      "상품 카드의 선물 아이콘에서 상품 상세를 거치지 않고 바로 선물하는 플로우로 구매 여정 단축",
      "카테고리 → 취향 → 가격대 순으로 좁혀 보는 전문관 필터 구조 설계",
      "검색·데이터 개발자가 추출한 데이터를 그대로 반영할 수 있도록 구좌별 화면 구조 구현",
    ],
    tags: ["Hackathon", "UX 기획", "UI 디자인", "UI 구현", "PC·모바일"],
    images: [
      {
        src: `${HACKATHON_IMG}/gift-archive-01.jpg`,
        alt: "선물 상황 카드를 안내하는 코치마크 화면",
        caption: "코치마크",
      },
      {
        src: `${HACKATHON_IMG}/gift-archive-02.jpg`,
        alt: "감사·생일 등 7개 선물 상황 카드가 있는 메인 화면",
        caption: "상황 선택",
      },
      {
        src: `${HACKATHON_IMG}/gift-archive-03.jpg`,
        alt: "카테고리·취향·가격대 칩으로 상품을 좁혀 보는 감사 선물 전문관 화면",
        caption: "상황별 전문관",
      },
      {
        src: `${HACKATHON_IMG}/gift-archive-04.jpg`,
        alt: "AI 리뷰 요약과 옵션 선택이 있는 바로 선물 레이어 화면",
        caption: "바로 선물 레이어",
      },
    ],
  },


  // ─── 대규모 프로젝트 ─────────────────────────────────────────────
  {
    id: 1,
    title: "W컨셉 전사 사이트 리뉴얼",
    category: "대규모 프로젝트",
    period: "2024",
    summary:
      "W컨셉 전반의 UI/UX 및 디자인 개편에 참여하고, 주요 전시·콘텐츠 영역의 반응형 UI를 React 기반으로 구현",
    tasks: [
      "메인 페이지 퀵메뉴, WDNA, 프리쇼, 테마 섹션 UI 구현",
      "숏폼 콘텐츠 영역 및 비디오 플레이어 구현",
      "한정 특가 및 신상·세일·추천 카테고리 UI 개편",
      "오리지널 콘텐츠 페이지 및 스타일클립 등록 UI 구현",
    ],
    achievements: [
      "React·TypeScript 기반 컴포넌트 단위 UI 구현",
      "숏폼 비디오 플레이어 최적화 및 다양한 디바이스 환경 대응",
    ],
    tags: [
      "React",
      "TypeScript",
      "Styled-components",
      "반응형 UI",
      "컴포넌트 설계",
    ],
    siteUrl: "https://display.wconcept.co.kr/rn/women",
  },

  {
    id: 2,
    title: "프로모션 페이지 빌더 시스템 구축",
    category: "대규모 프로젝트",
    period: "2022 - 2025",
    summary:
      "비개발자가 컴포넌트를 조합해 프로모션 페이지를 제작할 수 있도록 컴포넌트 기반 CMS 구축",
    tasks: [
      "메인 비주얼, 내비게이션, 특가 상품, 드로우, 카운트다운, 댓글, 라이브 등 20여 개 프로모션 컴포넌트 개발",
      "W Week 및 메가 프로모션 등 다양한 프로모션 UI 구축",
      "프로모션 특성에 맞는 컴포넌트 레이아웃 및 스타일 구성",
    ],
    achievements: [
      "재사용 가능한 Component 기반 모듈 구조 설계",
      "컴포넌트 조합을 통한 다양한 프로모션 레이아웃 지원",
      "반복적으로 사용되는 UI의 컴포넌트화 및 공통화",
    ],
    tags: [
      "React",
      "TypeScript",
      "Styled-components",
      "Component Design",
      "CMS",
    ],
    siteUrl: "https://display.wconcept.co.kr/rn/promotion/112?gnbType=Y",
  },

  {
    id: 3,
    title: "MSA 전환 프로젝트",
    category: "대규모 프로젝트",
    period: "2022 - 2024",
    summary:
      "기존 모놀리식 구조를 MSA 환경으로 전환하며 Yarn Workspace 기반 모노레포와 공통 UI 컴포넌트 구조 구축",
    tasks: [
      "전문관(런치·룩북) 및 PB관 전용 서비스 UI 구축",
      "Preshow·W Label 서비스 UI 구축",
      "기획전 시스템 MSA 전환에 따른 프론트엔드 UI 개발",
    ],
    achievements: [
      "공통 UI 컴포넌트를 packages/ui로 패키지화",
      "Yarn Workspace 기반 모노레포 구조에서 공통 패키지 관리",
      "서비스 간 공통 UI 재사용을 위한 컴포넌트 구조 구축",
      "마이크로 프론트엔드 패턴을 고려한 서비스 구조 적용",
    ],
    tags: [
      "React",
      "TypeScript",
      "Styled-components",
      "Yarn Workspace",
      "Monorepo",
      "MSA",
    ],
  },

  {
    id: 4,
    title: "PIN (파트너 관리 시스템) 리뉴얼",
    category: "대규모 프로젝트",
    period: "2022, 2025",
    summary:
      "입점 셀러를 위한 파트너 관리 시스템을 개편하고 판매 데이터 및 운영 기능을 제공하는 관리자 UI 구축",
    tasks: [
      "홈 메인 대시보드 및 판매 데이터 화면 구현",
      "공지사항 시스템 UI 구축",
      "매출업 광고 페이지 구현",
      "셀러 할인 지원 관리 기능 UI 구현",
    ],
    achievements: [
      "Chart.js 기반 데이터 시각화 UI 구현",
      "테이블·폼 중심의 관리자 화면 구성",
      "반응형 레이아웃 및 접근성을 고려한 UI 구현",
    ],
    tags: ["Chart.js", "Dashboard", "Admin UI", "Responsive"],
  },

  // ─── 주요 기능 개선 ──────────────────────────────────────────────
  {
    id: 5,
    title: "결제 시스템 고도화",
    category: "주요 기능 개선",
    period: "2022 - 2023",
    summary:
      "SSGPAY·스마일페이·W페이 등 외부 간편결제 서비스 연동 화면과 카드사 즉시할인 프로모션 UI 개발",
    tasks: [
      "SSGPAY·스마일페이 등 외부 간편결제 서비스 연동 UI 구현",
      "W페이 간편결제 UI 구현",
      "카드사 즉시할인 프로모션 UI 구현",
      "결제 수단별 UI 및 사용자 흐름 개선",
    ],
    achievements: [
      "결제 진행·완료·실패·로딩 등 상태별 UI 처리",
      "결제 수단별 조건에 따른 UI 구성",
    ],
    tags: ["간편결제 UI", "결제 UX", "상태별 UI"],
  },

  {
    id: 6,
    title: "내비게이션 시스템 개선",
    category: "주요 기능 개선",
    period: "2024",
    summary:
      "GNB 메뉴 구조를 개편하고 고정형 헤더 및 드롭다운 기반 내비게이션 UI 개선",
    tasks: [
      "GNB 메뉴 구조 개편",
      "고정형 액션바 및 헤더 UI 구현",
      "메가 메뉴 및 드롭다운 UI 개선",
    ],
    achievements: [
      "position: sticky를 활용한 고정형 헤더 구현",
      "Intersection Observer를 활용한 스크롤 기반 메뉴 활성화",
      "모바일 환경을 고려한 내비게이션 UI 최적화",
      "OS 및 브라우저 환경에 따른 UI 차이 대응",
    ],
    tags: ["GNB", "Mega Menu", "Sticky", "Intersection Observer"],
  },

  {
    id: 7,
    title: "카테고리 시스템 개편",
    category: "주요 기능 개선",
    period: "2022 - 2023",
    summary:
      "상품 탐색 과정의 카테고리 및 필터 UI를 개편하고 PC·모바일 환경에 맞는 필터 인터페이스 구현",
    tasks: [
      "카테고리 분류 및 정렬 UI 구현",
      "가격·브랜드·컬러·상품정보 등 다중 필터 UI 구현",
      "PC·모바일 환경에 맞춘 필터 인터페이스 구현",
    ],
    achievements: [
      "필터 상태에 따른 UI 처리",
      "PC 사이드바 및 모바일 바텀시트 형태의 필터 UI 구현",
      "URL 상태와 연계되는 필터 UI 구현",
    ],
    tags: ["Filter UI", "Bottom Sheet", "Responsive", "URL State"],
  },

  {
    id: 8,
    title: "상품 상세 리뷰 시스템 개선",
    category: "주요 기능 개선",
    period: "2022 - 2023",
    summary:
      "상품 상세 페이지의 리뷰 콘텐츠 및 작성 UI를 개편하고 이미지·동영상 리뷰 기능 구현",
    tasks: [
      "이미지·동영상 리뷰 갤러리 구현",
      "리뷰 좋아요 및 신고 기능 UI 구현",
      "리뷰 작성 폼 및 평균 리뷰 UI 개선",
    ],
    achievements: [
      "리뷰 작성 폼 유효성 검사 UI 구현",
      "별점 및 평균 리뷰 UI 구현",
      "이미지·동영상 콘텐츠를 위한 갤러리 및 모달 UI 구현",
    ],
    tags: ["Review", "Form", "Modal", "Media Gallery"],
  },

  {
    id: 9,
    title: "선물하기 기능 개선",
    category: "주요 기능 개선",
    period: "2022 - 2023 / 2026",
    summary:
      "선물하기 프로세스를 개선하고 선물 메시지 작성 및 수령 페이지 UI 구현",
    tasks: [
      "선물하기 프로세스 UI 개선",
      "선물 메시지 작성 폼 구현",
      "선물 수령 페이지 구현",
    ],
    achievements: [
      "선물하기 단계별 페이지 UI 구현",
      "화면 크기에 따른 메시지 입력 영역 대응",
      "줄 수 제한을 고려한 반응형 메시지 카드 구현",
    ],
    tags: ["Gift", "Form", "Responsive UI"],
  },

  // ─── 마케팅 & 광고 ───────────────────────────────────────────────
  {
    id: 10,
    title: "CPC 광고 지면 확대",
    category: "마케팅 & 광고",
    period: "2024",
    summary:
      "메인·세일·신상·상품 상세 등 주요 페이지에 CPC 광고 지면을 추가하고 반응형 광고 UI 구현",
    tasks: [
      "메인·세일·신상·상품 상세 페이지 광고 슬롯 추가",
      "페이지 및 디바이스별 광고 배너 UI 구현",
    ],
    achievements: [
      "다양한 광고 상품 및 배너 사이즈에 대응하는 반응형 UI 구현",
      "기존 페이지 레이아웃을 고려한 광고 영역 확장",
    ],
    tags: ["CPC", "Ad Slot", "Responsive Banner"],
  },

  {
    id: 11,
    title: "CRM 멤버십 이벤트 시스템",
    category: "마케팅 & 광고",
    period: "2025",
    summary:
      "출석체크, 굿즈 응모, 리워드 적립 현황 등 멤버십 이벤트 UI 및 인터랙션 구현",
    tasks: [
      "일일 출석체크 시스템 UI 구현",
      "굿즈 응모 이벤트 UI 구현",
      "리워드 적립 현황 UI 구현",
    ],
    achievements: [
      "출석 및 이벤트 진행 상태를 표현하는 UI 구현",
      "진행률 프로그레스 바 및 CSS 인터랙션 구현",
      "모바일 환경을 고려한 이벤트 페이지 UI 최적화",
    ],
    tags: ["CRM", "Event UI", "Progress Bar"],
    siteUrl: "https://event.wconcept.co.kr/promo/attend",
  },

  {
    id: 12,
    title: "W 크리에이터 리워드 프로그램",
    category: "마케팅 & 광고",
    period: "2025",
    summary:
      "크리에이터의 활동·판매·리워드 현황을 확인할 수 있는 관리 UI와 스타일클립 등록 페이지 구현",
    tasks: [
      "스타일클립 등록 페이지 구현",
      "크리에이터 활동 내역 조회 페이지 구현",
      "실적 및 리워드 현황 UI 구현",
    ],
    achievements: [
      "리워드 현황 및 판매 랭킹 테이블 UI 구현",
      "데이터 유형에 따른 테이블 및 정보 구조 구성",
    ],
    tags: ["Table UI", "Hashtag Editor", "Reward"],
  },
];
