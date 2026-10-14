import styled from "styled-components";
import Button from "@/components/common/Button";
import { mixin } from "@/styles/index";

export const AreaClick = styled(Button)`
  display: block;
  width: 100%;
  position: relative;
  z-index: 0;
`;

export const AreaInfo = styled.span`
  position: relative;
  display: block;
  text-align: left;

  .area-click {
    text-align: left;
    padding: 8px 4px 0 4px;
  }

  .sub-title,
  .title {
    display: block;
    line-height: 130%;
    ${mixin.ellipsis(1)};
  }

  .title {
    font-weight: 600;
    font-size: 16px;
    padding-right: 20px;
  }

  .sub-title {
    margin-top: 2px;
    font-size: 12px;
    color: #777;
  }

  .like-pick {
    position: absolute;
    top: 1px;
    right: -4px;
    width: 34px;
    height: 34px;
    z-index: 1;
  }

  @media ${({ theme }) => theme.media.smMax} {
    .area-click {
      padding: ${mixin.pxToVw("8 4 0 4")};
    }

    .title {
      font-size: ${mixin.pxToVw("16")};
      padding-right: ${mixin.pxToVw("20")};
    }

    .sub-title {
      margin-top: ${mixin.pxToVw("2")};
      font-size: ${mixin.pxToVw("12")};
    }

    .like-pick {
      top: ${mixin.pxToVw("1")};
      right: ${mixin.pxToVw("-4")};
      width: ${mixin.pxToVw("34")};
      height: ${mixin.pxToVw("34")};
    }
  }
`;

export const RecoBannerItem = styled.div`
  .area-img .img {
    padding-bottom: 120%;

    &:after {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      display: block;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.03);
    }
  }
`;
