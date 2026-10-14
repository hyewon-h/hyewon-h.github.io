import { memo } from "react";
import Text from "@/components/common/Text";
import Button from "@/components/common/Button";
import { classNameBind } from "@/utils/commonUtils";
import * as S from "./style";

interface IProps {
  /** 2depth 카테고리명 */
  text?: string;
  /** 강조 노출 (랭킹 등) */
  bold?: boolean;
  /** 텍스트 뒤에 붙는 뱃지 문구 */
  badgeText?: string;
  onClick?: () => void;
}

const LnbDepth2Item = ({
  text = "",
  bold = false,
  badgeText,
  onClick,
}: IProps) => {
  const cName = classNameBind(["lnb-depth2-item item", bold ? "bold" : ""]);

  return (
    <S.LnbDepth2Item className={cName}>
      <Button className="btn" {...(onClick && { onClick })}>
        <Text
          weight={500}
          size={14}
          lineHeight={18}
          letterSpacing="-0.6%"
          className="text"
        >
          {text}
        </Text>
        {badgeText && (
          <Text
            weight={600}
            size={10}
            lineHeight="130%"
            letterSpacing="-0.6%"
            color="#FF2525"
            className="badge"
          >
            {badgeText}
          </Text>
        )}
      </Button>
    </S.LnbDepth2Item>
  );
};

export default memo(LnbDepth2Item);
