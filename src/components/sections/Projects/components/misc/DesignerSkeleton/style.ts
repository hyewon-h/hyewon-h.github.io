import styled from "styled-components";
import { mixin } from "@/styles/index";

export const DesignerSkeleton = styled.div`
  padding: 0 20px;
  width: 100%;
  overflow: hidden;

  .area-brand-list {
    ${mixin.flex({
      justify: "flex-start",
      align: "flex-start",
      direction: "column",
    })};

    .item {
      ${mixin.flex({ justify: "flex-start", align: "center" })};
      gap: 10px;
      width: 100%;
      padding: 12px 0;
      border-bottom: 1px solid #eee;
    }

    .thum {
      flex-shrink: 0;
      width: 36px;
      height: 36px;
    }

    .info {
      ${mixin.flex({
        justify: "flex-start",
        align: "flex-start",
        direction: "column",
      })};
      gap: 2px;

      .text01 {
        width: 100px;
        height: 18px;
      }

      .text02 {
        width: 177px;
        height: 16px;
        margin-top: 0;
      }
    }

    .myheart {
      flex-shrink: 0;
      width: 18px;
      height: 18px;
      margin-left: auto;
      margin-right: 7px;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("0 20")};

    .area-brand-list {
      .item {
        padding: ${mixin.pxToVw("12 0")};
        gap: ${mixin.pxToVw("10")};
      }

      .thum {
        width: ${mixin.pxToVw("36")};
        height: ${mixin.pxToVw("36")};
      }

      .info {
        gap: ${mixin.pxToVw("8")};

        .text01 {
          width: ${mixin.pxToVw("100")};
          height: ${mixin.pxToVw("18")};
        }

        .text02 {
          width: ${mixin.pxToVw("177")};
          height: ${mixin.pxToVw("16")};
        }
      }

      .myheart {
        width: ${mixin.pxToVw("18")};
        height: ${mixin.pxToVw("18")};
        margin-right: ${mixin.pxToVw("7")};
      }
    }
  }
`;
