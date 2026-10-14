import styled from "styled-components";
import { mixin } from "@/styles/index";

export const LnbDepth2Item = styled.li`
  .btn {
    display: block;
    width: 100%;
    padding: 8px 0 8px 6px;
    text-align: left;
  }

  &.bold .text {
    font-weight: 700;
  }

  .badge {
    display: inline-block;
    vertical-align: middle;
    white-space: nowrap;
    padding: 1px 5px;
    border-radius: 100px;
    margin-left: 4px;
    background-color: #ffe8e8;
  }

  @media ${({ theme }) => theme.media.smMax} {
    .btn {
      padding: ${mixin.pxToVw("8 0 8 6")};
    }

    .badge {
      margin-left: ${mixin.pxToVw("4")};
      padding: ${mixin.pxToVw("1 5")};
      border-radius: ${mixin.pxToVw("100")};
    }
  }
`;
