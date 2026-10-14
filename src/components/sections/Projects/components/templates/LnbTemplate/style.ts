import styled from "styled-components";
import { mixin } from "@/styles/index";

export const LnbTemplate = styled.div`
  ${mixin.flex({ direction: "column", align: "stretch" })};
  height: 100%;
  background-color: #fff;
  overflow: hidden;

  .lnb-service-bar {
    flex: 0 0 auto;
    background-color: #fff;

    &.item-auto .inner-items-scrollBar {
      width: max-content;
      flex-wrap: nowrap;
    }
  }
`;
