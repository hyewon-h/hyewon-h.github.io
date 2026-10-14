import { memo } from "react";
import Skeleton from "@/components/common/Skeleton";
import * as S from "./style";

const ITEM_COUNT = 10;

/** 브랜드 목록 로딩 스켈레톤 */
const DesignerSkeleton = () => (
  <S.DesignerSkeleton>
    <ul className="area-brand-list">
      {Array.from({ length: ITEM_COUNT }, (_, i) => (
        <li className="item" key={i}>
          <Skeleton variant="circle" className="thum" />
          <div className="info">
            <Skeleton variant="rect" className="text01" />
            <Skeleton variant="rect" className="text02" />
          </div>
          <Skeleton variant="rect" className="myheart" />
        </li>
      ))}
    </ul>
  </S.DesignerSkeleton>
);

export default memo(DesignerSkeleton);
