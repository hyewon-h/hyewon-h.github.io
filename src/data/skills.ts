import { SkillCategory } from "./types";

export const skills: SkillCategory[] = [
  {
    category: "Core",
    skills: [
      {
        name: "HTML5",
        description:
          "웹 표준과 웹 접근성을 고려한 시맨틱 마크업을 기반으로 논리적이고 구조적인 UI를 구현합니다.",
      },
      {
        name: "CSS3 / SCSS",
        description:
          "반응형 레이아웃과 크로스 브라우징을 고려하며, SCSS를 활용해 유지보수하기 좋은 스타일 구조를 구현합니다.",
      },
      {
        name: "JavaScript",
        description:
          "DOM과 브라우저 동작을 이해하고, 다양한 UI 인터랙션과 동적인 화면을 구현합니다.",
      },
      {
        name: "TypeScript",
        description:
          "컴포넌트와 데이터 구조를 명확하게 정의하고, 타입 기반의 안정적인 UI 개발을 지향합니다.",
      },
    ],
  },

  {
    category: "Frameworks",
    skills: [
      {
        name: "React",
        description:
          "재사용 가능한 컴포넌트 단위로 UI를 설계하고, 서비스의 요구사항에 맞춰 효율적인 화면 구조를 구현합니다.",
      },
      {
        name: "styled-components",
        description:
          "컴포넌트 단위의 스타일을 구성하고, props와 상태에 따른 동적인 UI 스타일을 구현합니다.",
      },
    ],
  },

  {
    category: "Architecture",
    skills: [
      {
        name: "Component Design",
        description:
          "반복적으로 사용되는 UI를 컴포넌트화하고, 다양한 화면과 프로모션에 재사용할 수 있는 UI 구조를 설계합니다.",
      },
      {
        name: "Monorepo / Yarn Workspace",
        description:
          "Yarn Workspace 기반 모노레포 환경에서 공통 UI 컴포넌트와 패키지를 구성하고 서비스 간 재사용 구조를 관리합니다.",
      },
      {
        name: "Responsive Web",
        description:
          "모바일부터 데스크톱까지 다양한 화면 크기와 디바이스 환경을 고려한 반응형 UI를 구현합니다.",
      },
      {
        name: "Web Accessibility",
        description:
          "시맨틱 마크업, 키보드 네비게이션, ARIA 등을 고려하여 다양한 사용자가 접근할 수 있는 UI를 구현합니다.",
      },
      {
        name: "Cross Browsing",
        description:
          "Chrome, Safari, Firefox, Edge 및 모바일 브라우저 환경에서 발생하는 UI 차이를 고려하고 대응합니다.",
      },
    ],
  },

  {
    category: "Tools",
    skills: [
      {
        name: "Git / GitHub",
        description:
          "브랜치 기반의 협업 환경에서 변경 사항을 관리하고, 개발 과정에서 효율적으로 버전 관리를 수행합니다.",
      },
      {
        name: "Adobe Photoshop / Illustrator",
        description:
          "이미지 편집과 그래픽 작업이 가능하며, UI 구현에 필요한 디자인 요소를 직접 보완하고 활용합니다.",
      },
      {
        name: "Figma / Zeplin",
        description:
          "디자인의 레이아웃, 타이포그래피, 간격 및 컴포넌트 구조를 분석하고 이를 실제 UI로 구현합니다.",
      },
    ],
  },
];
