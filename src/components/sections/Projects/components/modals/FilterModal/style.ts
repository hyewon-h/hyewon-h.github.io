import styled from "styled-components";
import { mixin } from "@/styles/index";

export const FilterModal = styled.div`
  ${mixin.flex({ direction: "column" })};
  width: 100%;
  height: 100%;

  .tab-list {
    position: sticky;
    top: 0;
    z-index: 1;
    background: #fff;

    button {
      padding: 10px 12px;
    }
  }

  .tab-panel {
    padding: 16px 20px;
  }

  @media ${({ theme }) => theme.media.smMax} {
    .tab-list button {
      padding: ${mixin.pxToVw("10 12")};
    }

    .tab-panel {
      padding: ${mixin.pxToVw("16 20")};
    }
  }
`;

export const ScrollArea = styled.div`
  flex: 1;
  width: 100%;
  min-height: 0;
  overflow-y: auto;
`;

export const Panel = styled.div`
  min-height: 240px;
  max-height: 46vh;
  overflow-y: auto;

  @media ${({ theme }) => theme.media.smMax} {
    min-height: ${mixin.pxToVw("240")};
  }
`;

export const PanelTitle = styled.p`
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.gray900};

  .sub {
    margin-left: 6px;
    font-size: 12px;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.gray400};
  }

  @media ${({ theme }) => theme.media.smMax} {
    margin-bottom: ${mixin.pxToVw("12")};
    font-size: ${mixin.pxToVw("14")};

    .sub {
      margin-left: ${mixin.pxToVw("6")};
      font-size: ${mixin.pxToVw("12")};
    }
  }
`;

export const CheckList = styled.ul`
  ${mixin.flex({ direction: "column" })};
  gap: 4px;

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("4")};
  }
`;

export const CheckRow = styled.li`
  ${mixin.flex({ align: "center", justify: "space-between" })};
  padding: 8px 4px;

  .cnt {
    font-size: 13px;
    margin-left: 4px;
    color: ${({ theme }) => theme.colors.gray400};
  }

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("8 4")};

    .cnt {
      font-size: ${mixin.pxToVw("13")};
      margin-left: ${mixin.pxToVw("4")};
    }
  }
`;

export const ColorGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px 8px;

  @media ${({ theme }) => theme.media.smMax} {
    grid-template-columns: repeat(4, 1fr);
    gap: ${mixin.pxToVw("12 8")};
  }
`;

export const ColorItem = styled.li`
  ${mixin.flex({ direction: "column", align: "center" })};
  gap: 6px;
  text-align: center;

  .name {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.gray700};
  }

  .cnt {
    font-size: 11px;
    color: ${({ theme }) => theme.colors.gray400};
  }

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("6")};

    .name {
      font-size: ${mixin.pxToVw("12")};
    }

    .cnt {
      font-size: ${mixin.pxToVw("11")};
    }
  }
`;

export const Swatch = styled.button<{ $hex: string; $active: boolean }>`
  position: relative;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${({ $hex }) => $hex};
  border: 1px solid ${({ theme }) => theme.colors.gray200};
  box-shadow: ${({ theme, $active }) =>
    $active ? `0 0 0 2px ${theme.colors.primary}` : "none"};
  transition: box-shadow 0.15s ease;

  &:after {
    content: "✓";
    position: absolute;
    inset: 0;
    ${mixin.flex({ align: "center", justify: "center" })};
    font-size: 13px;
    color: #fff;
    opacity: ${({ $active }) => ($active ? 1 : 0)};
    transition: opacity 0.15s ease;
  }

  @media ${({ theme }) => theme.media.smMax} {
    width: ${mixin.pxToVw("32")};
    height: ${mixin.pxToVw("32")};

    &:after {
      font-size: ${mixin.pxToVw("13")};
    }
  }
`;

export const PriceBox = styled.div`
  padding: 8px 4px;

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("8 4")};
  }
`;

export const PriceInputs = styled.div`
  ${mixin.flex({ align: "center", justify: "space-between" })};
  gap: 8px;
  margin-bottom: 20px;

  .field {
    position: relative;
    flex: 1;

    input {
      text-align: right;
      padding-right: 28px;
    }

    .unit {
      position: absolute;
      top: 50%;
      right: 12px;
      transform: translateY(-50%);
      font-size: 13px;
      color: ${({ theme }) => theme.colors.gray500};
    }
  }

  .between {
    color: ${({ theme }) => theme.colors.gray400};
  }

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("8")};
    margin-bottom: ${mixin.pxToVw("20")};

    .field {
      input {
        padding-right: ${mixin.pxToVw("28")};
      }

      .unit {
        right: ${mixin.pxToVw("12")};
        font-size: ${mixin.pxToVw("13")};
      }
    }
  }
`;

export const ChipBar = styled.div`
  width: 100%;
  flex-shrink: 0;
  ${mixin.flex({ align: "center" })};
  gap: 8px;
  padding: 12px 20px;
  margin-top: 8px;
  border-top: 1px solid ${({ theme }) => theme.colors.gray100};

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("8")};
    padding: ${mixin.pxToVw("12 20")};
    margin-top: ${mixin.pxToVw("8")};
  }
`;

export const ResetBtn = styled.button`
  ${mixin.flex({ align: "center" })};
  gap: 4px;
  flex-shrink: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gray600};

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("4")};
    font-size: ${mixin.pxToVw("13")};
  }
`;

export const ChipList = styled.ul`
  ${mixin.flex({ align: "center" })};
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;

  &::-webkit-scrollbar {
    display: none;
  }

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("6")};
    padding-bottom: ${mixin.pxToVw("2")};
  }
`;

export const Chip = styled.li`
  ${mixin.flex({ align: "center" })};
  gap: 4px;
  flex-shrink: 0;
  height: 30px;
  padding: 0 10px;
  border-radius: 15px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.gray800};
  background: ${({ theme }) => theme.colors.gray100};

  button {
    ${mixin.flex({ align: "center", justify: "center" })};
    width: 16px;
    height: 16px;
    font-size: 12px;
    color: ${({ theme }) => theme.colors.gray500};
  }

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("4")};
    height: ${mixin.pxToVw("30")};
    padding: 0 ${mixin.pxToVw("10")};
    border-radius: ${mixin.pxToVw("15")};
    font-size: ${mixin.pxToVw("13")};

    button {
      width: ${mixin.pxToVw("16")};
      height: ${mixin.pxToVw("16")};
      font-size: ${mixin.pxToVw("12")};
    }
  }
`;

export const Footer = styled.div`
  width: 100%;
  flex-shrink: 0;
  ${mixin.flex({ align: "center" })};
  gap: 8px;
  padding: 8px 20px;

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("8")};
    padding: ${mixin.pxToVw("8 20")};
  }
`;

export const CancelBtn = styled.button`
  flex-shrink: 0;
  min-width: 84px;
  height: 44px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.gray700};
  background: ${({ theme }) => theme.colors.gray100};

  @media ${({ theme }) => theme.media.smMax} {
    min-width: ${mixin.pxToVw("84")};
    height: ${mixin.pxToVw("44")};
    font-size: ${mixin.pxToVw("14")};
  }
`;

export const SubmitBtn = styled.button`
  flex: 1;
  height: 44px;
  font-size: 14px;
  font-weight: 500;
  color: #fff;
  background: ${({ theme }) => theme.colors.primary};
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.92;
  }

  @media ${({ theme }) => theme.media.smMax} {
    height: ${mixin.pxToVw("44")};
    font-size: ${mixin.pxToVw("14")};
  }
`;

export const EmptyMsg = styled.p`
  padding: 40px 0;
  text-align: center;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.gray400};

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("40 0")};
    font-size: ${mixin.pxToVw("14")};
  }
`;
