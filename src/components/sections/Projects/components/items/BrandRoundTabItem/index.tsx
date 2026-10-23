import { memo } from "react";
import { classNameBind } from "@/utils/commonUtils";
import Button from "@/components/common/Button";
import Text from "@/components/common/Text";
import Img from "@/components/common/Img";
import * as S from "./style";

interface IProps {
  brandName?: string;
  imgSrc?: string;
  value?: string;
  selectedValue?: string;
  onClick?: () => void;
}

/**
 * 원형 이미지 + 브랜드명 탭
 * - 선택 시 하단 바 + 원형 테두리 강조
 */
const BrandRoundTabItem = ({
  brandName = "",
  imgSrc = "",
  value,
  selectedValue,
  onClick,
}: IProps) => {
  const isActive = value !== undefined && value === selectedValue;

  return (
    <S.BrandRoundTabItem
      className={classNameBind(["brand-tab-item item", isActive ? "active" : ""])}
    >
      <Button
        className="btn"
        ariaPressed={isActive}
        {...(onClick && { onClick })}
      >
        <div className="img-wrap">
          <Img src={imgSrc} alt={brandName} />
        </div>
        <Text className="text" block align="center" ellipsis={1}>
          {brandName}
        </Text>
      </Button>
    </S.BrandRoundTabItem>
  );
};

export default memo(BrandRoundTabItem);
