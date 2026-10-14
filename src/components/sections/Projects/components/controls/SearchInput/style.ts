import styled from "styled-components";
import { mixin } from "@/styles/index";

export const SearchInput = styled.span`
  ${mixin.flex({ align: "center", justify: "space-between" })};
  position: relative;
  height: 40px;
  padding: 0 10px;
  border: 1px solid #e2e2e2;
  background-color: #fff;

  .input-wrapper {
    ${mixin.flex({ display: "inline-flex", align: "center" })};
    position: relative;
    width: 100%;
    height: 100%;
  }

  input {
    width: 100%;
    font-size: 14px;
    line-height: 130%;
    color: #000;
    border: 0;
    background-color: #fff;

    &:focus-visible {
      outline: none;
    }

    &::placeholder {
      color: #acacac;
    }

    &:not(:placeholder-shown) {
      padding-right: 32px;
    }
  }

  .btn-clear {
    position: absolute;
    top: 50%;
    right: 2px;
    transform: translateY(-50%);
    ${mixin.flex({ align: "center", justify: "center" })};
    width: 28px;
    height: 28px;

    .inner {
      position: relative;
      display: inline-block;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      background-color: #f6f6f6;

      &:before,
      &:after {
        content: "";
        position: absolute;
        top: 50%;
        left: 50%;
        width: 1.4px;
        height: 8px;
        background-color: #bbb;
        transform: translate(-50%, -50%) rotate(-45deg);
      }

      &:after {
        transform: translate(-50%, -50%) rotate(45deg);
      }
    }
  }

  .btn-search {
    ${mixin.flex({ align: "center", justify: "center" })};
    flex: none;
    width: 20px;
    height: 20px;

    svg {
      width: 16px;
      height: 16px;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    height: ${mixin.pxToVw("40")};
    padding: ${mixin.pxToVw("0 10")};

    input {
      font-size: ${mixin.pxToVw("14")};

      &:not(:placeholder-shown) {
        padding-right: ${mixin.pxToVw("32")};
      }
    }

    .btn-clear {
      width: ${mixin.pxToVw("28")};
      height: ${mixin.pxToVw("28")};

      .inner {
        width: ${mixin.pxToVw("16")};
        height: ${mixin.pxToVw("16")};

        &:before,
        &:after {
          height: ${mixin.pxToVw("8")};
        }
      }
    }

    .btn-search {
      width: ${mixin.pxToVw("20")};
      height: ${mixin.pxToVw("20")};

      svg {
        width: ${mixin.pxToVw("16")};
        height: ${mixin.pxToVw("16")};
      }
    }
  }
`;
