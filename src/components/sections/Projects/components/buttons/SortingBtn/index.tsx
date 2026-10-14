import { memo } from "react";
import { classNameBind } from "@/utils/commonUtils";
import Text from "@/components/common/Text";
import * as S from "./style";

interface IProps {
  /** 현재 정렬명 */
  text?: string;
  className?: string;
  onClick?: () => void;
}

const SortingBtn = ({ text = "", className, onClick }: IProps) => (
  <S.SortingBtn
    className={classNameBind(["sorting-btn", className || ""])}
    {...(onClick && { onClick })}
  >
    <Text className="text">{text}</Text>
    <span className="arrow" aria-hidden="true" />
  </S.SortingBtn>
);

export default memo(SortingBtn);
