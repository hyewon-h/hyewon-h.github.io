import { memo } from "react";
import { classNameBind } from "@/utils/commonUtils";
import Button from "@/components/common/Button";
import Text from "@/components/common/Text";
import Img from "@/components/common/Img";
import LikeBtn from "@/components/sections/Projects/components/buttons/LikeBtn";
import * as S from "./style";

interface IProps {
  imgSrc?: string;
  brandNameKo?: string;
  brandNameEn?: string;
  /** 단독 등 태그 */
  tag?: string;
  /** 마이하트(찜) 여부 */
  myHeartItem?: boolean;
  className?: string;
  onClick?: () => void;
  /** 하트 클릭 */
  onClickBrandHeart?: () => void;
}

const MyHeartBrandItem = ({
  imgSrc,
  brandNameKo = "",
  brandNameEn = "",
  tag,
  myHeartItem = false,
  className,
  onClick,
  onClickBrandHeart,
}: IProps) => {
  const cName = classNameBind(["heart-brand-item item", className || ""]);

  return (
    <S.MyHeartBrandItem className={cName}>
      <Button className="area-click" {...(onClick && { onClick })}>
        {imgSrc && <Img src={imgSrc} alt={brandNameKo} className="thumbnail" />}
        <div className="textBox">
          <div className="top-area">
            <Text className="name-ko" ellipsis={1}>
              {brandNameKo}
            </Text>
            {tag && <Text className="tag">{tag}</Text>}
          </div>
          <Text className="name-en" ellipsis={1}>
            {brandNameEn}
          </Text>
        </div>
      </Button>
      <LikeBtn
        active={myHeartItem}
        onClick={(e) => {
          e.stopPropagation();
          onClickBrandHeart?.();
        }}
      />
    </S.MyHeartBrandItem>
  );
};

export default memo(MyHeartBrandItem);
