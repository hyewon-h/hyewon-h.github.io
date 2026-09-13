import styled from "styled-components";
import { mixin } from "@/styles/index";

interface IProps {
  $error?: boolean;
  $clearable?: boolean;
}

export const InputWrapper = styled.div`
  ${mixin.flex({ direction: "column" })};
  gap: 4px;

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("4")};
  }
`;

export const InputInner = styled.div`
  position: relative;
  ${mixin.flex({ align: "center" })};
  width: 100%;
`;

export const ClearButton = styled.button`
  position: absolute;
  right: 10px;
  ${mixin.flex({ align: "center", justify: "center" })};
  color: ${({ theme }) => theme.colors.gray400};

  &:hover {
    color: ${({ theme }) => theme.colors.gray600};
  }

  @media ${({ theme }) => theme.media.smMax} {
    right: ${mixin.pxToVw("10")};
  }

  @media ${({ theme }) => theme.media.pc} {
    right: 12px;
  }
`;

export const InputField = styled.input<IProps>`
  width: 100%;
  height: 40px;
  padding: ${({ $clearable }) => ($clearable ? "0 36px 0 16px" : "0 16px")};
  border: 1px solid
    ${({ $error, theme }) => ($error ? "#ff4757" : theme.colors.gray300)};
  font-size: 14px;
  background: #fff;

  &:focus {
    outline: none;
    border-color: ${({ $error, theme }) =>
      $error ? "#ff4757" : theme.colors.black};
  }

  &:disabled {
    background: ${({ theme }) => theme.colors.gray100};
    color: ${({ theme }) => theme.colors.gray500};
    cursor: not-allowed;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.gray400};
  }

  @media ${({ theme }) => theme.media.smMax} {
    height: ${mixin.pxToVw("40")};
    padding: ${({ $clearable }) =>
      $clearable ? mixin.pxToVw("0 36 0 16") : mixin.pxToVw("0 16")};
    font-size: ${mixin.pxToVw("14")};
  }
`;

export const ErrorMessage = styled.span`
  color: #ff4757;
  font-size: 14px;
  margin-top: 4px;

  @media ${({ theme }) => theme.media.smMax} {
    font-size: ${mixin.pxToVw("14")};
    margin-top: ${mixin.pxToVw("4")};
  }

  @media ${({ theme }) => theme.media.pc} {
    font-size: 14px;
    margin-top: 5px;
  }
`;
