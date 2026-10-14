import { memo } from "react";
import Img from "@/components/common/Img";
import Text from "@/components/common/Text";
import { IconArrowRight01 } from "@/components/common/svg";
import * as S from "./style";

interface IProps {
  /** 테마 전문관명 */
  text?: string;
  /** 썸네일 이미지 */
  imgSrc?: string;
  onClick?: () => void;
}

const LnbNewThemeItem = ({ text = "", imgSrc = "", onClick }: IProps) => (
  <S.LnbNewThemeItem
    className="lnb-theme-item item"
    {...(onClick && { onClick })}
  >
    <Img src={imgSrc} alt={text} />
    <Text
      weight={500}
      size={14}
      lineHeight="130%"
      letterSpacing="-0.6%"
      className="text"
    >
      {text}
    </Text>
    <IconArrowRight01 className="arrow" />
  </S.LnbNewThemeItem>
);

export default memo(LnbNewThemeItem);
