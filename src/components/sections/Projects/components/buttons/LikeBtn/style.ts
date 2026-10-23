import styled, { keyframes } from "styled-components";
import Button from "@/components/common/Button";
import { mixin } from "@/styles/index";

const HEART_COLOR = "#bbb";
const HEART_ACTIVE_COLOR = "#ff4600";
const MOTION_DURATION = "0.46s";

// 찜 모션: 선 하트가 작아지며 사라졌다가 채운 하트가 커지면서 한 번 튀고 제자리
const heartPop = keyframes`
  0% { transform: scale(1); opacity: 1; }
  30% { transform: scale(0.2); opacity: 0.2; }
  61% { transform: scale(1); opacity: 0.75; }
  83% { transform: scale(1.17); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
`;

// 작아진 시점(30%)에 선 → 채움으로 전환
const heartFill = keyframes`
  0%, 30% { fill: transparent; stroke: var(--heart-color); }
  31%, 100% { fill: ${HEART_ACTIVE_COLOR}; stroke: ${HEART_ACTIVE_COLOR}; }
`;

export const LikeBtn = styled(Button)`
  --heart-color: ${HEART_COLOR};
  ${mixin.flex({ display: "inline-flex", align: "center", justify: "center" })};
  overflow: hidden;

  svg {
    width: 18px;
    height: 18px;

    path {
      stroke: var(--heart-color);
      transition:
        fill 0.15s ease,
        stroke 0.15s ease;
    }
  }

  &.heartColor-bgBlack {
    --heart-color: #fff;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.3);
  }

  &.active svg path {
    fill: ${HEART_ACTIVE_COLOR};
    stroke: ${HEART_ACTIVE_COLOR};
  }

  @media (prefers-reduced-motion: no-preference) {
    &.motion {
      svg {
        animation: ${heartPop} ${MOTION_DURATION} ease-out;
      }

      svg path {
        animation: ${heartFill} ${MOTION_DURATION} linear;
      }
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    svg {
      width: ${mixin.pxToVw("18")};
      height: ${mixin.pxToVw("18")};
    }
  }
`;
