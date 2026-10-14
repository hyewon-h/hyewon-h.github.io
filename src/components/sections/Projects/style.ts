import styled from "styled-components";
import { mixin } from "@/styles/index";

export const ProjectsSection = styled.section`
  min-height: 100vh;
  padding: 72px 0;
  // background: ${({ theme }) => theme.colors.surface};
  background: #fff;

  .section-title {
    padding: 0 20px;
  }

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("72 0")};

    .section-title {
      padding: ${mixin.pxToVw("0 20")};
    }
  }

  @media ${({ theme }) => theme.media.pc} {
    padding: 120px 0;

    .section-title {
      padding: 0;
    }
  }
`;

export const ProjectsInner = styled.div`
  max-width: 1326px;
  margin: 0 auto;
`;

export const TabBar = styled.div`
  ${mixin.flex({})};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray200};
  margin-bottom: 32px;

  @media ${({ theme }) => theme.media.smMax} {
    margin-bottom: ${mixin.pxToVw("32")};
  }

  @media ${({ theme }) => theme.media.pc} {
    margin-bottom: 48px;
  }
`;

export const TabButton = styled.button<{ $isActive: boolean }>`
  padding: 10px 20px;
  font-size: 15px;
  font-weight: ${({ $isActive }) => ($isActive ? 500 : 400)};
  color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.gray900 : theme.colors.gray500};
  border-bottom: 1px solid
    ${({ theme, $isActive }) =>
      $isActive ? theme.colors.primary : "transparent"};
  margin-bottom: -1px;
  transition:
    color 0.2s ease,
    border-color 0.2s ease;

  &:after {
    content: attr(data-label);
    display: block;
    height: 0;
    overflow: hidden;
    visibility: hidden;
    font-weight: 500;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.gray700};
  }

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("10 20")};
    font-size: ${mixin.pxToVw("15")};
  }
`;

export const ArchiveHorizontalScrollWrap = styled.div`
  overflow-x: auto;
`;

export const PortfolioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px 1px;

  @media ${({ theme }) => theme.media.pc} {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
  }
`;

export const ProductShowcaseWrap = styled.div`
  ${mixin.flex({ direction: "column" })};
  gap: 24px;

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("24")};
  }
`;

export const ProductShowcaseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 16px;

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("16")};
  }
`;

export const ProductShowcaseFooter = styled.div`
  ${mixin.flex({ align: "center" })};
  gap: 16px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.colors.gray100};

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("16")};
    padding-top: ${mixin.pxToVw("16")};
  }
`;

export const ArchiveScrollWrap = styled.div`
  width: 100%;
  overflow: hidden;
`;

export const ArchiveControls = styled.div`
  ${mixin.flex({ align: "center", wrap: "wrap" })};
  gap: 20px;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray100};

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("20")};
    margin-bottom: ${mixin.pxToVw("16")};
    padding-bottom: ${mixin.pxToVw("16")};
  }
`;

export const ArchiveControlItem = styled.label`
  ${mixin.flex({ align: "center" })};
  gap: 10px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray700};

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("10")};
    font-size: ${mixin.pxToVw("13")};
  }
`;

export const ArchiveGridItem = styled.div`
  ${mixin.flex({ align: "center", justify: "center" })};
  min-height: 80px;
  background: ${({ theme }) => theme.colors.gray50};
  color: ${({ theme }) => theme.colors.gray700};
  font-size: 14px;
  font-weight: 600;

  @media ${({ theme }) => theme.media.smMax} {
    min-height: ${mixin.pxToVw("80")};
    font-size: ${mixin.pxToVw("14")};
  }
`;

export const CustomSelectDemoWrap = styled.div`
  max-width: 360px;
`;

export const CustomSelectStaticDemo = styled.div`
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.gray100};

  @media ${({ theme }) => theme.media.smMax} {
    margin-top: ${mixin.pxToVw("24")};
    padding-top: ${mixin.pxToVw("24")};
  }
`;

export const CustomSelectStaticLabel = styled.p`
  margin-bottom: 4px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray900};

  @media ${({ theme }) => theme.media.smMax} {
    margin-bottom: ${mixin.pxToVw("4")};
    font-size: ${mixin.pxToVw("13")};
  }
`;

export const CustomSelectStaticDesc = styled.p`
  margin-bottom: 12px;
  font-size: 12px;
  line-height: 155%;
  color: ${({ theme }) => theme.colors.gray500};

  @media ${({ theme }) => theme.media.smMax} {
    margin-bottom: ${mixin.pxToVw("12")};
    font-size: ${mixin.pxToVw("12")};
  }
`;

export const CustomSelectNextElement = styled.div`
  margin-top: 12px;
  padding: 14px 16px;
  border: 1px dashed ${({ theme }) => theme.colors.gray300};
  background: ${({ theme }) => theme.colors.gray50};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gray500};
  text-align: center;
  border-radius: 4px;

  @media ${({ theme }) => theme.media.smMax} {
    margin-top: ${mixin.pxToVw("12")};
    padding: ${mixin.pxToVw("14 16")};
    font-size: ${mixin.pxToVw("13")};
    border-radius: ${mixin.pxToVw("4")};
  }
`;

export const GnbSearchDemoWrap = styled.div`
  min-height: 420px;

  @media ${({ theme }) => theme.media.smMax} {
    min-height: ${mixin.pxToVw("420")};
  }
`;

export const CategoryMenuDemoWrap = styled.div`
  ${mixin.flex({ direction: "column", align: "stretch" })};
  gap: 12px;

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("12")};
  }
`;

export const CategoryMenuCaption = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gray500};

  @media ${({ theme }) => theme.media.smMax} {
    font-size: ${mixin.pxToVw("13")};
  }
`;

export const TextEditorDemoWrap = styled.div`
  max-width: 480px;
`;

export const DraggableDemoItem = styled.div`
  ${mixin.flex({ align: "center", justify: "center" })};
  flex-shrink: 0;
  min-width: 140px;
  margin-right: 8px;
  min-height: 80px;
  background: ${({ theme }) => theme.colors.gray50};
  color: ${({ theme }) => theme.colors.gray700};
  font-size: 14px;
  font-weight: 600;

  @media ${({ theme }) => theme.media.smMax} {
    min-width: ${mixin.pxToVw("140")};
    margin-right: ${mixin.pxToVw("8")};
    min-height: ${mixin.pxToVw("80")};
    font-size: ${mixin.pxToVw("14")};
  }
`;

export const ToastTriggerRow = styled.div`
  ${mixin.flex({ wrap: "wrap" })};
  gap: 8px;

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("8")};
  }
`;

export const ToastTriggerBtn = styled.button`
  padding: 8px 14px;
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.gray100};
  color: ${({ theme }) => theme.colors.gray700};
  font-size: 13px;
  transition: background 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.gray200};
  }

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("8 14")};
    border-radius: ${mixin.pxToVw("6")};
    font-size: ${mixin.pxToVw("13")};
  }
`;

// 모바일 화면 데모(페이지 단위 템플릿 등)를 휴대폰 화면 크기로 보여주는 프레임
// - 모바일: 모달 패딩을 상쇄해 화면 폭 그대로 노출
// - 태블릿/PC: 375x667 휴대폰 화면 크기로 가운데 배치
// - 자식은 height: 100%로 프레임을 채우고, absolute 요소(바텀시트 등)는 프레임 기준으로 깔림
export const MobileDemoFrame = styled.div`
  position: relative;
  height: 80dvh;
  margin: 0 -20px;
  border-top: 1px solid ${({ theme }) => theme.colors.gray200};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray200};
  overflow: hidden;

  @media ${({ theme }) => theme.media.smMax} {
    margin: ${mixin.pxToVw("0 -20")};
  }

  @media ${({ theme }) => theme.media.md} {
    width: 375px;
    height: 667px;
    margin: 0 auto;
    border: 1px solid ${({ theme }) => theme.colors.gray200};
    border-radius: 16px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
  }
`;
