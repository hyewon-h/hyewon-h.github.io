import styled from "styled-components";
import Button from "@/components/common/Button";
import { mixin } from "@/styles/index";

export const SortingBtn = styled(Button)`
  ${mixin.flex({ display: "inline-flex", align: "center" })};
  width: auto;
  height: auto;

  .text {
    font-size: 13px;
    line-height: 130%;
    color: #555;
  }

  .arrow {
    ${mixin.flex({ align: "center", justify: "center" })};
    width: 10px;
    height: 10px;
    margin-left: 1px;

    &::before {
      content: "";
      border-top: 4px solid #555;
      border-left: 3px solid transparent;
      border-right: 3px solid transparent;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    .text {
      font-size: ${mixin.pxToVw("13")};
    }

    .arrow {
      width: ${mixin.pxToVw("10")};
      height: ${mixin.pxToVw("10")};
      margin-left: ${mixin.pxToVw("1")};
    }
  }
`;
