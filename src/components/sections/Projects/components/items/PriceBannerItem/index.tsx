import { memo } from "react";
import Text from "@/components/common/Text";
import Img from "@/components/common/Img";
import * as S from "./style";

interface IProps {
  /** 가격 등 하단 타이틀 */
  title?: string;
  imgSrc?: string;
  /** 단독 상품 뱃지 */
  exclusive?: boolean;
  onClick?: () => void;
}

/**
 * 이미지 위 하단에 가격을 얹은 상품 썸네일
 */
const PriceBannerItem = ({
  title = "",
  imgSrc = "",
  exclusive = false,
  onClick,
}: IProps) => (
  <S.PriceBannerItem className="price-banner-item item">
    <S.AreaClick className="area-img" {...(onClick && { onClick })}>
      <Img src={imgSrc} alt={title} />
      <div className="area-info">
        <Text className="title" ellipsis={1}>
          {title}
        </Text>
      </div>
      {exclusive && (
        <div className="emblem-area">
          <span className="emblem">ONLY</span>
        </div>
      )}
    </S.AreaClick>
  </S.PriceBannerItem>
);

export default memo(PriceBannerItem);
