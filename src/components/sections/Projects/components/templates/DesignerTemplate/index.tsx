import React, { memo, useCallback, useEffect, useMemo, useState } from "react";
import {
  ProjectBrand,
  ProjectBrandFilter,
  ProjectRisingBrand,
  ProjectSortOption,
} from "@/data/types";
import { getHangulSearchRegex } from "@/utils/commonUtils";
import Checkbox from "@/components/common/Checkbox";
import ItemsScrollBar from "@/components/common/ItemsScrollBar";
import MenuBarSwiper from "@/components/common/MenuBarSwiper";
import LnbHeader, {
  type LnbTab,
} from "@/components/sections/Projects/components/menus/LnbHeader";
import SearchInput from "@/components/sections/Projects/components/controls/SearchInput";
import SortingBar from "@/components/sections/Projects/components/filters/SortingBar";
import SortingBtn from "@/components/sections/Projects/components/buttons/SortingBtn";
import SortingModal from "@/components/sections/Projects/components/modals/SortingModal";
import MyHeartBrandItem from "@/components/sections/Projects/components/items/MyHeartBrandItem";
import RecoBannerItem from "@/components/sections/Projects/components/items/RecoBannerItem";
import ContTitle from "@/components/sections/Projects/components/texts/ContTitle";
import EmptyBox from "@/components/sections/Projects/components/misc/EmptyBox";
import DesignerSkeleton from "@/components/sections/Projects/components/misc/DesignerSkeleton";
import * as S from "./style";

/** 브랜드 목록 중간에 라이징 브랜드 코너를 끼워 넣는 위치 */
const RISING_BRAND_INDEX = 5;
/** 스켈레톤 노출 시간(ms) */
const LOADING_DELAY = 500;

// 하트 상태 초기값 (value → 찜 여부)
const toHeartMap = (items: { value: string; myHeartItem: boolean }[]) =>
  items.reduce<Record<string, boolean>>(
    (acc, item) => ({ ...acc, [item.value]: item.myHeartItem }),
    {},
  );

interface IProps {
  /** 성별/카테고리 필터 탭 */
  filters: ProjectBrandFilter[];
  /** 정렬 옵션 */
  sortOptions: ProjectSortOption[];
  /** 브랜드 목록 */
  brands: ProjectBrand[];
  /** 라이징 브랜드 */
  risingBrands: ProjectRisingBrand[];
  /** 브랜드 클릭 (이동할 값 전달) */
  onClickItem?: (value: string) => void;
  /** 헤더 카테고리 탭 클릭 */
  onChangeTab?: (tab: LnbTab) => void;
}

/**
 * 모바일 브랜드 찾기 페이지 (LNB 브랜드 탭)
 * - 초성 검색 / 필터 탭 / 마이하트 필터 / 정렬 바텀시트
 * - LnbTemplate처럼 부모 높이를 채우고, 헤더 아래 영역만 스크롤
 */
const DesignerTemplate = ({
  filters,
  sortOptions,
  brands,
  risingBrands,
  onClickItem,
  onChangeTab,
}: IProps) => {
  // isLoaded (로딩 스켈레톤 확인용)
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), LOADING_DELAY);
    return () => clearTimeout(timer);
  }, []);

  // 브랜드 category
  const [categoryValue, setCategoryValue] = useState<string | number>(
    filters[0]?.value ?? "",
  );

  // 브랜드 sorting
  const [sortingData, setSortingData] = useState(sortOptions);
  const [isSortingOpen, setIsSortingOpen] = useState(false);
  const sortingText = sortingData.find((v) => v.checked)?.text ?? "";

  // 검색어 / 마이하트 필터
  const [searchQuery, setSearchQuery] = useState("");
  const [isMyHeartOnly, setIsMyHeartOnly] = useState(false);

  // 하트 상태
  const [brandHearts, setBrandHearts] = useState(() => toHeartMap(brands));
  const [risingHearts, setRisingHearts] = useState(() =>
    toHeartMap(risingBrands),
  );

  // ITEM HANDLER : onClickItemHandler
  const onClickItemHandler = useCallback(
    (value: string) => {
      onClickItem?.(value);
    },
    [onClickItem],
  );

  // EVENT HANDLER : 정렬 바텀시트 닫기
  const onCloseSorting = useCallback(() => setIsSortingOpen(false), []);

  // EVENT HANDLER : 정렬 선택 (선택 즉시 적용 후 닫기)
  const onSubmitSorting = useCallback((data: ProjectSortOption[]) => {
    setSortingData(data);
    setIsSortingOpen(false);
  }, []);

  const menuItems = useMemo(
    () =>
      filters.map((v) => ({
        value: v.value,
        label: <span className="area-click">{v.text}</span>,
      })),
    [filters],
  );

  // ITEM RENDERER : getInputRender (브랜드 검색)
  const getInputRender = useCallback(
    () => (
      <div className="input-box">
        <SearchInput
          placeholder="브랜드 이름 또는 초성을 입력해 주세요."
          maxLength={80}
          value={searchQuery}
          onChange={setSearchQuery}
        />
      </div>
    ),
    [searchQuery],
  );

  // ITEM RENDERER : getCategoryMenuBarRender (카테고리 탭)
  const getCategoryMenuBarRender = useCallback(
    () => (
      <MenuBarSwiper
        className="category-menubar"
        items={menuItems}
        selectedValue={categoryValue}
        onChange={setCategoryValue}
      />
    ),
    [menuItems, categoryValue],
  );

  // ITEM RENDERER : getSortingBar (마이하트 / 정렬)
  const getSortingBar = useCallback(
    () => (
      <SortingBar
        chkItem={
          <Checkbox
            label="마이하트 브랜드"
            value="chk1"
            checked={isMyHeartOnly}
            onChange={(e) => setIsMyHeartOnly(e.target.checked)}
          />
        }
        items={
          <SortingBtn
            text={sortingText}
            onClick={() => setIsSortingOpen(true)}
          />
        }
      />
    ),
    [isMyHeartOnly, sortingText],
  );

  // ITEM RENDERER : getBrandRender
  const getBrandRender = useCallback(() => {
    const searchRegex = searchQuery ? getHangulSearchRegex(searchQuery) : null;

    const filteredBrandList = brands.filter((brand) => {
      if (isMyHeartOnly && !brandHearts[brand.value]) return false;
      if (!searchRegex) return true;

      return (
        searchRegex.test(brand.brandNameKo) ||
        searchRegex.test(brand.brandNameEn)
      );
    });

    const isSearchEmpty =
      searchQuery.length > 0 && filteredBrandList.length === 0;

    let brandListContent;
    if (isSearchEmpty) {
      brandListContent = (
        <EmptyBox
          msg={
            <>
              검색한 브랜드가 없습니다.
              <br />
              검색어를 변경해 보세요
            </>
          }
        />
      );
    } else {
      const risingBrandNode =
        !isMyHeartOnly && !searchQuery ? (
          <section className="corner-rising-brand">
            <ContTitle title="둘러본 상품과 비슷한 라이징 브랜드" />
            <ItemsScrollBar perView={2.05} colGap={6}>
              {risingBrands.map((r) => (
                <RecoBannerItem
                  key={r.value}
                  title={r.title}
                  subTitle={r.titleEn}
                  imgSrc={r.imgSrc}
                  myHeartItem={!!risingHearts[r.value]}
                  onClick={() => {
                    onClickItemHandler(r.value);
                  }}
                  onClickBrandHeart={() => {
                    setRisingHearts((prev) => ({
                      ...prev,
                      [r.value]: !prev[r.value],
                    }));
                  }}
                />
              ))}
            </ItemsScrollBar>
          </section>
        ) : null;

      brandListContent = (
        <div className="brand-list">
          {filteredBrandList.map((v, i) => (
            <React.Fragment key={v.value}>
              {i === RISING_BRAND_INDEX && risingBrandNode}
              <MyHeartBrandItem
                imgSrc={v.imgSrc}
                brandNameKo={v.brandNameKo}
                brandNameEn={v.brandNameEn}
                {...(v.tag !== undefined && { tag: v.tag })}
                myHeartItem={!!brandHearts[v.value]}
                onClick={() => {
                  onClickItemHandler(v.value);
                }}
                onClickBrandHeart={() => {
                  setBrandHearts((prev) => ({
                    ...prev,
                    [v.value]: !prev[v.value],
                  }));
                }}
              />
            </React.Fragment>
          ))}
          {filteredBrandList.length <= RISING_BRAND_INDEX && risingBrandNode}
        </div>
      );
    }

    return (
      <div className="brand-wrap">
        <h3 className="crnr-tit">브랜드 찾기</h3>

        {/* 브랜드 검색 */}
        {getInputRender()}

        {/* 카테고리 탭 */}
        {!searchQuery && getCategoryMenuBarRender()}

        {/* 마이하트 / 정렬 */}
        {!searchQuery && getSortingBar()}

        {/* 브랜드 목록 */}
        <section className="corner-brand-list">{brandListContent}</section>
      </div>
    );
  }, [
    searchQuery,
    isMyHeartOnly,
    brands,
    risingBrands,
    brandHearts,
    risingHearts,
    getInputRender,
    getCategoryMenuBarRender,
    getSortingBar,
    onClickItemHandler,
  ]);

  return (
    <S.DesignerTemplate className="designer-template">
      <LnbHeader activeTab="brand" {...(onChangeTab && { onChangeTab })} />
      <div className="designer-scroll">
        {isLoaded ? getBrandRender() : <DesignerSkeleton />}
      </div>
      <SortingModal
        isOpen={isSortingOpen}
        options={sortingData}
        onSubmit={onSubmitSorting}
        onClose={onCloseSorting}
      />
    </S.DesignerTemplate>
  );
};

export default memo(DesignerTemplate);
