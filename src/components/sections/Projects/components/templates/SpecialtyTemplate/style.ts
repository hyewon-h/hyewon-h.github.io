import styled from "styled-components";
import { mixin } from "@/styles/index";

const bgColorBlack = "#1a1a1a";

export const SpecialtyTemplate = styled.div`
  --navi-height: 44px;
  ${mixin.flex({ direction: "column", align: "stretch" })};
  height: 100%;
  background-color: #fff;
  overflow: hidden;

  .specialty-header {
    flex: 0 0 auto;
    ${mixin.flex({ align: "center", justify: "center" })};
    height: 50px;
    background: #000;

    .page-title {
      font-weight: 600;
      font-size: 16px;
      color: #fff;
    }
  }

  .scroll-wrap {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;
  }

  .scroll-area {
    height: 100%;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .corner-navi {
    position: sticky;
    top: 0;
    z-index: 2;
    ${mixin.flex({ align: "stretch" })};
    height: var(--navi-height);
    background: #000;

    .navi-item {
      flex: 1;
      ${mixin.flex({ align: "center", justify: "center" })};
      font-weight: 600;
      font-size: 14px;
      color: #fff;
      background: #000;

      &.active {
        color: #000;
        background: #f9f9f9;
      }
    }
  }

  .corner-main-banner {
    padding: 24px 0 32px;
    background: #000;

    .main-title {
      display: block;
      padding: 0 16px 16px;
      font-weight: 600;
      font-size: 20px;
      line-height: 130%;
      letter-spacing: -0.02em;
      white-space: pre-line;
      color: #fff;
      text-align: left;
    }

    .btn {
      display: block;
      height: auto;
      text-align: left;
    }

    .img {
      padding-bottom: 104.95626822%;
    }

    .text-wrap {
      height: 62px;
      padding: 10px 8px 0;

      .title,
      .sub-title {
        display: block;
        line-height: 130%;
        color: #fff;
        ${mixin.ellipsis(1)};
      }

      .title {
        font-weight: 600;
        font-size: 22px;
      }

      .sub-title {
        margin-top: 6px;
        font-size: 13px;
        letter-spacing: -0.02em;
      }
    }
  }

  .corner-brand-highlight {
    padding: 40px 0 24px;
    background: ${bgColorBlack};

    .brand-list {
      box-shadow: inset 0 -1px 0 #333;
      margin-bottom: 16px;

      /* item-auto는 PC 뷰포트에서 줄바꿈되므로 프레임 안에서는 한 줄 유지 */
      &.item-auto .inner-items-scrollBar {
        width: max-content;
        flex-wrap: nowrap;
      }
    }

    /* 스티키 시 brand-list가 빠져도 margin을 품고 있도록 */
    .brand-list-wrap {
      display: flow-root;

      &.is-sticky .brand-list {
        position: absolute;
        top: var(--navi-height);
        left: 0;
        right: 0;
        z-index: 1;
        margin-bottom: 0;
        background: #000;

        .brand-tab-item {
          width: 62px;

          .btn {
            justify-content: center;
            height: 44px;
          }

          .img-wrap {
            display: none;
          }
        }
      }
    }

    &.tab-white .brand-list-wrap.is-sticky .brand-list {
      background: #f9f9f9;
      box-shadow: inset 0 -1px 0 #eee;

      .brand-tab-item.active {
        .text {
          color: #000;
        }

        &:after {
          background: #000;
        }
      }
    }

    .brand-card-item {
      width: calc(100% - 32px);
      margin: 0 auto;
    }

    .product-list {
      margin-top: 6px;
    }
  }

  .corner-interview {
    position: relative;

    .img {
      padding-bottom: 181.33333333%;
    }

    .interview-info {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 120px 20px 32px;
      background: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0) 0%,
        rgba(0, 0, 0, 0.7) 100%
      );
      text-align: left;

      .label,
      .title,
      .brand-name {
        display: block;
        color: #fff;
      }

      .label {
        font-weight: 600;
        font-size: 12px;
        letter-spacing: 0.08em;
      }

      .title {
        margin-top: 8px;
        font-weight: 600;
        font-size: 24px;
        line-height: 135%;
        white-space: pre-line;
      }

      .brand-name {
        margin-top: 12px;
        font-size: 13px;
        color: #ddd;
      }
    }
  }

  .corner-img-banner {
    padding: 24px 16px 40px;
    background: ${bgColorBlack};

    .grid-wrap {
      ${mixin.flex({})};
      gap: 10px;
    }

    .col {
      ${mixin.flex({ direction: "column", align: "stretch" })};
      flex: 1;
      gap: 10px;

      &:first-child .btn:last-child .img,
      &:last-child .btn:first-child .img {
        padding-bottom: 135.32934132%;
      }
    }

    .btn {
      display: block;
      position: relative;
      width: 100%;
      height: auto;
    }

    .img {
      padding-bottom: 114.97005988%;
    }

    .title-wrap {
      position: absolute;
      bottom: 0;
      left: 0;
      padding: 10px;

      p {
        font-weight: 500;
        font-size: 16px;
        line-height: 130%;
        letter-spacing: -0.02em;
        color: #fff;
        text-align: left;
      }
    }
  }

  .corner-collection {
    padding: 40px 0;

    .collection-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      padding: 8px 16px 0;
    }

    .collection-item {
      display: block;
      position: relative;
      height: auto;
    }

    .img {
      padding-bottom: 133.33333333%;
    }

    .area-info {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      ${mixin.flex({
        direction: "column",
        align: "flex-start",
        justify: "flex-end",
      })};
      height: 83px;
      padding: 0 10px 12px;
      background: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0) 0%,
        rgba(0, 0, 0, 0.6) 100%
      );
      text-align: left;

      .sub-title,
      .title {
        line-height: 130%;
        letter-spacing: -0.02em;
        color: #fff;
      }

      .sub-title {
        font-weight: 600;
        font-size: 14px;

        + .title {
          margin-top: 2px;
        }
      }

      .title {
        font-weight: 500;
        font-size: 16px;
      }
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    --navi-height: ${mixin.pxToVw("44")};

    .specialty-header {
      height: ${mixin.pxToVw("50")};

      .page-title {
        font-size: ${mixin.pxToVw("16")};
      }
    }

    .corner-navi .navi-item {
      font-size: ${mixin.pxToVw("14")};
    }

    .corner-main-banner {
      padding: ${mixin.pxToVw("24 0 32")};

      .main-title {
        padding: ${mixin.pxToVw("0 16 16")};
        font-size: ${mixin.pxToVw("20")};
      }

      .text-wrap {
        height: ${mixin.pxToVw("62")};
        padding: ${mixin.pxToVw("10 8 0")};

        .title {
          font-size: ${mixin.pxToVw("22")};
        }

        .sub-title {
          margin-top: ${mixin.pxToVw("6")};
          font-size: ${mixin.pxToVw("13")};
        }
      }
    }

    .corner-brand-highlight {
      padding: ${mixin.pxToVw("40 0 24")};

      .brand-list {
        margin-bottom: ${mixin.pxToVw("16")};
      }

      .brand-list-wrap.is-sticky .brand-list .brand-tab-item {
        width: ${mixin.pxToVw("62")};

        .btn {
          height: ${mixin.pxToVw("44")};
        }
      }

      .brand-card-item {
        width: calc(100% - ${mixin.pxToVw("32")});
      }

      .product-list {
        margin-top: ${mixin.pxToVw("6")};
      }
    }

    .corner-interview .interview-info {
      padding: ${mixin.pxToVw("120 20 32")};

      .label {
        font-size: ${mixin.pxToVw("12")};
      }

      .title {
        margin-top: ${mixin.pxToVw("8")};
        font-size: ${mixin.pxToVw("24")};
      }

      .brand-name {
        margin-top: ${mixin.pxToVw("12")};
        font-size: ${mixin.pxToVw("13")};
      }
    }

    .corner-img-banner {
      padding: ${mixin.pxToVw("24 16 40")};

      .grid-wrap,
      .col {
        gap: ${mixin.pxToVw("10")};
      }

      .title-wrap {
        padding: ${mixin.pxToVw("10")};

        p {
          font-size: ${mixin.pxToVw("16")};
        }
      }
    }

    .corner-collection {
      padding: ${mixin.pxToVw("40 0")};

      .collection-grid {
        gap: ${mixin.pxToVw("8")};
        padding: ${mixin.pxToVw("8 16 0")};
      }

      .area-info {
        height: ${mixin.pxToVw("83")};
        padding: ${mixin.pxToVw("0 10 12")};

        .sub-title {
          font-size: ${mixin.pxToVw("14")};

          + .title {
            margin-top: ${mixin.pxToVw("2")};
          }
        }

        .title {
          font-size: ${mixin.pxToVw("16")};
        }
      }
    }
  }
`;
