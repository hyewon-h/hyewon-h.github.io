import styled from "styled-components";
import Button from "@/components/common/Button";
import { mixin } from "@/styles/index";

export const LnbNewThemeItem = styled(Button)`
  ${mixin.flex({ display: "inline-flex", align: "center" })};
  width: 100%;
  gap: 7px;

  .img {
    flex: 0 0 auto;
    width: 38px;
    height: 38px;
    border-radius: 4px;
    overflow: hidden;
    background-color: #eee;
  }

  .text {
    flex: 1 1 auto;
    text-align: left;
  }

  .arrow {
    flex: 0 0 auto;
    width: 14px;
    height: 14px;
  }

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("7")};

    .img {
      width: ${mixin.pxToVw("38")};
      height: ${mixin.pxToVw("38")};
      border-radius: ${mixin.pxToVw("4")};
    }

    .arrow {
      width: ${mixin.pxToVw("14")};
      height: ${mixin.pxToVw("14")};
    }
  }
`;
