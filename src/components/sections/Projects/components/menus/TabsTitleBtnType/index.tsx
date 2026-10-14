import { memo } from "react";
import Button from "@/components/common/Button";
import { classNameBind } from "@/utils/commonUtils";
import * as S from "./style";

export interface ITabItem {
  value: string;
  label: string;
  hasDot?: boolean;
}

interface IProps {
  tabs: ITabItem[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

/** 헤더 타이틀 자리에 들어가는 텍스트 버튼형 탭 (예: 카테고리 / 브랜드) */
const TabsTitleBtnType = ({ tabs, activeTab, setActiveTab }: IProps) => (
  <S.TabsTitleBtnType className="tabs-title-btn">
    {tabs.map((tab) => (
      <li
        key={tab.value}
        className={classNameBind([
          activeTab === tab.value ? "active" : "",
          tab.hasDot ? "has-dot" : "",
        ])}
      >
        <Button className="btn" onClick={() => setActiveTab(tab.value)}>
          {tab.label}
        </Button>
      </li>
    ))}
  </S.TabsTitleBtnType>
);

export default memo(TabsTitleBtnType);
