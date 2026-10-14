import styled from "styled-components";
import {
  CheckboxWrapper,
  CheckboxCustom,
  CheckboxLabel,
} from "@/components/common/Checkbox/style";
import { mixin } from "@/styles/index";

export const SortingBar = styled.div`
  ${mixin.flex({ align: "center", justify: "space-between" })};
  padding: 16px;

  .chk-item {
    ${CheckboxWrapper} {
      gap: 6px;
    }

    ${CheckboxCustom} {
      width: 16px;
      height: 16px;
      border: 1px solid #e2e2e2;
      border-radius: 0;
      background-color: #fff;
    }

    input:checked + ${CheckboxCustom} {
      background-color: #000;
      border-color: #000;
    }

    ${CheckboxLabel} {
      font-size: 13px;
      color: #555;
    }
  }

  .area-sorting {
    ${mixin.flex({ align: "center", justify: "flex-end" })};
    margin-left: auto;
    column-gap: 12px;
  }

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("16")};

    .chk-item {
      ${CheckboxWrapper} {
        gap: ${mixin.pxToVw("6")};
      }

      ${CheckboxCustom} {
        width: ${mixin.pxToVw("16")};
        height: ${mixin.pxToVw("16")};
      }

      ${CheckboxLabel} {
        font-size: ${mixin.pxToVw("13")};
      }
    }

    .area-sorting {
      column-gap: ${mixin.pxToVw("12")};
    }
  }
`;
