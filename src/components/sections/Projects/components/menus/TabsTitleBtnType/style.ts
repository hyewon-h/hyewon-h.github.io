import styled from "styled-components";
import { mixin } from "@/styles/index";

export const TabsTitleBtnType = styled.ul`
  ${mixin.flex({ align: "center", justify: "center" })};
  gap: 12px;
  height: 100%;

  li {
    position: relative;

    &.has-dot::after {
      content: "";
      display: inline-block;
      border-radius: 50%;
      background-color: #fa5500;
      width: 4px;
      height: 4px;
      margin-left: 2px;
      transform: translateY(-12px);
    }

    &.active .btn {
      color: #000;
    }

    .btn {
      position: relative;
      font-size: 18px;
      font-weight: 600;
      color: #bbb;
      line-height: 130%;
    }
  }
`;
