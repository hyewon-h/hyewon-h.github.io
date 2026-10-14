import styled from "styled-components";
import { mixin } from "@/styles/index";

export const LnbNewServiceItem = styled.button`
  ${mixin.flex({
    direction: "column",
    justify: "flex-start",
    align: "center",
  })};
  width: 58px;

  .img {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    overflow: hidden;
    background: #f6f6f6;
    margin-bottom: 6px;
  }

  .text {
    white-space: nowrap;
  }

  &.dot {
    position: relative;

    &::after {
      content: "";
      position: absolute;
      top: 3px;
      right: 3px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #ff3e5f;
      border: 2px solid #fff;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    width: ${mixin.pxToVw("58")};

    .img {
      width: ${mixin.pxToVw("52")};
      height: ${mixin.pxToVw("52")};
      margin-bottom: ${mixin.pxToVw("6")};
    }

    &.dot::after {
      top: ${mixin.pxToVw("3")};
      right: ${mixin.pxToVw("3")};
      width: ${mixin.pxToVw("10")};
      height: ${mixin.pxToVw("10")};
    }
  }
`;
