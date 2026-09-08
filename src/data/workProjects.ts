import { WorkProject } from "./types";

export const workProjects: WorkProject[] = [
  // ─── 대규모 프로젝트 ─────────────────────────────────────────────
  {
    id: 1,
    title: "W컨셉 전사 사이트 리뉴얼",
    category: "대규모 프로젝트",
    period: "2024",
    summary:
      "전체 서비스 UI/UX 개선 및 디자인 전면 개편. 숏폼 콘텐츠 도입을 통한 새로운 쇼핑 경험 제공",
    tasks: [
      "메인 페이지 퀵메뉴, WDNA, 프리쇼, 테마 섹션 마크업",
      "숏폼 콘텐츠 영역 신규 구현",
      "한정 특가 페이지 구현",
      "신상·세일·추천 카테고리 리뉴얼",
      "오리지널 콘텐츠 페이지 및 스타일클립 등록 시스템 구현",
    ],
    achievements: [
      "숏폼 비디오 플레이어 최적화",
      "리액트 기반 컴포넌트 설계 및 재사용성 강화",
    ],
    tags: [
      "React",
      "TypeScript",
      "Styled-components",
      "CSS 애니메이션",
      "해시태그 에디터",
    ],
    siteUrl: "https://display.wconcept.co.kr/rn/women",
  },
  {
    id: 2,
    title: "프로모션 페이지 빌더 시스템 구축",
    category: "대규모 프로젝트",
    period: "2022 - 2025",
    summary:
      "비개발자가 직접 이벤트 페이지를 제작할 수 있는 컴포넌트 기반 CMS. 기획전·메가프로모션 등 다양한 프로모션 대응",
    tasks: [
      "메인 비주얼, 내비게이션, 특가 상품, 드로우, 카운트다운, 댓글, 라이브 등 20여 개 재사용 가능한 프로모션 컴포넌트 개발",
      "메가 프로모션 코너 신설",
    ],
    achievements: [
      "Component 기반 모듈 아키텍처 설계",
      "조합 가능한 컴포넌트로 다양한 레이아웃 지원",
      "반복 작업 자동화로 기획전 제작 시간 단축",
    ],
    tags: ["React", "TypeScript", "Styled-components", "컴포넌트 설계"],
    siteUrl: "https://display.wconcept.co.kr/rn/promotion/80",
  },
  {
    id: 3,
    title: "MSA 전환 프로젝트",
    category: "대규모 프로젝트",
    period: "2022 - 2024",
    summary:
      "모놀리식 구조에서 마이크로서비스 아키텍처로 전환. Yarn Workspace 기반 모노레포 구조로 서비스별 독립적인 프론트엔드 구축",
    tasks: [
      "전문관(런치/룩북) 구축",
      "PB관 전용 서비스 구축",
      "preshow·wlabel 구축",
      "기획전 시스템 MSA 전환",
    ],
    achievements: [
      "공통 UI 컴포넌트 packages/ui로 패키지화",
      "Yarn Workspace로 패키지 간 의존성 관리",
      "마이크로 프론트엔드 패턴 적용",
    ],
    tags: [
      "React",
      "TypeScript",
      "Styled-components",
      "Yarn Workspace",
      "모노레포",
      "MSA",
    ],
  },
  {
    id: 4,
    title: "PIN (파트너 관리 시스템) 리뉴얼",
    category: "대규모 프로젝트",
    period: "2022, 2025",
    summary:
      "입점 셀러를 위한 관리자 시스템 전면 개편. 판매 데이터 시각화 및 운영 효율화",
    tasks: [
      "홈 메인 대시보드 (Chart.js 연동) 구현",
      "공지사항 시스템 신설",
      "매출업 광고 페이지 구현",
      "셀러 할인 지원 관리 기능 구현",
    ],
    achievements: [
      "Chart.js 기반 반응형 차트 및 테이블 레이아웃 구현",
      "접근성을 고려한 폼 설계",
    ],
    tags: ["Chart.js", "대시보드"],
  },

  // ─── 주요 기능 개선 ──────────────────────────────────────────────
  {
    id: 5,
    title: "결제 시스템 고도화",
    category: "주요 기능 개선",
    period: "2022 - 2023",
    summary:
      "SSGPAY·스마일페이·W페이 결제 연동 UI 및 카드사 즉시할인 프로모션 UI 개발",
    tasks: [
      "SSGPAY·스마일페이 결제 연동 UI 구현",
      "W페이 간편 결제 UI 구현",
      "카드사 즉시할인 프로모션 UI 구현",
      "결제 수단별 UX 개선",
    ],
    achievements: ["간편 결제 UI 구현", "로딩/에러 상태 처리"],
    tags: ["간편결제 UI", "자체 페이 시스템"],
  },
  {
    id: 6,
    title: "내비게이션 시스템 개선",
    category: "주요 기능 개선",
    period: "2024",
    summary: "GNB 메뉴 구조 개편 및 고정형 액션바 · 드롭다운 개선",
    tasks: ["GNB 메뉴 구조 개편", "고정형 액션바 구현", "드롭다운 개선"],
    achievements: [
      "Position sticky 활용한 고정 헤더 구현",
      "Intersection Observer로 스크롤 시 메뉴 활성화",
      "OS별 파편화된 브라우저 환경 대응 및 모바일 최적화 UI 구축",
    ],
    tags: ["앱 및 모바일 최적화", "플로팅 내비게이션", "Intersection Observer"],
  },
  {
    id: 7,
    title: "카테고리 시스템 개편",
    category: "주요 기능 개선",
    period: "2022 - 2023",
    summary: "직관적인 카테고리 분류 UI 및 다중 필터 시스템 구현",
    tasks: [
      "직관적인 카테고리 분류 UI 구현",
      "다중 필터 시스템 (가격·브랜드·컬러·상품정보) 구현",
      "정렬 옵션 UI 구현",
    ],
    achievements: ["필터 상태 관리", "필터 UI (모바일 바텀시트, PC 사이드바)"],
    tags: ["필터 팝업 UI"],
  },
  {
    id: 8,
    title: "상품 상세 리뷰 시스템 개선",
    category: "주요 기능 개선",
    period: "2022 - 2023",
    summary:
      "이미지·동영상 갤러리 및 리뷰 좋아요/신고 기능 구현, 평균 리뷰 UI 추가, 리뷰 작성 폼 개선",
    tasks: [
      "이미지·동영상 리뷰 갤러리 구현",
      "리뷰 좋아요 및 신고 기능 구현",
      "리뷰 작성 폼 개선",
    ],
    achievements: [
      "폼 유효성 검사 UI 구현",
      "별점 UI 구현",
      "평균 리뷰 UI 구현",
    ],
    tags: ["모달", "폼", "이미지 갤러리"],
  },
  {
    id: 9,
    title: "선물하기 기능 개선",
    category: "주요 기능 개선",
    period: "2022 - 2023 / 2026",
    summary: "선물하기 프로세스 UI 개선 및 선물 메시지 작성·수령 페이지 구현",
    tasks: [
      "선물하기 프로세스 UI 개선",
      "선물 메시지 작성 폼 구현",
      "선물 수령 페이지 구현",
    ],
    achievements: ["단계별 페이지 구현", "줄 수 제한 반응형 메시지 입력 UI"],
    tags: ["줄 수 제한 반응형 카드"],
  },

  // ─── 마케팅 & 광고 ───────────────────────────────────────────────
  {
    id: 10,
    title: "CPC 광고 지면 확대",
    category: "마케팅 & 광고",
    period: "2024",
    summary:
      "메인·세일·신상·상품상세 페이지 광고 슬롯 추가 및 반응형 광고 배너 구현",
    tasks: [
      "메인/세일/신상/상품상세 페이지 광고 슬롯 추가",
      "반응형 광고 배너 구현",
    ],
    achievements: ["다양한 광고 상품 및 배너 사이즈 대응"],
    tags: ["광고 슬롯", "반응형 광고 배너"],
  },
  {
    id: 11,
    title: "CRM 멤버십 이벤트 시스템",
    category: "마케팅 & 광고",
    period: "2025",
    summary:
      "일일 출석체크, 굿즈 응모, 리워드 적립 현황 등 멤버십 이벤트 시스템 구현",
    tasks: [
      "일일 출석체크 시스템 구현",
      "굿즈 응모 이벤트 구현",
      "리워드 적립 현황 UI 구현",
    ],
    achievements: ["진행률 프로그레스 바 구현"],
    tags: ["출석체크"],
    siteUrl: "https://event.wconcept.co.kr/promo/attend",
  },
  {
    id: 12,
    title: "W 크리에이터 리워드 프로그램",
    category: "마케팅 & 광고",
    period: "2025",
    summary:
      "리워드·판매 현황 및 최근 판매 랭킹 조회 시스템, 스타일 클립 등록 페이지 구현",
    tasks: [
      "스타일 클립 등록 페이지 구현",
      "크리에이터 활동 내역 조회 페이지 구현",
      "실적 및 리워드 현황 UI 구현",
    ],
    achievements: ["리워드 현황·판매 랭킹 테이블 구현"],
    tags: ["해시태그 에디터", "테이블 UI"],
  },
];
