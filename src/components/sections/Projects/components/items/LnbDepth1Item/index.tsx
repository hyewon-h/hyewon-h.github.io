import { memo } from "react";
import Button from "@/components/common/Button";
import { classNameBind } from "@/utils/commonUtils";
import * as S from "./style";

interface IProps {
  /** 1depth 카테고리명 */
  text?: string;
  /** 현재 보고 있는 카테고리 여부 */
  active?: boolean;
  /** 우측 상단 뉴 뱃지(빨간 점) */
  dot?: boolean;
  /** 활성 항목을 보이게 스크롤하기 위한 ref */
  itemRef?: (el: HTMLLIElement | null) => void;
  onClick?: () => void;
}

const LnbDepth1Item = ({
  text = "",
  active = false,
  dot = false,
  itemRef,
  onClick,
}: IProps) => {
  const cName = classNameBind([
    "lnb-depth1-item item",
    active ? "active" : "",
    dot ? "dot" : "",
  ]);

  return (
    <S.LnbDepth1Item className={cName} ref={itemRef}>
      <Button className="btn" {...(onClick && { onClick })}>
        {text}
      </Button>
    </S.LnbDepth1Item>
  );
};

export default memo(LnbDepth1Item);
