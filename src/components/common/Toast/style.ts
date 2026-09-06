import styled, { css, keyframes } from "styled-components";
import { mixin } from "@/styles/index";

export type ToastType = "success" | "error" | "info" | "warning";

const slideUp = keyframes`
  0% { opacity: 0; transform: translateY(16px); }
  100% { opacity: 1; transform: translateY(0); }
`;

const fadeOut = keyframes`
  0% { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(8px); }
`;

export const ToastViewport = styled.div`
  position: fixed;
  left: 50%;
  bottom: 32px;
  transform: translateX(-50%);
  z-index: 9999;
  ${mixin.flex({ direction: "column", align: "center" })};
  gap: 8px;
  width: max-content;
  max-width: calc(100vw - 32px);
  pointer-events: none;

  @media ${({ theme }) => theme.media.smMax} {
    bottom: ${mixin.pxToVw("32")};
    gap: ${mixin.pxToVw("8")};
  }

  @media ${({ theme }) => theme.media.pc} {
    bottom: 37px;
    gap: 9px;
  }
`;

export const ToastItem = styled.div<{ $type: ToastType; $closing: boolean }>`
  ${mixin.flex({ align: "center" })};
  gap: 10px;
  padding: 10px 14px;
  border-radius: 4px;
  color: ${({ theme }) => theme.colors.white};
  background: ${({ theme }) => theme.colors.gray900};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
  pointer-events: auto;
  animation: ${({ $closing }) =>
    $closing
      ? css`
          ${fadeOut} 0.2s ease forwards
        `
      : css`
          ${slideUp} 0.24s ease
        `};

  .icon {
    ${mixin.flex({ align: "center", justify: "center" })};
    flex-shrink: 0;
    width: 20px;
    height: 20px;

    svg {
      width: 12px;
      height: 12px;
    }

    svg path {
      stroke: currentColor;
    }
  }

  .message {
    font-size: 14px;
    line-height: 1.4;
    word-break: keep-all;
  }

  .close {
    ${mixin.flex({ align: "center", justify: "center" })};
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    color: ${({ theme }) => theme.colors.gray400};

    svg {
      width: 14px;
      height: 14px;
    }

    svg path {
      stroke: currentColor;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("10")};
    padding: ${mixin.pxToVw("10 14")};
    border-radius: ${mixin.pxToVw("4")};

    .icon {
      width: ${mixin.pxToVw("20")};
      height: ${mixin.pxToVw("20")};

      svg {
        width: ${mixin.pxToVw("12")};
        height: ${mixin.pxToVw("12")};
      }
    }

    .message {
      font-size: ${mixin.pxToVw("14")};
    }

    .close {
      width: ${mixin.pxToVw("20")};
      height: ${mixin.pxToVw("20")};

      svg {
        width: ${mixin.pxToVw("14")};
        height: ${mixin.pxToVw("14")};
      }
    }
  }
`;
