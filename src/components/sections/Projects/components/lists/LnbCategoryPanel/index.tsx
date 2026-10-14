import { memo } from "react";
import * as S from "./style";

interface IProps {
  /** 좌측 1depth 리스트 (고정 영역) */
  navNode?: React.ReactNode;
  /** 우측 2depth 컨텐츠 (스크롤 영역) */
  children?: React.ReactNode;
  /** 우측 스크롤 영역 ref - 스크롤 위치 제어/감지용 */
  scrollRef?: React.RefObject<HTMLDivElement | null>;
  /** 좌측 1depth 영역 ref - 활성 항목 동반 스크롤용 */
  navScrollRef?: React.RefObject<HTMLDivElement | null>;
}

/**
 * LNB 카테고리 2단 패널
 * - 좌측 1depth 고정, 우측 2depth만 세로 스크롤
 * - 높이는 부모(flex column)의 남은 영역을 채움
 */
const LnbCategoryPanel = ({
  navNode,
  children,
  scrollRef,
  navScrollRef,
}: IProps) => (
  <S.LnbCategoryPanel className="lnb-category-panel">
    <div className="depth1-area" ref={navScrollRef}>
      {navNode}
    </div>
    <div className="depth2-area" ref={scrollRef}>
      {children}
    </div>
  </S.LnbCategoryPanel>
);

export default memo(LnbCategoryPanel);
