import styled from "styled-components";
import { mixin } from "@/styles/index";

export const MyHeartBrandItem = styled.div`
  ${mixin.flex({
    justify: "space-between",
    align: "flex-start",
  })};
  column-gap: 16px;
  position: relative;
  padding: 12px 20px;
  background-color: #fff;

  .area-click {
    ${mixin.flex({
      justify: "flex-start",
      align: "center",
    })};
    min-width: 0;
  }

  .thumbnail {
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    margin-right: 16px;
    border-radius: 50%;

    &:after {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.03);
    }
  }

  .textBox {
    min-width: 0;
    text-align: left;
  }

  .top-area {
    ${mixin.flex({
      justify: "space-between",
      align: "center",
    })};
    column-gap: 6px;
  }

  .name-ko {
    line-height: 125%;
    font-size: 16px;
    font-weight: 600;
  }

  .tag {
    flex-shrink: 0;
    padding: 2.5px 4px 2.5px;
    line-height: 100%;
    font-size: 10px;
    font-weight: 500;
    color: #fff;
    text-transform: capitalize;
    background-color: #000;
  }

  .name-en {
    margin-top: 4px;
    line-height: 130%;
    font-size: 12px;
    font-weight: 400;
    color: #999;
  }

  .like-pick {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
  }

  @media ${({ theme }) => theme.media.smMax} {
    column-gap: ${mixin.pxToVw("16")};
    padding: ${mixin.pxToVw("12 20")};

    .thumbnail {
      width: ${mixin.pxToVw("36")};
      height: ${mixin.pxToVw("36")};
      margin-right: ${mixin.pxToVw("16")};
    }

    .top-area {
      column-gap: ${mixin.pxToVw("6")};
    }

    .name-ko {
      font-size: ${mixin.pxToVw("16")};
    }

    .tag {
      padding: ${mixin.pxToVw("2.5 4 2.5")};
      font-size: ${mixin.pxToVw("10")};
    }

    .name-en {
      margin-top: ${mixin.pxToVw("4")};
      font-size: ${mixin.pxToVw("12")};
    }

    .like-pick {
      width: ${mixin.pxToVw("18")};
      height: ${mixin.pxToVw("18")};
    }
  }
`;
