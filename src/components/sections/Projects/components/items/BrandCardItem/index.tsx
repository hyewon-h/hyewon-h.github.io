import { memo } from "react";
import Text from "@/components/common/Text";
import Img from "@/components/common/Img";
import { IconArrowRight01 } from "@/components/common/svg";
import LikeBtn from "@/components/sections/Projects/components/buttons/LikeBtn";
import * as S from "./style";

interface IProps {
  brandName?: string;
  brandNameEn?: string;
  desc?: string;
  imgSrc?: string;
  keywords?: string[];
  /** 마이하트(찜) 여부 */
  myHeartItem?: boolean;
  onClick?: () => void;
  /** 하트 클릭 */
  onClickLike?: () => void;
}

/**
 * 브랜드 소개 카드
 * - 이미지 위 하단 그라데이션에 브랜드명/영문명/소개(3줄)/키워드
 */
const BrandCardItem = ({
  brandName = "",
  brandNameEn = "",
  desc = "",
  imgSrc = "",
  keywords,
  myHeartItem = false,
  onClick,
  onClickLike,
}: IProps) => (
  <S.BrandCardItem className="brand-card-item">
    <S.AreaClick className="area-img" {...(onClick && { onClick })}>
      <Img src={imgSrc} alt={brandName} />
      <div className="area-info">
        <Text className="brand-name">
          {brandName}
          <IconArrowRight01 />
        </Text>
        <Text className="brand-name-en">{brandNameEn}</Text>
        <Text className="desc" ellipsis={3}>
          {desc}
        </Text>
        {keywords && keywords.length > 0 && (
          <ul className="keyword-wrap">
            {keywords.map((keyword) => (
              <li key={keyword}># {keyword}</li>
            ))}
          </ul>
        )}
      </div>
    </S.AreaClick>
    <LikeBtn
      heartColor="bgBlack"
      active={myHeartItem}
      onClick={(e) => {
        e.stopPropagation();
        onClickLike?.();
      }}
    />
  </S.BrandCardItem>
);

export default memo(BrandCardItem);
