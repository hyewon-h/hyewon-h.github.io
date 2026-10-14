import { memo } from "react";
import { classNameBind } from "@/utils/commonUtils";
import * as S from "./style";

interface IProps {
  className?: string;
  /** 좌측 체크박스 영역 */
  chkItem?: React.ReactNode;
  /** 우측 정렬 버튼 영역 */
  items?: React.ReactNode;
}

const SortingBar = ({ chkItem, className, items }: IProps) => (
  <S.SortingBar className={classNameBind(["sorting-bar", className || ""])}>
    {chkItem && <span className="chk-item">{chkItem}</span>}
    {items && <div className="area-sorting">{items}</div>}
  </S.SortingBar>
);

export default memo(SortingBar);
