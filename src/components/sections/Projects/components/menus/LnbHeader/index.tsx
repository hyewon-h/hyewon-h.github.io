import { memo } from "react";
import Button from "@/components/common/Button";
import { IconSearch, IconShoppingBag } from "@/components/common/svg";
import TabsTitleBtnType from "@/components/sections/Projects/components/menus/TabsTitleBtnType";
import * as S from "./style";

export type LnbTab = "category" | "brand";

const LNB_TABS: { value: LnbTab; label: string }[] = [
  { value: "category", label: "카테고리" },
  { value: "brand", label: "브랜드" },
];

interface IProps {
  /** 현재 탭 */
  activeTab: LnbTab;
  /** 다른 탭 클릭 */
  onChangeTab?: (tab: LnbTab) => void;
}

/** LNB/브랜드 페이지 공통 헤더 (탭 + 검색/장바구니) */
const LnbHeader = ({ activeTab, onChangeTab }: IProps) => (
  <S.LnbHeader className="lnb-header">
    <TabsTitleBtnType
      activeTab={activeTab}
      setActiveTab={(value: string) => {
        const tab = LNB_TABS.find((v) => v.value === value);
        if (tab && tab.value !== activeTab) onChangeTab?.(tab.value);
      }}
      tabs={LNB_TABS}
    />
    <div className="area-right">
      <Button className="btn-search" label="검색" icon={<IconSearch />} />
      <Button
        className="btn-cart"
        label="장바구니 바로가기"
        icon={<IconShoppingBag />}
      />
    </div>
  </S.LnbHeader>
);

export default memo(LnbHeader);
