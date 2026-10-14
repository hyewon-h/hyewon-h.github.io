import styled from "styled-components";
import { mixin } from "@/styles/index";

export const LnbDepth1Item = styled.li`
  .btn {
    position: relative;
    display: block;
    width: 100%;
    height: 46px;
    color: #333;
    font-weight: 500;
    font-size: 13px;
    letter-spacing: -0.6%;
    text-align: left;
    padding: 0 16px;
    transition:
      color 0.15s ease,
      background-color 0.15s ease;
  }

  &.active .btn {
    background: #fff;
    color: #000;
    font-weight: 700;
  }

  &.dot .btn:after {
    content: "";
    position: absolute;
    top: 16px;
    width: 4px;
    height: 4px;
    margin-left: 3px;
    border-radius: 50%;
    background-color: #fe2626;
  }

  @media ${({ theme }) => theme.media.smMax} {
    .btn {
      height: ${mixin.pxToVw("46")};
      font-size: ${mixin.pxToVw("13")};
      padding: ${mixin.pxToVw("0 16")};
    }

    &.dot .btn::after {
      top: ${mixin.pxToVw("16")};
      width: ${mixin.pxToVw("4")};
      height: ${mixin.pxToVw("4")};
      margin-left: ${mixin.pxToVw("3")};
    }
  }
`;
