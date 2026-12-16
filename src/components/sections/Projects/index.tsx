import { memo, useState } from "react";
import { isDesktop } from "react-device-detect";
import { projects } from "@/data/projects";
import { workProjects } from "@/data/workProjects";
import {
  WorkProjectCategory,
  ProjectShowcaseProduct,
  ProjectCustomSelectOption,
  ProjectLnbService,
  ProjectLnbCategory,
  ProjectLnbBrandData,
} from "@/data/types";
import SectionTitle from "@/components/sections/Projects/components/texts/SectionTitle";
import Modal from "@/components/common/Modal";
import Video from "@/components/common/Video";
import Img from "@/components/common/Img";
import CustomSelect from "@/components/common/CustomSelect";
import ItemsScrollBar from "@/components/common/ItemsScrollBar";
import MainVisualBnrList from "@/components/sections/Projects/components/lists/MainVisualBnrList";
import CardBannerSwiperType from "@/components/sections/Projects/components/lists/CardBannerSwiperType";
import ShowcaseBannerList from "@/components/sections/Projects/components/lists/ShowcaseBannerList";
import ProjectHistoryList from "@/components/sections/Projects/components/lists/ProjectHistoryList";
import SelectedOptionList, {
  SelectedOptionItem,
} from "@/components/sections/Projects/components/lists/SelectedOptionList";
import CardTypeBannerItem from "@/components/sections/Projects/components/items/CardTypeBannerItem";
import ShowcaseBannerItem from "@/components/sections/Projects/components/items/ShowcaseBannerItem";
import ShowcaseProductItem from "@/components/sections/Projects/components/items/ShowcaseProductItem";
import ProductItem from "@/components/sections/Projects/components/items/ProductItem";
import ProjectCard from "@/components/sections/Projects/components/cards/ProjectCard";
import FilterModal from "@/components/sections/Projects/components/modals/FilterModal";
import {
  ArchiveModalHead,
  ViewCodeSection,
} from "@/components/sections/Projects/components/misc/ArchiveModalMeta";
import QuickMenuBar from "@/components/sections/Projects/components/menus/QuickMenuBar";
import QuickMenuBtn from "@/components/sections/Projects/components/buttons/QuickMenuBtn";
import CategoryMenuBar from "@/components/sections/Projects/components/menus/CategoryMenuBar";
import Rating from "@/components/sections/Projects/components/controls/Rating";
import QuantityStepper from "@/components/sections/Projects/components/controls/QuantityStepper";
import LnbTemplate from "@/components/sections/Projects/components/templates/LnbTemplate";
import DesignerTemplate from "@/components/sections/Projects/components/templates/DesignerTemplate";
import SpecialtyTemplate from "@/components/sections/Projects/components/templates/SpecialtyTemplate";
import { type LnbTab } from "@/components/sections/Projects/components/menus/LnbHeader";
import GnbSearch from "@/components/common/GnbSearch";
import TextEditor from "@/components/common/TextEditor";
import DraggableScroller from "@/components/common/DraggableScroller";
import { showToast } from "@/components/common/Toast";
import * as S from "./style";

const WORK_CATEGORIES: WorkProjectCategory[] = [
  "사내 해커톤",
  "대규모 프로젝트",
  "주요 기능 개선",
  "마케팅 & 광고",
];

// 컴포넌트 아카이브에서 모바일 화면에서만 노출할 컴포넌트
const MOBILE_ONLY_COMPONENTS = new Set([
  "CardBannerSwiperType",
  "ShowcaseBannerList",
  "ItemsScrollBar",
]);

type ProjectTab = "portfolio" | "work";

// productShowcase 데모: 찜 토글 상태 + 별점/수량 스텝퍼 인터랙션
const ProductShowcaseDemo = ({
  items,
}: {
  items: ProjectShowcaseProduct[];
}) => {
  const [likedMap, setLikedMap] = useState<Record<number, boolean>>({});
  const [rating, setRating] = useState(3.5);
  const [quantity, setQuantity] = useState(1);

  return (
    <S.ProductShowcaseWrap>
      <S.ProductShowcaseGrid>
        {items.map((item, index) => (
          <ProductItem
            key={item.name}
            imgSrc={item.imgSrc}
            name={item.name}
            price={item.price}
            {...(item.brand !== undefined && { brand: item.brand })}
            {...(item.originPrice !== undefined && {
              originPrice: item.originPrice,
            })}
            {...(item.isNew !== undefined && { isNew: item.isNew })}
            {...(item.isAd !== undefined && { isAd: item.isAd })}
            {...(item.soldOut !== undefined && { soldOut: item.soldOut })}
            liked={!!likedMap[index]}
            onToggleLike={() =>
              setLikedMap((prev) => ({ ...prev, [index]: !prev[index] }))
            }
          />
        ))}
      </S.ProductShowcaseGrid>
      <S.ProductShowcaseFooter>
        <Rating value={rating} onChange={setRating} allowHalf size={24} />
        <QuantityStepper
          value={quantity}
          min={1}
          max={10}
          onChange={setQuantity}
        />
      </S.ProductShowcaseFooter>
    </S.ProductShowcaseWrap>
  );
};

// itemsScrollBar 데모: 아이템 수(perView)/줄 수(line) 조절
const ItemsScrollBarDemo = ({ items }: { items: string[] }) => {
  const [perView, setPerView] = useState(3);
  const [line, setLine] = useState(2);

  return (
    <S.ArchiveScrollWrap>
      <S.ArchiveControls>
        <S.ArchiveControlItem>
          <span>아이템 수</span>
          <QuantityStepper
            value={perView}
            min={1}
            max={6}
            onChange={setPerView}
          />
        </S.ArchiveControlItem>
        <S.ArchiveControlItem>
          <span>줄 수</span>
          <QuantityStepper value={line} min={1} max={3} onChange={setLine} />
        </S.ArchiveControlItem>
      </S.ArchiveControls>

      <ItemsScrollBar
        perView={perView}
        line={line}
        gap={12}
        rowGap={12}
        offsetLR={16}
      >
        {items.map((label) => (
          <div className="item" key={label}>
            <S.ArchiveGridItem>{label}</S.ArchiveGridItem>
          </div>
        ))}
      </ItemsScrollBar>
    </S.ArchiveScrollWrap>
  );
};

// "+2,000원" 같은 표기용 추가금 문자열에서 숫자만 뽑아냄
const parseSurcharge = (surcharge?: string) =>
  surcharge ? Number(surcharge.replace(/[^0-9]/g, "")) : 0;

// customSelect 데모: 선택한 옵션을 옵션/추가금/수량/총 금액 영역으로 누적 표시
const CustomSelectDemo = ({
  options,
  price = 0,
}: {
  options: ProjectCustomSelectOption[];
  price?: number;
}) => {
  const [value, setValue] = useState("");
  const [staticValue, setStaticValue] = useState("");
  const [selectedItems, setSelectedItems] = useState<SelectedOptionItem[]>([]);

  // 옵션 선택: 이미 담긴 옵션이면 수량 +1, 아니면 새로 추가하고 셀렉트는 초기화
  const handleSelect = (next: string) => {
    const option = options.find(
      (opt) => (opt.optionvalue ?? opt.value) === next,
    );
    if (!option) return;

    setSelectedItems((prev) =>
      prev.some((item) => item.id === next)
        ? prev.map((item) =>
            item.id === next ? { ...item, quantity: item.quantity + 1 } : item,
          )
        : [
            ...prev,
            {
              id: next,
              label: option.label,
              quantity: 1,
              surcharge: parseSurcharge(option.surcharge),
            },
          ],
    );
    setValue("");
  };

  const handleChangeQuantity = (id: string, quantity: number) =>
    setSelectedItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );

  const handleRemove = (id: string) =>
    setSelectedItems((prev) => prev.filter((item) => item.id !== id));

  return (
    <S.CustomSelectDemoWrap>
      <CustomSelect
        options={options}
        value={value}
        onChange={handleSelect}
        placeholder="옵션을 선택하세요"
      />
      <SelectedOptionList
        items={selectedItems}
        price={price}
        onChangeQuantity={handleChangeQuantity}
        onRemove={handleRemove}
        maxQuantity={10}
      />

      <S.CustomSelectStaticDemo>
        <S.CustomSelectStaticLabel>
          옵션 리스트 위치: static (className=&quot;static&quot;)
        </S.CustomSelectStaticLabel>
        <S.CustomSelectStaticDesc>
          옵션 리스트가 문서 흐름에 들어가서, 펼치면 뒤에 오는 엘리먼트가 아래로
          밀립니다.
        </S.CustomSelectStaticDesc>
        <CustomSelect
          className="static"
          options={options}
          value={staticValue}
          onChange={setStaticValue}
          placeholder="옵션 선택"
        />
        <S.CustomSelectNextElement>다음 엘리먼트</S.CustomSelectNextElement>
      </S.CustomSelectStaticDemo>
    </S.CustomSelectDemoWrap>
  );
};

// categoryMenu 데모: 선택된 카테고리를 캡션으로 표시
const CategoryMenuDemo = ({ items }: { items: string[] }) => {
  const [value, setValue] = useState<string | number>(items[0] ?? "");
  const menuItems = items.map((label) => ({ value: label, label }));

  return (
    <S.CategoryMenuDemoWrap>
      <CategoryMenuBar
        items={menuItems}
        selectedValue={value}
        onChange={setValue}
      />
      <S.CategoryMenuCaption>
        선택: {value} · 컨테이너보다 넓어지면 우측에 펼침 버튼이 나타납니다
      </S.CategoryMenuCaption>
    </S.CategoryMenuDemoWrap>
  );
};

// lnb 데모: 헤더 탭으로 카테고리(LnbTemplate) ↔ 브랜드(DesignerTemplate) 전환
const LnbDemo = ({
  services,
  categories,
  brand,
}: {
  services: ProjectLnbService[];
  categories: ProjectLnbCategory[];
  brand: ProjectLnbBrandData;
}) => {
  const [tab, setTab] = useState<LnbTab>("category");

  return (
    <S.MobileDemoFrame>
      {tab === "category" ? (
        <LnbTemplate
          services={services}
          categories={categories}
          onChangeTab={setTab}
        />
      ) : (
        <DesignerTemplate {...brand} onChangeTab={setTab} />
      )}
    </S.MobileDemoFrame>
  );
};

const Projects = () => {
  const [activeTab, setActiveTab] = useState<ProjectTab>("work");
  const [openProjectId, setOpenProjectId] = useState<number | null>(null);

  const openProject = projects.find((p) => p.id === openProjectId);
  const closeProject = () => setOpenProjectId(null);

  // PC: 좌측 드로어(전체 높이) / 모바일: 풀스크린
  const filterModalProps = isDesktop
    ? { type: "drawer" as const, placement: "left" as const }
    : { size: "fullscreen" as const };

  return (
    <S.ProjectsSection id="projects">
      <S.ProjectsInner>
        <SectionTitle
          className="section-title"
          label="Projects"
          title="프로젝트"
        />

        <S.TabBar>
          <S.TabButton
            $isActive={activeTab === "work"}
            onClick={() => setActiveTab("work")}
            data-label="Project Overview"
          >
            Project Overview
          </S.TabButton>
          <S.TabButton
            $isActive={activeTab === "portfolio"}
            onClick={() => setActiveTab("portfolio")}
            data-label="Component Archive"
          >
            Component Archive
          </S.TabButton>
        </S.TabBar>

        {activeTab === "portfolio" && (
          <S.PortfolioGrid>
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => project.detail && setOpenProjectId(project.id)}
                {...(MOBILE_ONLY_COMPONENTS.has(project.componentName) && {
                  className: "mobile-only",
                })}
              />
            ))}
          </S.PortfolioGrid>
        )}

        {activeTab === "work" && (
          <ProjectHistoryList
            items={workProjects}
            categories={WORK_CATEGORIES}
          />
        )}
      </S.ProjectsInner>

      {openProject?.detail?.type === "filterModal" && (
        <FilterModal isOpen onClose={closeProject} {...filterModalProps} />
      )}

      {openProject?.detail && openProject.detail.type !== "filterModal" && (
        <Modal
          isOpen
          onClose={closeProject}
          size={isDesktop ? "large" : "fullscreen"}
          contentMinHeight={400}
        >
          <ArchiveModalHead
            name={openProject.componentName}
            description={openProject.description}
            tags={openProject.tags}
          />

          {openProject.detail.type === "mainVisual" && (
            <MainVisualBnrList
              {...(openProject.detail.title !== undefined && {
                title: openProject.detail.title,
              })}
              {...(openProject.detail.desc !== undefined && {
                desc: openProject.detail.desc,
              })}
              isDesktop={isDesktop}
              items={openProject.detail.slides.map((slide, index) => (
                <div key={index}>
                  {slide.imgSrc && (
                    <Img
                      src={slide.imgSrc}
                      alt={
                        slide.value || `${openProject.title} 배너 ${index + 1}`
                      }
                    />
                  )}
                  {slide.videoSrc && (
                    <Video src={slide.videoSrc} responsive muted playsinline />
                  )}
                </div>
              ))}
            />
          )}

          {openProject.detail.type === "cardBanner" && (
            <S.ArchiveHorizontalScrollWrap>
              <CardBannerSwiperType
                isDesktop={isDesktop}
                items={openProject.detail.items.map((item, index) => (
                  <CardTypeBannerItem
                    key={index}
                    type="card"
                    {...(item.imgSrc !== undefined && {
                      imgSrc: item.imgSrc,
                    })}
                    {...(item.videoSrc !== undefined && {
                      videoSrc: item.videoSrc,
                    })}
                    {...(item.title1 !== undefined && {
                      title1: item.title1,
                    })}
                    {...(item.subTitle !== undefined && {
                      subTitle: item.subTitle,
                    })}
                  />
                ))}
              />
            </S.ArchiveHorizontalScrollWrap>
          )}

          {openProject.detail.type === "showcaseBanner" && (
            <ShowcaseBannerList
              isDesktop={isDesktop}
              items={openProject.detail.banners.map((banner) => (
                <ShowcaseBannerItem
                  key={banner.title}
                  isDesktop={isDesktop}
                  title={banner.title}
                  bannerImgSrc={banner.bannerImgSrc}
                  productItems={banner.products.map((img, index) => (
                    <ShowcaseProductItem
                      key={img}
                      imgSrc={img}
                      brand={`브랜드 ${index + 1}`}
                      name={`상품명 ${index + 1}`}
                    />
                  ))}
                />
              ))}
            />
          )}

          {openProject.detail.type === "quickMenu" && (
            <QuickMenuBar
              items1={openProject.detail.row1.map((menu) => (
                <QuickMenuBtn
                  key={menu.text}
                  text={menu.text}
                  {...(menu.imgSrc !== undefined && { imgSrc: menu.imgSrc })}
                  {...(menu.isAd !== undefined && { isAd: menu.isAd })}
                  onClick={() => {}}
                />
              ))}
              items2={openProject.detail.row2.map((menu) => (
                <QuickMenuBtn
                  key={menu.text}
                  text={menu.text}
                  {...(menu.imgSrc !== undefined && { imgSrc: menu.imgSrc })}
                  onClick={() => {}}
                />
              ))}
            />
          )}

          {openProject.detail.type === "productShowcase" && (
            <ProductShowcaseDemo items={openProject.detail.items} />
          )}

          {openProject.detail.type === "itemsScrollBar" && (
            <ItemsScrollBarDemo items={openProject.detail.items} />
          )}

          {openProject.detail.type === "customSelect" && (
            <CustomSelectDemo
              options={openProject.detail.options}
              {...(openProject.detail.price !== undefined && {
                price: openProject.detail.price,
              })}
            />
          )}

          {openProject.detail.type === "gnbSearch" && (
            <S.GnbSearchDemoWrap>
              <GnbSearch onSearch={(word) => console.log("검색:", word)} />
            </S.GnbSearchDemoWrap>
          )}

          {openProject.detail.type === "categoryMenu" && (
            <CategoryMenuDemo items={openProject.detail.items} />
          )}

          {openProject.detail.type === "textEditor" && (
            <S.TextEditorDemoWrap>
              <TextEditor
                {...(openProject.detail.placeholder !== undefined && {
                  placeholder: openProject.detail.placeholder,
                })}
              />
            </S.TextEditorDemoWrap>
          )}

          {openProject.detail.type === "draggableScroll" && (
            <DraggableScroller>
              {openProject.detail.items.map((label) => (
                <S.DraggableDemoItem key={label}>{label}</S.DraggableDemoItem>
              ))}
            </DraggableScroller>
          )}

          {openProject.detail.type === "toast" && (
            <S.ToastTriggerRow>
              <S.ToastTriggerBtn
                type="button"
                onClick={() =>
                  showToast("저장되었습니다.", { type: "success" })
                }
              >
                success
              </S.ToastTriggerBtn>
              <S.ToastTriggerBtn
                type="button"
                onClick={() =>
                  showToast("오류가 발생했습니다.", { type: "error" })
                }
              >
                error
              </S.ToastTriggerBtn>
              <S.ToastTriggerBtn
                type="button"
                onClick={() =>
                  showToast("안내 메시지입니다.", { type: "info" })
                }
              >
                info
              </S.ToastTriggerBtn>
              <S.ToastTriggerBtn
                type="button"
                onClick={() =>
                  showToast("재고가 얼마 남지 않았어요.", { type: "warning" })
                }
              >
                warning
              </S.ToastTriggerBtn>
              <S.ToastTriggerBtn
                type="button"
                onClick={() =>
                  showToast("직접 닫아야 사라지는 토스트입니다.", {
                    duration: 0,
                  })
                }
              >
                수동 닫기
              </S.ToastTriggerBtn>
            </S.ToastTriggerRow>
          )}

          {openProject.detail.type === "lnb" && (
            <LnbDemo
              services={openProject.detail.services}
              categories={openProject.detail.categories}
              brand={openProject.detail.brand}
            />
          )}

          {openProject.detail.type === "specialty" && (
            <S.MobileDemoFrame>
              <SpecialtyTemplate {...openProject.detail.specialty} />
            </S.MobileDemoFrame>
          )}

          <ViewCodeSection code={openProject.codeSnippet} />
        </Modal>
      )}
    </S.ProjectsSection>
  );
};

export default memo(Projects);
