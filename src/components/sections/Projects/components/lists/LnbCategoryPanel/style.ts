import styled from "styled-components";
import { mixin } from "@/styles/index";

export const LnbCategoryPanel = styled.div`
  ${mixin.flex({
    justify: "flex-start",
    align: "stretch",
  })};
  flex: 1 1 auto;
  min-height: 0;
  background-color: #fff;
  border-top: 1px solid #eee;

  .depth1-area {
    position: relative;
    flex: 0 0 auto;
    width: 114px;
    background-color: #f4f4f4;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }

    .depth1-list {
      padding-bottom: 90px;
    }
  }

  .depth2-area {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    background-color: #fff;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    .depth1-area {
      width: ${mixin.pxToVw("114")};

      .depth1-list {
        padding-bottom: ${mixin.pxToVw("90")};
      }
    }
  }
`;
