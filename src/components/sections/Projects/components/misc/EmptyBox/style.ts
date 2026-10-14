import styled from "styled-components";
import { mixin } from "@/styles/index";

export const EmptyBox = styled.div`
  text-align: center;
  padding: 60px 48px;

  .msg {
    font-size: 16px;
    line-height: 130%;
    color: #999;
  }

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("60 48")};

    .msg {
      font-size: ${mixin.pxToVw("16")};
    }
  }
`;
