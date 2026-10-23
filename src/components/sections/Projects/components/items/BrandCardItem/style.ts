import styled from "styled-components";
import Button from "@/components/common/Button";
import { mixin } from "@/styles/index";

export const AreaClick = styled(Button)`
  display: block;
  width: 100%;
  position: relative;
  z-index: 0;
`;

export const BrandCardItem = styled.div`
  position: relative;

  .area-img .img {
    padding-bottom: 106.70553936%;
  }

  .area-info {
    position: absolute;
    bottom: 0;
    left: 0;
    ${mixin.flex({
      direction: "column",
      justify: "flex-end",
      align: "flex-start",
    })};
    width: 100%;
    height: 200px;
    padding: 20px;
    background: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.75) 100%
    );
    text-align: left;

    /* .desc는 ellipsis(-webkit-box)를 쓰므로 display를 덮지 않음 */
    .brand-name-en {
      display: block;
    }

    .brand-name,
    .brand-name-en,
    .desc {
      width: 100%;
      line-height: 130%;
      letter-spacing: -0.02em;
    }

    .brand-name {
      ${mixin.flex({ align: "center" })};
      gap: 4px;
      margin-bottom: 2px;
      font-weight: 600;
      font-size: 18px;
      color: #fff;

      svg {
        flex-shrink: 0;
        width: 18px;
        height: 18px;
        color: #fff;
        stroke-width: 2;
      }
    }

    .brand-name-en {
      margin-bottom: 10px;
      font-size: 13px;
      color: #e2e2e2;
    }

    .desc {
      margin-bottom: 10px;
      font-size: 13px;
      color: #eee;
    }

    .keyword-wrap {
      ${mixin.flex({})};
      gap: 4px;

      li {
        padding: 0 8px;
        border-radius: 6px;
        background: rgba(68, 68, 68, 0.7);
        font-weight: 500;
        font-size: 11px;
        line-height: 22px;
        letter-spacing: -0.02em;
        color: #fff;
      }
    }
  }

  .like-pick {
    position: absolute;
    top: 10px;
    right: 10px;
    width: 32px;
    height: 32px;

    svg {
      width: 17px;
      height: 17px;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    .area-info {
      height: ${mixin.pxToVw("200")};
      padding: ${mixin.pxToVw("20")};

      .brand-name {
        gap: ${mixin.pxToVw("4")};
        margin-bottom: ${mixin.pxToVw("2")};
        font-size: ${mixin.pxToVw("18")};

        svg {
          width: ${mixin.pxToVw("18")};
          height: ${mixin.pxToVw("18")};
        }
      }

      .brand-name-en {
        margin-bottom: ${mixin.pxToVw("10")};
        font-size: ${mixin.pxToVw("13")};
      }

      .desc {
        margin-bottom: ${mixin.pxToVw("10")};
        font-size: ${mixin.pxToVw("13")};
      }

      .keyword-wrap {
        gap: ${mixin.pxToVw("4")};

        li {
          padding: ${mixin.pxToVw("0 8")};
          border-radius: ${mixin.pxToVw("6")};
          font-size: ${mixin.pxToVw("11")};
          line-height: ${mixin.pxToVw("22")};
        }
      }
    }

    .like-pick {
      top: ${mixin.pxToVw("10")};
      right: ${mixin.pxToVw("10")};
      width: ${mixin.pxToVw("32")};
      height: ${mixin.pxToVw("32")};

      svg {
        width: ${mixin.pxToVw("17")};
        height: ${mixin.pxToVw("17")};
      }
    }
  }
`;
