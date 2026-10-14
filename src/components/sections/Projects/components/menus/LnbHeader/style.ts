import styled from "styled-components";
import { mixin } from "@/styles/index";

export const LnbHeader = styled.header`
  ${mixin.flex({ align: "center", justify: "space-between" })};
  flex: 0 0 auto;
  height: 50px;
  padding-right: 10.5px;
  background-color: #fff;

  .tabs-title-btn {
    margin-left: 20px;
  }

  .area-right {
    ${mixin.flex({ align: "center" })};
    gap: 6px;

    .btn-search,
    .btn-cart {
      ${mixin.flex({
        display: "inline-flex",
        align: "center",
        justify: "center",
      })};
      width: 32px;
      height: 32px;
    }
  }
`;
