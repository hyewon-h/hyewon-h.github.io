import { memo } from "react";
import Text from "@/components/common/Text";
import Img from "@/components/common/Img";
import LikeBtn from "@/components/sections/Projects/components/buttons/LikeBtn";
import * as S from "./style";

interface IProps {
  title?: string;
  subTitle?: string;
  imgSrc?: string;
  /** 마이하트(찜) 여부 - 없으면 하트 버튼 미노출 */
  myHeartItem?: boolean;
  onClick?: () => void;
  /** 하트 클릭 */
  onClickBrandHeart?: () => void;
}

const RecoBannerItem = ({
  title = "",
  subTitle = "",
  imgSrc = "",
  myHeartItem,
  onClick,
  onClickBrandHeart,
}: IProps) => (
  <S.RecoBannerItem className="reco-banner-item item">
    <S.AreaClick className="area-img" {...(onClick && { onClick })}>
      <Img src={imgSrc} alt={title} />
    </S.AreaClick>
    <S.AreaInfo className="area-info">
      <S.AreaClick className="area-click" {...(onClick && { onClick })}>
        <Text className="title">{title}</Text>
        <Text className="sub-title">{subTitle}</Text>
      </S.AreaClick>
      {myHeartItem !== undefined && (
        <LikeBtn
          active={myHeartItem}
          onClick={(e) => {
            e.stopPropagation();
            onClickBrandHeart?.();
          }}
        />
      )}
    </S.AreaInfo>
  </S.RecoBannerItem>
);

export default memo(RecoBannerItem);
