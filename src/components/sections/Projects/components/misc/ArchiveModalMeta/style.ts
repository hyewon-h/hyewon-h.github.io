import styled from "styled-components";
import { mixin } from "@/styles/index";

export const Head = styled.div`
  ${mixin.flex({ direction: "column", align: "stretch" })};
  gap: 8px;
  margin-bottom: 24px;

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("8")};
    margin-bottom: ${mixin.pxToVw("24")};
  }

  @media ${({ theme }) => theme.media.pc} {
    margin-bottom: 32px;
  }
`;

export const Name = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.gray900};

  @media ${({ theme }) => theme.media.smMax} {
    font-size: ${mixin.pxToVw("20")};
  }

  @media ${({ theme }) => theme.media.pc} {
    font-size: 22px;
  }
`;

export const Desc = styled.p`
  font-size: 14px;
  line-height: 165%;
  color: ${({ theme }) => theme.colors.gray600};

  @media ${({ theme }) => theme.media.smMax} {
    font-size: ${mixin.pxToVw("14")};
  }
`;

export const TagList = styled.ul`
  ${mixin.flex({ direction: "column" })};
  gap: 4px;
  margin-top: 4px;

  li {
    position: relative;
    padding-left: 14px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.gray700};

    &:before {
      content: "·";
      position: absolute;
      top: 0;
      left: 4px;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.gray700};
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("4")};
    margin-top: ${mixin.pxToVw("4")};

    li {
      padding-left: ${mixin.pxToVw("14")};
      font-size: ${mixin.pxToVw("13")};

      &:before {
        left: ${mixin.pxToVw("4")};
      }
    }
  }
`;

export const ViewCodeWrap = styled.div`
  margin-top: 32px;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.gray200};

  @media ${({ theme }) => theme.media.smMax} {
    margin-top: ${mixin.pxToVw("32")};
    padding-top: ${mixin.pxToVw("20")};
  }
`;

export const ViewCodeToggle = styled.button`
  ${mixin.flex({ align: "center", justify: "center" })};
  gap: 6px;
  width: 100%;
  height: 44px;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray700};
  border: 1px solid ${({ theme }) => theme.colors.gray300};
  transition: background 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.gray50};
  }

  svg {
    width: 14px;
    height: 14px;
    transition: transform 0.2s ease;
  }

  &[aria-expanded="true"] svg {
    transform: rotate(180deg);
  }

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("6")};
    height: ${mixin.pxToVw("44")};
    font-size: ${mixin.pxToVw("13")};

    svg {
      width: ${mixin.pxToVw("14")};
      height: ${mixin.pxToVw("14")};
    }
  }
`;

export const CopyButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 1;
  ${mixin.flex({ align: "center", justify: "center" })};
  width: 28px;
  height: 28px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.08);
  color: #9ca3af;
  transition:
    background 0.15s ease,
    color 0.15s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.16);
    color: #e5e7eb;
  }

  svg {
    width: 14px;
    height: 14px;
  }

  svg path {
    stroke: currentColor;
  }

  @media ${({ theme }) => theme.media.smMax} {
    top: ${mixin.pxToVw("8")};
    right: ${mixin.pxToVw("8")};
    width: ${mixin.pxToVw("28")};
    height: ${mixin.pxToVw("28")};
    border-radius: ${mixin.pxToVw("4")};

    svg {
      width: ${mixin.pxToVw("14")};
      height: ${mixin.pxToVw("14")};
    }
  }
`;

export const CodeBlock = styled.div`
  position: relative;
  margin-top: 12px;
  padding: 16px;
  border-radius: 4px;
  background: ${({ theme }) => theme.colors.gray900};
  overflow-x: auto;

  pre {
    margin: 0;
  }

  code {
    display: block;
    width: 100%;
    font-family: "SFMono-Regular", Menlo, Consolas, monospace;
    font-size: 12px;
    line-height: 165%;
    color: #e5e7eb;
    white-space: pre-wrap;
    word-break: break-word;

    .token.comment {
      color: #6a9955;
      font-style: italic;
    }
    .token.string,
    .token.attr-value {
      color: #ce9178;
    }
    .token.keyword {
      color: #c586c0;
    }
    .token.function {
      color: #dcdcaa;
    }
    .token.number,
    .token.boolean {
      color: #b5cea8;
    }
    .token.class-name,
    .token.maybe-class-name {
      color: #4ec9b0;
    }
    .token.tag,
    .token.builtin {
      color: #569cd6;
    }
    .token.attr-name {
      color: #9cdcfe;
    }
    .token.punctuation,
    .token.operator {
      color: #d4d4d4;
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    margin-top: ${mixin.pxToVw("12")};
    padding: ${mixin.pxToVw("16")};
    border-radius: ${mixin.pxToVw("4")};

    code {
      font-size: ${mixin.pxToVw("12")};
    }
  }

  /* PC는 화면이 넉넉하니 줄바꿈 대신 원래 들여쓰기를 유지하고 가로 스크롤로 본다 */
  @media ${({ theme }) => theme.media.pc} {
    code {
      width: max-content;
      min-width: 100%;
      white-space: pre;
      word-break: normal;
    }
  }
`;
