import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ProjectSpecialtyData, ProjectSpecialtyImgBanner } from "@/data/types";
import { classNameBind } from "@/utils/commonUtils";
import Button from "@/components/common/Button";
import Text from "@/components/common/Text";
import Img from "@/components/common/Img";
import ItemsScrollBar from "@/components/common/ItemsScrollBar";
import ContTitle from "@/components/sections/Projects/components/texts/ContTitle";
import BrandRoundTabItem from "@/components/sections/Projects/components/items/BrandRoundTabItem";
import BrandCardItem from "@/components/sections/Projects/components/items/BrandCardItem";
import PriceBannerItem from "@/components/sections/Projects/components/items/PriceBannerItem";
import * as S from "./style";

interface IProps extends ProjectSpecialtyData {
  /** 배너/카드/상품 클릭 (이동할 값 전달) */
  onClickItem?: (value: string) => void;
}

/**
 * 모바일 디자이너 브랜드관 페이지
 * - 브랜드 탭: 탭 텍스트가 내비 하단에 닿으면 축약형(텍스트만)으로 스티키,
 *   인터뷰 영역(없으면 하이라이트 영역)이 지나가면 해제
 * - 헤더 아래 영역만 스크롤하며, 부모가 높이를 정해줘야 함
 */
const SpecialtyTemplate = ({
  pageTitle,
  navi,
  mainBanner,
  highlightTitle,
  brands,
  imgBanners,
  collectionTitle,
  collections,
  onClickItem,
}: IProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const naviRef = useRef<HTMLElement>(null);
  const highlightRef = useRef<HTMLElement>(null);
  const interviewRef = useRef<HTMLElement>(null);
  const brandListWrapRef = useRef<HTMLDivElement>(null);
  const brandListRef = useRef<HTMLDivElement>(null);
  // 스티키 판정용 평상시 측정값
  const brandListHeight = useRef(0); // 브랜드 탭 영역 높이(자리 유지용)
  const brandTabTextOffset = useRef(0); // 래퍼 상단 ~ 탭 텍스트 상단 거리

  const [selectedNavi, setSelectedNavi] = useState(navi[0]?.value ?? "");
  const [selectedBrandTab, setSelectedBrandTab] = useState(
    brands[0]?.value ?? "",
  );
  const [brandHearts, setBrandHearts] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(brands.map((v) => [v.value, v.myHeartItem])),
  );

  // 내비 페이지별 스티키 브랜드 탭 색상
  const tabColorType =
    navi.find((v) => v.value === selectedNavi)?.tabColorType ?? "white";

  const selectedBrand = brands.find((v) => v.value === selectedBrandTab);

  // 선택된 브랜드 탭의 index (브랜드 탭 가로 스크롤 위치용)
  const selectedBrandIndex = useMemo(() => {
    const idx = brands.findIndex((v) => v.value === selectedBrandTab);
    return idx === -1 ? undefined : idx;
  }, [brands, selectedBrandTab]);

  // ITEM HANDLER : onClickItemHandler
  const onClickItemHandler = useCallback(
    (value: string) => {
      onClickItem?.(value);
    },
    [onClickItem],
  );

  // 브랜드 탭 스티키 처리
  // 시작: 브랜드 탭 텍스트 상단이 내비 하단에 닿을 때
  // 해제: 유지 구간 하단이 내비 하단을 지날 때
  const handleScroll = useCallback(() => {
    const wrap = brandListWrapRef.current;
    const naviEl = naviRef.current;
    const tabText = wrap?.querySelector(".brand-tab-item .text");
    // 유지 구간 끝: 인터뷰 영역, 인터뷰 없는 브랜드는 하이라이트 영역
    const stickyEnd = interviewRef.current ?? highlightRef.current;
    if (!wrap || !naviEl || !tabText || !stickyEnd) return;

    // 스티키 시 브랜드 탭이 흐름에서 빠지므로 평상시 측정값을 기억
    if (!wrap.classList.contains("is-sticky")) {
      brandListHeight.current = wrap.offsetHeight;
      brandTabTextOffset.current =
        tabText.getBoundingClientRect().top - wrap.getBoundingClientRect().top;
    }

    const naviBottom = naviEl.getBoundingClientRect().bottom;
    const textTop =
      wrap.getBoundingClientRect().top + brandTabTextOffset.current;
    const reached = textTop <= naviBottom;
    const passed = stickyEnd.getBoundingClientRect().bottom <= naviBottom;

    const isSticky = wrap.classList.contains("is-sticky");
    const willBeSticky = reached && !passed;

    if (willBeSticky === isSticky) return;

    // 축약형 전환으로 탭 폭이 바뀌므로 보정 전 간격을 먼저 잼
    const list = brandListRef.current;
    const items = wrap.querySelectorAll<HTMLElement>(".brand-tab-item");
    const getPitch = () => {
      const [first, second] = [items[0], items[1]];
      return first && second ? second.offsetLeft - first.offsetLeft : 0;
    };
    const padLeft = items[0]?.offsetLeft ?? 0;
    const pitchBefore = getPitch();
    // 폭이 줄면 브라우저가 scrollLeft를 먼저 잘라내므로 토글 전에 확보
    const scrollLeftBefore = list?.scrollLeft ?? 0;
    const maxBefore = list ? list.scrollWidth - list.clientWidth : 0;

    wrap.style.height = willBeSticky ? `${brandListHeight.current}px` : "";
    wrap.classList.toggle("is-sticky", willBeSticky);

    // 전환 전후로 같은 위치가 보이도록 가로 스크롤 보정
    const pitchAfter = getPitch();
    if (list && pitchBefore && pitchAfter && pitchBefore !== pitchAfter) {
      // 끝까지 밀려 있었으면 전환 후에도 끝 유지(비례 보정은 클램프분 어긋남)
      list.scrollLeft =
        scrollLeftBefore >= maxBefore - 1
          ? list.scrollWidth - list.clientWidth
          : (scrollLeftBefore - padLeft) * (pitchAfter / pitchBefore) + padLeft;
    }
  }, []);

  // 인터뷰 유무로 유지 구간 높이가 달라지므로 탭 변경 시 재판정
  useEffect(() => {
    handleScroll();
  }, [selectedBrandTab, handleScroll]);

  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return undefined;

    // 스크롤 이벤트마다 rect를 재면 리플로우가 몰리므로 프레임당 한 번으로 묶음
    let ticking = false;
    let frameId = 0;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      frameId = requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
    };

    onScroll();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frameId);
    };
  }, [handleScroll]);

  // EVENT HANDLER : 브랜드 탭 선택
  // 스티키 상태에서 선택하면 하이라이트 영역 최상단으로 앵커 이동
  const handleSelectBrandTab = useCallback((value: string) => {
    setSelectedBrandTab(value);

    const scrollEl = scrollRef.current;
    const naviEl = naviRef.current;
    const section = highlightRef.current;
    const isSticky =
      brandListWrapRef.current?.classList.contains("is-sticky") ?? false;
    if (!isSticky || !scrollEl || !naviEl || !section) return;

    scrollEl.scrollTo({
      top:
        scrollEl.scrollTop +
        section.getBoundingClientRect().top -
        naviEl.getBoundingClientRect().bottom,
    });
  }, []);

  // ITEM RENDERER : 이미지 배너
  const renderImgBanner = (v: ProjectSpecialtyImgBanner) => (
    <Button
      key={v.value}
      className="btn"
      onClick={() => onClickItemHandler(v.value)}
    >
      <Img src={v.imgSrc} alt={v.title1 ?? ""} />
      {(v.title1 || v.title2) && (
        <div className="title-wrap">
          {v.title1 && <p>{v.title1}</p>}
          {v.title2 && <p>{v.title2}</p>}
        </div>
      )}
    </Button>
  );

  return (
    <S.SpecialtyTemplate>
      <header className="specialty-header">
        <Text className="page-title">{pageTitle}</Text>
      </header>

      <div className="scroll-wrap">
        <div className="scroll-area" ref={scrollRef}>
          {/* 내비게이션 */}
          <nav className="corner-navi" ref={naviRef}>
            {navi.map((v) => (
              <Button
                key={v.value}
                className={classNameBind([
                  "navi-item",
                  v.value === selectedNavi ? "active" : "",
                ])}
                ariaPressed={v.value === selectedNavi}
                onClick={() => setSelectedNavi(v.value)}
              >
                {v.title}
              </Button>
            ))}
          </nav>

          {/* 메인 배너 */}
          <section className="corner-main-banner">
            <Text className="main-title">{mainBanner.title}</Text>
            <ItemsScrollBar
              className="main-banner-list"
              perView={1.1}
              colGap={8}
              offsetLR={16}
              snap
            >
              {mainBanner.items.map((v) => (
                <div key={v.value} className="main-bnn-item item">
                  <Button
                    className="btn"
                    onClick={() => onClickItemHandler(v.value)}
                  >
                    <Img src={v.imgSrc} alt={v.title} />
                    <div className="text-wrap">
                      <Text className="title">{v.title}</Text>
                      {v.subTitle && (
                        <Text className="sub-title">{v.subTitle}</Text>
                      )}
                    </div>
                  </Button>
                </div>
              ))}
            </ItemsScrollBar>
          </section>

          {/* 브랜드 탭 + 하이라이트 카드 + 상품 리스트 */}
          {/* 내비 페이지에 따라 스티키 브랜드 탭 색상(white/black) 변경 */}
          <section
            className={classNameBind([
              "corner-brand-highlight",
              `tab-${tabColorType}`,
            ])}
            ref={highlightRef}
          >
            <ContTitle title={highlightTitle} titleColor="#fff" />
            {/* is-sticky는 스크롤 중 classList로 직접 토글하므로 className을 바꾸지 않음 */}
            <div className="brand-list-wrap" ref={brandListWrapRef}>
              <ItemsScrollBar
                ref={brandListRef}
                className="brand-list"
                perView={0}
                colGap={12}
                offsetLR={16}
                {...(selectedBrandIndex !== undefined && {
                  selectedIndex: selectedBrandIndex,
                })}
              >
                {brands.map((v) => (
                  <BrandRoundTabItem
                    key={v.value}
                    value={v.value}
                    imgSrc={v.emblemSrc}
                    brandName={v.brandName}
                    selectedValue={selectedBrandTab}
                    onClick={() => handleSelectBrandTab(v.value)}
                  />
                ))}
              </ItemsScrollBar>
            </div>

            {selectedBrand && (
              <div className="brand-highlight-content">
                <BrandCardItem
                  brandName={selectedBrand.brandName}
                  brandNameEn={selectedBrand.brandNameEn}
                  desc={selectedBrand.desc}
                  imgSrc={selectedBrand.imgSrc}
                  keywords={selectedBrand.keywords}
                  myHeartItem={brandHearts[selectedBrand.value] ?? false}
                  onClick={() => onClickItemHandler(selectedBrand.value)}
                  onClickLike={() =>
                    setBrandHearts((prev) => ({
                      ...prev,
                      [selectedBrand.value]: !prev[selectedBrand.value],
                    }))
                  }
                />
                {/* 브랜드가 바뀌면 상품 가로 스크롤을 처음으로 */}
                <ItemsScrollBar
                  key={selectedBrand.value}
                  className="product-list"
                  perView={3.17}
                  colGap={6}
                  offsetLR={16}
                >
                  {selectedBrand.products.map((v) => (
                    <PriceBannerItem
                      key={v.value}
                      title={v.price}
                      imgSrc={v.imgSrc}
                      exclusive={v.exclusive ?? false}
                      onClick={() => onClickItemHandler(v.value)}
                    />
                  ))}
                </ItemsScrollBar>
              </div>
            )}
          </section>

          {/* 인터뷰 배너 (없는 브랜드는 미노출) */}
          {selectedBrand?.interview && (
            <section className="corner-interview" ref={interviewRef}>
              <Img src={selectedBrand.interview.imgSrc} alt="" />
              <div className="interview-info">
                <Text className="label">DESIGNER INTERVIEW</Text>
                <Text className="title">{selectedBrand.interview.title}</Text>
                <Text className="brand-name">
                  {selectedBrand.brandNameEn}
                </Text>
              </div>
            </section>
          )}

          {/* 이미지 배너: 좌=짝수 index(1,3), 우=홀수 index(2,4)로 컬럼 분배 */}
          <section className="corner-img-banner">
            <div className="grid-wrap">
              {[0, 1].map((col) => (
                <div className="col" key={col}>
                  {imgBanners
                    .filter((_, i) => i % 2 === col)
                    .map(renderImgBanner)}
                </div>
              ))}
            </div>
          </section>

          {/* 컬렉션 */}
          <section className="corner-collection">
            <ContTitle title={collectionTitle} />
            <div className="collection-grid">
              {collections.map((v) => (
                <Button
                  key={v.value}
                  className="collection-item"
                  onClick={() => onClickItemHandler(v.value)}
                >
                  <Img src={v.imgSrc} alt={v.title1 ?? ""} />
                  <div className="area-info">
                    {v.subTitle && (
                      <Text className="sub-title">{v.subTitle}</Text>
                    )}
                    {v.title1 && <Text className="title">{v.title1}</Text>}
                    {v.title2 && <Text className="title">{v.title2}</Text>}
                  </div>
                </Button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </S.SpecialtyTemplate>
  );
};

export default memo(SpecialtyTemplate);
