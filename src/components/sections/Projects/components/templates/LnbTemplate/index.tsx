import { memo, useCallback, useEffect, useRef, useState } from "react";
import { ProjectLnbCategory, ProjectLnbService } from "@/data/types";
import ItemsScrollBar from "@/components/common/ItemsScrollBar";
import LnbHeader, {
  type LnbTab,
} from "@/components/sections/Projects/components/menus/LnbHeader";
import LnbNewServiceItem from "@/components/sections/Projects/components/items/LnbNewServiceItem";
import LnbDepth1Item from "@/components/sections/Projects/components/items/LnbDepth1Item";
import LnbDepth2Item from "@/components/sections/Projects/components/items/LnbDepth2Item";
import LnbNewThemeItem from "@/components/sections/Projects/components/items/LnbNewThemeItem";
import LnbCategoryPanel from "@/components/sections/Projects/components/lists/LnbCategoryPanel";
import LnbCategorySection from "@/components/sections/Projects/components/lists/LnbCategorySection";
import * as S from "./style";

/** 2depth 섹션이 스크롤 영역 상단 몇 지점까지 올라오면 활성 처리할지의 비율 */
const ACTIVE_LINE_RATIO = 0.3;
/** 섹션이 스크롤 영역 상단에 붙어 있다고 판단하는 허용 오차(px) */
const TOP_TOLERANCE = 2;
/** 스크롤이 바닥에 닿았다고 판단하는 허용 오차(px) */
const BOTTOM_TOLERANCE = 2;
/** 1depth 클릭 시 2depth 스크롤 이동 시간(ms) */
const CLICK_SCROLL_DURATION = 300;
/** 클릭 이동 후 스크롤 감지를 다시 켜는 사용자 조작 이벤트 */
const USER_SCROLL_EVENTS = [
  "wheel",
  "touchstart",
  "pointerdown",
  "keydown",
] as const;

/** 스크롤 이동 가감속 (ease-out) */
const easeOutCubic = (t: number): number => 1 - (1 - t) ** 3;

interface IProps {
  /** 상단 추천 서비스 */
  services: ProjectLnbService[];
  /** 카테고리 (노출 순서대로) */
  categories: ProjectLnbCategory[];
  /** 서비스/카테고리/테마 클릭 (이동할 값 전달) */
  onClickItem?: (value: string) => void;
  /** 헤더 브랜드 탭 클릭 */
  onChangeTab?: (tab: LnbTab) => void;
}

/**
 * 모바일 카테고리 LNB 페이지
 * - 헤더 + 추천 서비스 + 1depth/2depth 패널을 세로 flex로 쌓고, 패널이 남은 높이를 채움
 * - 부모가 높이를 정해줘야 함
 */
const LnbTemplate = ({
  services,
  categories,
  onClickItem,
  onChangeTab,
}: IProps) => {
  // 우측 2depth 스크롤 영역
  const scrollRef = useRef<HTMLDivElement>(null);
  // 좌측 1depth 스크롤 영역
  const navScrollRef = useRef<HTMLDivElement>(null);
  // 카테고리별 섹션 엘리먼트
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  // 카테고리별 1depth 아이템 엘리먼트
  const depth1Refs = useRef<Record<string, HTMLLIElement | null>>({});
  // 1depth 클릭 후 사용자 조작 전까지 스크롤 감지 차단 플래그
  const isScrollingByClick = useRef(false);
  // 진행 중인 2depth 스크롤 애니메이션 프레임 id
  const scrollAnimationRef = useRef<number | null>(null);

  const [activeValue, setActiveValue] = useState(categories[0]?.value ?? "");

  // ITEM HANDLER : onClickItemHandler
  const onClickItemHandler = useCallback(
    (value: string) => {
      onClickItem?.(value);
    },
    [onClickItem],
  );

  // HANDLER : 1depth 클릭 시 해당 카테고리 섹션으로 스크롤
  const onClickDepth1 = useCallback((value: string) => {
    const scrollEl = scrollRef.current;
    const sectionEl = sectionRefs.current[value];
    if (!scrollEl || !sectionEl) return;

    // 이전 이동이 진행 중이면 취소
    if (scrollAnimationRef.current !== null) {
      cancelAnimationFrame(scrollAnimationRef.current);
    }

    isScrollingByClick.current = true;
    setActiveValue(value);

    const startTop = scrollEl.scrollTop;
    const maxScrollTop = scrollEl.scrollHeight - scrollEl.clientHeight;
    const distance = Math.min(sectionEl.offsetTop, maxScrollTop) - startTop;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / CLICK_SCROLL_DURATION, 1);
      scrollEl.scrollTop = startTop + distance * easeOutCubic(progress);

      if (progress < 1) {
        scrollAnimationRef.current = requestAnimationFrame(step);
        return;
      }
      // 감지 재개는 사용자 조작 시점 (이동 직후 뒤늦은 scroll 이벤트의 활성 덮어쓰기 방지)
      scrollAnimationRef.current = null;
    };

    scrollAnimationRef.current = requestAnimationFrame(step);
  }, []);

  // 언마운트 시 진행 중인 스크롤 애니메이션 정리
  useEffect(
    () => () => {
      if (scrollAnimationRef.current !== null) {
        cancelAnimationFrame(scrollAnimationRef.current);
      }
    },
    [],
  );

  // 우측 2depth 스크롤 위치에 따라 좌측 1depth 활성 항목 동기화
  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return undefined;

    // 해당 위치에 걸친 섹션 인덱스
    const getSectionIndexAt = (position: number): number =>
      categories.reduce((acc, category, index) => {
        const sectionEl = sectionRefs.current[category.value];
        if (!sectionEl) return acc;
        return sectionEl.offsetTop <= position ? index : acc;
      }, 0);

    const onScroll = () => {
      if (isScrollingByClick.current) return;

      const { scrollTop, clientHeight, scrollHeight } = scrollEl;

      // 바닥 도달 시 마지막 카테고리 활성 (뒤쪽 섹션은 기준선까지 못 올라옴)
      if (scrollTop + clientHeight >= scrollHeight - BOTTOM_TOLERANCE) {
        const lastCategory = categories[categories.length - 1];
        if (lastCategory) setActiveValue(lastCategory.value);
        return;
      }

      // 섹션 상단이 기준선(스크롤 영역 상단 30% 지점)을 넘으면 활성 처리
      const lineIndex = getSectionIndexAt(
        scrollTop + clientHeight * ACTIVE_LINE_RATIO,
      );

      // 단, 상단에 붙은 섹션은 유지하고 이후에도 바로 다음 섹션까지만 (기준선보다 짧은 섹션 건너뜀 방지)
      const topIndex = getSectionIndexAt(scrollTop + TOP_TOLERANCE);
      const topCategory = categories[topIndex];
      const topSectionEl = topCategory
        ? sectionRefs.current[topCategory.value]
        : null;
      const isTopAligned =
        !topSectionEl || topSectionEl.offsetTop >= scrollTop - TOP_TOLERANCE;
      const maxIndex = isTopAligned ? topIndex : topIndex + 1;

      const activeCategory = categories[Math.min(lineIndex, maxIndex)];
      if (activeCategory) setActiveValue(activeCategory.value);
    };

    // 우측 영역 직접 조작 시 클릭 이동 중단 후 스크롤 감지 재개
    const releaseClickScroll = () => {
      if (scrollAnimationRef.current !== null) {
        cancelAnimationFrame(scrollAnimationRef.current);
        scrollAnimationRef.current = null;
      }
      isScrollingByClick.current = false;
    };

    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    USER_SCROLL_EVENTS.forEach((event) =>
      scrollEl.addEventListener(event, releaseClickScroll, { passive: true }),
    );
    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      USER_SCROLL_EVENTS.forEach((event) =>
        scrollEl.removeEventListener(event, releaseClickScroll),
      );
    };
  }, [categories]);

  // 활성 1depth 앞 항목을 좌측 영역 상단에 맞춰 동반 스크롤
  // 스크롤 한계에 닿으면 제자리에서 활성 표시만
  useEffect(() => {
    const navEl = navScrollRef.current;
    if (!navEl) return;

    const activeIndex = categories.findIndex((v) => v.value === activeValue);
    if (activeIndex < 0) return;

    // 첫 카테고리는 앞 항목이 없어 자기 자신 기준
    const anchorCategory = categories[Math.max(0, activeIndex - 1)];
    const anchorEl = anchorCategory && depth1Refs.current[anchorCategory.value];
    if (!anchorEl) return;

    // 범위 밖 값은 브라우저가 알아서 최대/최소로 맞춤
    navEl.scrollTo({ top: anchorEl.offsetTop, behavior: "smooth" });
  }, [activeValue, categories]);

  // ITEM RENDERER : getServiceRender 상단 추천 서비스
  const getServiceRender = useCallback(
    () => (
      <ItemsScrollBar
        className="lnb-service-bar"
        perView={0}
        colGap={3}
        paddingB={10}
        offsetLR={16}
      >
        {services.map((service) => (
          <LnbNewServiceItem
            key={service.value}
            text={service.text}
            imgSrc={service.imgSrc}
            {...(service.dot !== undefined && { dot: service.dot })}
            onClick={() => {
              onClickItemHandler(service.value);
            }}
          />
        ))}
      </ItemsScrollBar>
    ),
    [services, onClickItemHandler],
  );

  // ITEM RENDERER : getDepth1Render 좌측 1depth 고정 리스트
  const getDepth1Render = useCallback(
    () => (
      <ul className="depth1-list">
        {categories.map((category) => (
          <LnbDepth1Item
            key={category.value}
            text={category.text}
            {...(category.dot !== undefined && { dot: category.dot })}
            active={category.value === activeValue}
            itemRef={(el) => {
              depth1Refs.current[category.value] = el;
            }}
            onClick={() => {
              onClickDepth1(category.value);
            }}
          />
        ))}
      </ul>
    ),
    [categories, activeValue, onClickDepth1],
  );

  // ITEM RENDERER : getDepth2Render 우측 카테고리별 2depth 섹션
  const getDepth2Render = useCallback(
    () =>
      categories.map((category) => (
        <LnbCategorySection
          key={category.value}
          title={category.text}
          imgSrc={category.imgSrc}
          hasAllLink={!!category.allPath}
          sectionRef={(el) => {
            sectionRefs.current[category.value] = el;
          }}
          onClickAll={() => {
            onClickItemHandler(category.allPath ?? "");
          }}
          themeNode={category.themes?.map((theme) => (
            <LnbNewThemeItem
              key={theme.value}
              text={theme.text}
              imgSrc={theme.imgSrc}
              onClick={() => {
                onClickItemHandler(theme.value);
              }}
            />
          ))}
        >
          {category.depth2.map((depth2, i) => (
            <LnbDepth2Item
              key={`${category.value}-${depth2.value}`}
              text={depth2.text}
              {...(depth2.badgeText !== undefined && {
                badgeText: depth2.badgeText,
              })}
              bold={i === 0}
              onClick={() => {
                onClickItemHandler(depth2.value);
              }}
            />
          ))}
        </LnbCategorySection>
      )),
    [categories, onClickItemHandler],
  );

  return (
    <S.LnbTemplate className="lnb-template">
      <LnbHeader
        activeTab="category"
        {...(onChangeTab && { onChangeTab })}
      />
      {getServiceRender()}
      <LnbCategoryPanel
        navNode={getDepth1Render()}
        scrollRef={scrollRef}
        navScrollRef={navScrollRef}
      >
        {getDepth2Render()}
      </LnbCategoryPanel>
    </S.LnbTemplate>
  );
};

export default memo(LnbTemplate);
