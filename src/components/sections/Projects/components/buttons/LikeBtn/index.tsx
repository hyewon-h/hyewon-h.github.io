import { memo, useState } from "react";
import { classNameBind } from "@/utils/commonUtils";
import { IconHeart } from "@/components/common/svg";
import * as S from "./style";

interface IProps {
  /** 찜 여부 */
  active?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

const LikeBtn = ({ active = false, onClick }: IProps) => {
  // 직접 눌러서 찜할 때만 모션 (처음부터 찜된 상태는 모션 없이 노출)
  const [isMotion, setIsMotion] = useState(false);

  return (
    <S.LikeBtn
      className={classNameBind([
        "like-pick",
        active ? "active" : "",
        active && isMotion ? "motion" : "",
      ])}
      label={active ? "찜 해제" : "찜 하기"}
      ariaPressed={active}
      icon={<IconHeart />}
      onClick={(e) => {
        if (!active) setIsMotion(true);
        onClick?.(e);
      }}
    />
  );
};

export default memo(LikeBtn);
