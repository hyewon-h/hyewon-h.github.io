import styled from "styled-components";
import { mixin } from "@/styles/index";

export const CheckboxWrapper = styled.label`
  ${mixin.flex({ display: "inline-flex", align: "center" })};
  gap: 8px;
  cursor: pointer;
  position: relative;

  &:has(input:disabled) {
    cursor: not-allowed;
    opacity: 0.6;
  }

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("8")};
  }
`;

export const CheckboxInput = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
`;

export const CheckboxCustom = styled.div`
  width: 18px;
  height: 18px;
  border: 1px solid ${({ theme }) => theme.colors.gray300};
  border-radius: 4px;
  position: relative;
  ${mixin.flex({ align: "center", justify: "center" })};

  ${CheckboxInput}:checked + & {
    background: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
  }

  ${CheckboxInput}:focus + & {
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.primaryLight};
  }

  @media ${({ theme }) => theme.media.smMax} {
    width: ${mixin.pxToVw("18")};
    height: ${mixin.pxToVw("18")};
    border-radius: ${mixin.pxToVw("4")};
  }
`;

export const CheckIcon = styled.span`
  color: white;
  font-size: 12px;
  font-weight: bold;
  opacity: 0;
  transform: scale(0);

  ${CheckboxInput}:checked ~ ${CheckboxCustom} & {
    opacity: 1;
    transform: scale(1);
  }

  @media ${({ theme }) => theme.media.smMax} {
    font-size: ${mixin.pxToVw("12")};
  }
`;

export const CheckboxLabel = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.gray700};
  user-select: none;

  @media ${({ theme }) => theme.media.smMax} {
    font-size: ${mixin.pxToVw("14")};
  }
`;
