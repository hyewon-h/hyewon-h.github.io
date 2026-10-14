import styled from "styled-components";
import { mixin } from "@/styles/index";

export const ContTitle = styled.div`
  position: relative;
  padding: 0 16px 8px;
  text-align: left;

  .title {
    ${mixin.ellipsis(2)};
  }

  .main-title {
    display: block;
    font-size: 17px;
    font-weight: 600;
    line-height: 130%;
  }

  .sub-title {
    display: block;
    margin-top: 4px;
    line-height: 130%;
  }

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("0 16 8")};

    .main-title {
      font-size: ${mixin.pxToVw("17")};
    }

    .sub-title {
      margin-top: ${mixin.pxToVw("4")};
    }
  }
`;
