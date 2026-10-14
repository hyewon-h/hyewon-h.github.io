import { memo } from "react";
import Img from "@/components/common/Img";
import Text from "@/components/common/Text";
import { classNameBind } from "@/utils/commonUtils";
import * as S from "./style";

interface IProps {
  /** 서비스명 */
  text?: string;
  /** 원형 썸네일 이미지 */
  imgSrc?: string;
  /** 우상단 뉴 뱃지 */
  dot?: boolean;
  onClick?: () => void;
}

const LnbNewServiceItem = ({
  text = "",
  imgSrc = "",
  dot = false,
  onClick,
}: IProps) => {
  const cName = classNameBind(["lnb-new-service-item item", dot ? "dot" : ""]);

  return (
    <S.LnbNewServiceItem type="button" className={cName} onClick={onClick}>
      <Img src={imgSrc} alt={text} />
      <Text
        weight={500}
        size={12}
        lineHeight={13}
        letterSpacing="-0.6%"
        color="#000"
        className="text"
      >
        {text}
      </Text>
    </S.LnbNewServiceItem>
  );
};

export default memo(LnbNewServiceItem);
