import styled from "styled-components";
import Button from "@/components/common/Button";
import { mixin } from "@/styles/index";

export const AreaClick = styled(Button)`
  display: block;
  width: 100%;
  position: relative;
  z-index: 0;
`;

export const PriceBannerItem = styled.div`
  position: relative;

  .area-img .img {
    padding-bottom: 132.69230769%;

    &:after {
      content: "";
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.03);
    }
  }

  .area-info {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 10px;
    background: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.6) 100%
    );
    text-align: left;

    .title {
      font-weight: 600;
      font-size: 13px;
      line-height: 130%;
      color: #fff;
    }
  }

  .emblem-area {
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 50px;
    background: linear-gradient(
      to bottom left,
      rgba(0, 0, 0, 0.15) 0%,
      rgba(0, 0, 0, 0) 55%
    );

    .emblem {
      position: absolute;
      top: 8px;
      right: 7px;
      font-weight: 700;
      font-size: 10px;
      line-height: 1;
      letter-spacing: 0.04em;
      color: #fff;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    .area-info {
      padding: ${mixin.pxToVw("10")};

      .title {
        font-size: ${mixin.pxToVw("13")};
      }
    }

    .emblem-area {
      height: ${mixin.pxToVw("50")};

      .emblem {
        top: ${mixin.pxToVw("8")};
        right: ${mixin.pxToVw("7")};
        font-size: ${mixin.pxToVw("10")};
      }
    }
  }
`;
