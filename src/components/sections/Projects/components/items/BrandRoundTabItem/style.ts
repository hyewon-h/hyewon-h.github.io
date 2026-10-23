import styled from "styled-components";
import { mixin } from "@/styles/index";

export const BrandRoundTabItem = styled.div`
  position: relative;
  width: 66px;

  .btn {
    ${mixin.flex({ direction: "column", align: "center", justify: "flex-start" })};
    height: 100px;
    gap: 4px;
  }

  .img-wrap {
    flex-shrink: 0;
    width: 100%;
    height: 66px;
    border-radius: 50%;
    overflow: hidden;
    background: transparent;

    &:after {
      content: "";
      display: block;
      position: absolute;
      top: 2px;
      left: 2px;
      width: 62px;
      height: 62px;
      border: 3px solid #f6f6f6;
      border-radius: 50%;
    }

    .img {
      position: absolute;
      top: 2px;
      left: 2px;
      width: 62px;
      height: 62px;
      border-radius: 50%;
      background: #fff;
    }
  }

  .text {
    width: 100%;
    font-weight: 500;
    font-size: 13px;
    line-height: 130%;
    color: #777;
  }

  &.active {
    &:after {
      content: "";
      display: block;
      position: absolute;
      left: 50%;
      bottom: 0;
      width: 54px;
      height: 3px;
      transform: translateX(-50%);
      background: #fff;
    }

    .img-wrap {
      background: #fff;

      &:after {
        border-color: #000;
      }
    }

    .text {
      font-weight: 600;
      color: #fff;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    width: ${mixin.pxToVw("66")};

    .btn {
      height: ${mixin.pxToVw("100")};
      gap: ${mixin.pxToVw("4")};
    }

    .img-wrap {
      height: ${mixin.pxToVw("66")};

      &:after,
      .img {
        width: ${mixin.pxToVw("62")};
        height: ${mixin.pxToVw("62")};
      }
    }

    .text {
      font-size: ${mixin.pxToVw("13")};
    }

    &.active:after {
      width: ${mixin.pxToVw("54")};
      height: ${mixin.pxToVw("3")};
    }
  }
`;
