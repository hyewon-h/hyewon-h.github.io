import styled from "styled-components";
import { mixin } from "@/styles/index";

export const LnbCategorySection = styled.section`
  padding: 12px 16px 16px 12px;
  border-bottom: 1px solid #eee;

  &:last-child {
    border-bottom: 0;
    padding-bottom: 90px;
  }

  .section-head {
    ${mixin.flex({
      justify: "flex-start",
      align: "center",
    })};
    width: 100%;
    gap: 7px;
    margin-bottom: 10px;

    &:disabled {
      background: transparent !important;
    }

    .img {
      flex: 0 0 auto;
      width: 44px;
      height: 44px;
      border-radius: 10px;
      background-color: #f6f6f6;

      &:after {
        content: "";
        display: block;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.03);
      }
    }

    .tit {
      flex: 1 1 auto;
      font-weight: 700;
      font-size: 16px;
      line-height: 130%;
      text-align: left;
    }

    .arrow {
      flex: 0 0 auto;
      width: 14px;
      height: 14px;
    }
  }

  .depth2-list {
    ${mixin.flex({
      justify: "flex-start",
      align: "flex-start",
      wrap: "wrap",
    })};
    gap: 1px 13px;

    .item {
      width: calc(50% - 6.5px);
    }
  }

  .theme-area {
    margin-top: 12px;
    padding: 12px 10px 10px;
    border-radius: 2px;
    background-color: #f9f9f9;

    .theme-tit {
      margin-bottom: 10px;
    }

    .theme-list .item + .item {
      margin-top: 8px;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("12 16 16 12")};

    .section-head {
      gap: ${mixin.pxToVw("7")};
      margin-bottom: ${mixin.pxToVw("10")};

      .img {
        width: ${mixin.pxToVw("44")};
        height: ${mixin.pxToVw("44")};
        border-radius: ${mixin.pxToVw("10")};
      }

      .tit {
        font-size: ${mixin.pxToVw("16")};
      }

      .arrow {
        width: ${mixin.pxToVw("14")};
        height: ${mixin.pxToVw("14")};
      }
    }

    .depth2-list {
      gap: 1px ${mixin.pxToVw("13")};

      .item {
        width: calc(50% - ${mixin.pxToVw("6.5")});
      }
    }

    .theme-area {
      margin-top: ${mixin.pxToVw("12")};
      padding: ${mixin.pxToVw("12 10 10")};
      border-radius: ${mixin.pxToVw("2")};

      .theme-tit {
        margin-bottom: ${mixin.pxToVw("10")};
      }

      .theme-list .item + .item {
        margin-top: ${mixin.pxToVw("8")};
      }
    }
  }
`;
