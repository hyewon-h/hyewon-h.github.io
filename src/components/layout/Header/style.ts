import styled from "styled-components";
import { mixin } from "@/styles/index";

export const HeaderWrapper = styled.header<{ $isScrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 50px;
  background-color: ${({ $isScrolled }) =>
    $isScrolled ? "rgba(255, 255, 255, 0.8)" : "transparent"};
  backdrop-filter: ${({ $isScrolled }) => ($isScrolled ? "blur(4px)" : "none")};
  box-shadow: ${({ $isScrolled }) =>
    $isScrolled ? "0 1px 0 rgba(0, 0, 0, 0.08)" : "none"};
  transition:
    background-color 0.3s,
    box-shadow 0.3s,
    backdrop-filter 0.3s;

  @media ${({ theme }) => theme.media.smMax} {
    height: ${mixin.pxToVw("50")};
  }

  @media ${({ theme }) => theme.media.pc} {
    height: 70px;
  }
`;

export const HeaderInner = styled.div`
  ${mixin.flex({ align: "center", justify: "space-between" })};
  height: 100%;
  max-width: 1326px;
  margin: 0 auto;
  padding: 0 20px;

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("0 20")};
  }

  @media ${({ theme }) => theme.media.pc} {
    padding: 0 40px;
  }
`;

export const Logo = styled.a`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray900};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media ${({ theme }) => theme.media.smMax} {
    font-size: ${mixin.pxToVw("20")};
  }

  @media ${({ theme }) => theme.media.pc} {
    font-size: 20px;
  }
`;

export const DesktopNav = styled.div`
  display: none;

  @media ${({ theme }) => theme.media.pc} {
    display: block;
  }
`;

export const HamburgerButton = styled.button`
  ${mixin.flex({ direction: "column", justify: "center" })};
  gap: 5px;
  width: 20px;
  height: 40px;

  @media ${({ theme }) => theme.media.smMax} {
    gap: ${mixin.pxToVw("5")};
    width: ${mixin.pxToVw("20")};
    height: ${mixin.pxToVw("40")};
  }

  @media ${({ theme }) => theme.media.pc} {
    display: none;
  }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 101;
  background-color: rgba(0, 0, 0, 0.4);
`;

export const MobileNav = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 102;
  width: 260px;
  background-color: ${({ theme }) => theme.colors.white};
  transform: translateX(${({ $isOpen }) => ($isOpen ? "0" : "100%")});
  transition: transform 0.3s ease;

  @media ${({ theme }) => theme.media.smMax} {
    width: ${mixin.pxToVw("260")};
  }

  @media ${({ theme }) => theme.media.pc} {
    display: none;
  }
`;

export const MobileNavInner = styled.div`
  ${mixin.flex({ direction: "column" })};
  height: 100%;
  padding: 20px;

  nav ul {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  nav ul a {
    font-size: 14px;
    padding: 12px 16px;
    width: 100%;
  }

  @media ${({ theme }) => theme.media.smMax} {
    padding: ${mixin.pxToVw("20")};

    nav ul {
      gap: ${mixin.pxToVw("4")};
    }

    nav ul a {
      font-size: ${mixin.pxToVw("14")};
      padding: ${mixin.pxToVw("12 16")};
    }
  }
`;

export const MobileNavClose = styled.button`
  align-self: flex-end;
  width: 36px;
  height: 36px;

  @media ${({ theme }) => theme.media.smMax} {
    width: ${mixin.pxToVw("36")};
    height: ${mixin.pxToVw("36")};
  }
`;
