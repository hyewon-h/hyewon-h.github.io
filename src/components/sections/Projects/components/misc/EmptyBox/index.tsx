import { memo } from "react";
import { classNameBind } from "@/utils/commonUtils";
import Text from "@/components/common/Text";
import * as S from "./style";

interface IProps {
  /** 안내 문구 (줄바꿈은 <br /> 포함 노드로 전달) */
  msg?: React.ReactNode;
  className?: string;
}

const EmptyBox = ({ msg = "", className }: IProps) => (
  <S.EmptyBox className={classNameBind(["empty-box", className || ""])}>
    <Text paragraph className="msg">
      {msg}
    </Text>
  </S.EmptyBox>
);

export default memo(EmptyBox);
