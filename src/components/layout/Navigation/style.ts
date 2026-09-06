import styled from "styled-components";
import { mixin } from "@/styles/index";

export const NavList = styled.ul`
  ${mixin.flex({ align: "center" })};
  gap: 8px;

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("8")};
  }

  @media ${({ theme }) => theme.media.pc} {
    gap: 4px;
  }
`;

export const NavItem = styled.li``;

export const NavLink = styled.a<{ $isActive: boolean }>`
  display: block;
  padding: 8px 12px;
  font-size: 15px;
  font-weight: ${({ $isActive }) => ($isActive ? 600 : 400)};
  color: ${({ $isActive, theme }) =>
    $isActive ? theme.colors.primary : theme.colors.gray700};
  border-radius: 4px;
  transition:
    color 0.2s,
    background-color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("8 12")};
    font-size: ${mixin.pxToVw("15")};
    border-radius: ${mixin.pxToVw("4")};
  }

  @media ${({ theme }) => theme.media.pc} {
    font-size: 14px;
  }
`;
