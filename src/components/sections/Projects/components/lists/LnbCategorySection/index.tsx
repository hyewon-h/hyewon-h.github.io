import { memo } from "react";
import Img from "@/components/common/Img";
import Text from "@/components/common/Text";
import Button from "@/components/common/Button";
import { IconArrowRight01 } from "@/components/common/svg";
import * as S from "./style";

interface IProps {
  /** 1depth 카테고리명 */
  title?: string;
  /** 카테고리 대표 썸네일 */
  imgSrc?: string;
  /** 전체보기 이동 가능 여부 */
  hasAllLink?: boolean;
  /** 2depth 아이템 목록 */
  children?: React.ReactNode;
  /** 테마 전문관 아이템 목록 */
  themeNode?: React.ReactNode;
  /** 스크롤 위치 계산을 위한 ref */
  sectionRef?: (el: HTMLElement | null) => void;
  /** 전체보기 클릭 */
  onClickAll?: () => void;
}

const LnbCategorySection = ({
  title = "",
  imgSrc = "",
  hasAllLink = true,
  children,
  themeNode,
  sectionRef,
  onClickAll,
}: IProps) => (
  <S.LnbCategorySection className="lnb-category-section" ref={sectionRef}>
    <Button
      className="section-head"
      disabled={!hasAllLink}
      onClick={() => {
        if (hasAllLink) onClickAll?.();
      }}
    >
      <Img src={imgSrc} alt={title} />
      <span className="tit">{title}</span>
      {hasAllLink && <IconArrowRight01 className="arrow" />}
    </Button>

    <ul className="depth2-list">{children}</ul>

    {themeNode && (
      <div className="theme-area">
        <Text
          block
          weight={700}
          size={14}
          lineHeight="130%"
          letterSpacing="-0.6%"
          className="theme-tit"
        >
          테마전문관
        </Text>
        <div className="theme-list">{themeNode}</div>
      </div>
    )}
  </S.LnbCategorySection>
);

export default memo(LnbCategorySection);
