import { memo } from "react";
import Text from "@/components/common/Text";
import * as S from "./style";

interface IProps {
  title?: React.ReactNode;
  titleColor?: string;
  subTitle?: string;
  subTitleColor?: string;
}

/**
 * 컨텐츠 영역 타이틀
 * - Projects 섹션의 .section-title 스타일과 겹치지 않도록 cont-title 사용
 */
const ContTitle = ({
  title,
  titleColor = "#000",
  subTitle,
  subTitleColor = "#777",
}: IProps) => (
  <S.ContTitle className="cont-title">
    <h3 className="title">
      <Text color={titleColor} className="main-title">
        {title}
      </Text>
      {subTitle && (
        <Text size={14} color={subTitleColor} className="sub-title">
          {subTitle}
        </Text>
      )}
    </h3>
  </S.ContTitle>
);

export default memo(ContTitle);
