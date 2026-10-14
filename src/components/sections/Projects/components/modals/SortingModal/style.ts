import styled, { keyframes } from "styled-components";
import {
  RadioWrapper,
  RadioCustom,
  RadioLabel,
} from "@/components/common/Radio/style";
import { mixin } from "@/styles/index";

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

export const SortingModal = styled.div`
  position: absolute;
  inset: 0;
  z-index: 20;

  .dim {
    position: absolute;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.5);
    animation: ${fadeIn} 0.2s ease-out both;
  }

  .sheet {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    max-height: calc(100% - 50px);
    padding-bottom: env(safe-area-inset-bottom);
    border-radius: 20px 20px 0 0;
    background-color: #fff;
    overflow: hidden;
    animation: ${slideUp} 0.25s ease-out both;
  }

  .modal-edge-close-btn {
    position: sticky;
    top: 0;
    z-index: 5;
    display: block;
    width: 100%;
    height: auto;
    padding: 8px 0 12px 0;
    text-align: center;
    background-color: #fff;

    &::before {
      content: "";
      display: inline-block;
      width: 38px;
      height: 5px;
      border-radius: 8px;
      background-color: #eee;
    }
  }

  .content {
    overflow-y: auto;
  }

  .opt-single {
    padding: 0 20px 32px 20px;

    li {
      ${mixin.flex({ align: "center", justify: "flex-start" })};
    }

    ${RadioWrapper} {
      width: calc(100% - 30px);
      height: 44px;
      gap: 0;
    }

    ${RadioCustom} {
      display: none;
    }

    ${RadioLabel} {
      width: 100%;
      font-size: 15px;
      font-weight: 500;
      line-height: 130%;
      color: #999;
    }

    .icon-check {
      margin-left: 13px;
      width: 14px;
      height: 14px;
      color: #000;
    }

    .active ${RadioLabel} {
      color: #000;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    .modal-edge-close-btn {
      padding: ${mixin.pxToVw("8 0 12 0")};

      &::before {
        width: ${mixin.pxToVw("38")};
        height: ${mixin.pxToVw("5")};
        border-radius: ${mixin.pxToVw("8")};
      }
    }
  }
`;
