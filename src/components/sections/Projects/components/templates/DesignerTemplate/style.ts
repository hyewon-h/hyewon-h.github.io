import styled from "styled-components";
import { mixin } from "@/styles/index";

export const DesignerTemplate = styled.div`
  ${mixin.flex({ direction: "column", align: "stretch" })};
  position: relative;
  height: 100%;
  background-color: #fff;
  overflow: hidden;

  /* 헤더 아래 영역만 스크롤 */
  .designer-scroll {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  /* 섹션 타이틀 좌우 여백 20px (하단 컨텐츠 여백과 정렬) */
  .cont-title {
    padding: 0 20px 8px;
  }

  .crnr-tit {
    color: #000;
    font-size: 16px;
    font-weight: 600;
    line-height: 130%;
    padding-bottom: 12px;
  }

  // 브랜드
  .brand-wrap {
    .crnr-tit {
      padding: 24px 20px 0 20px;
    }

    .input-box {
      padding: 12px 20px 8px 20px;
      background-color: #fff;
    }

    .category-menubar {
      position: sticky;
      top: 0;
      z-index: 10;
      padding: 10px 0;
      background-color: #fff;

      .swiper {
        height: 32px;
        padding: 0 20px;
      }

      .item .area-click {
        ${mixin.flex({ display: "inline-flex", align: "center" })};
        height: 100%;
        margin: 0 7px;
        padding: 0;
        border-radius: 100px;
        color: #777;
        font-size: 14px;
        font-weight: 600;
        line-height: 130%;
      }

      .item.active .area-click {
        padding: 0 12px;
        border: 1px solid #000;
        background-color: #fff;
        color: #000;
      }

      .swiper-slide {
        &:first-child .area-click {
          margin-left: 0;
        }

        &:last-child .area-click {
          margin-right: 0;
        }
      }
    }

    .corner-brand-list {
      padding: 0 20px;

      .brand-list {
        .heart-brand-item {
          ${mixin.flex({
            justify: "space-between",
            align: "center",
          })};
          column-gap: 30px;
          padding: 12px 0;
          border-bottom: 1px solid #eee;

          .area-click {
            width: 100%;

            .thumbnail {
              width: 36px;
              height: 36px;
              margin-right: 10px;
            }

            .top-area {
              ${mixin.flex({
                justify: "flex-start",
                align: "center",
              })};
              column-gap: 8px;
            }

            .name-ko {
              font-size: 14px;
              font-weight: 600;
              line-height: 130%;
            }

            .name-en {
              margin-top: 2px;
              font-size: 12px;
              font-weight: 400;
              line-height: 130%;
              color: #777;
            }

            .tag {
              padding: 3px 4px;
              height: 18px;
              color: #fff;
              font-size: 10px;
              font-weight: 400;
              line-height: 12px;
              background-color: #000;
            }
          }

          .like-pick {
            width: 32px;
            height: 32px;
          }
        }

        .heart-brand-item:has(+ .corner-rising-brand) {
          border-bottom: 0;
        }
      }
    }

    .empty-box {
      padding-top: 140px;
    }

    .corner-rising-brand {
      margin: 0 -20px;
      padding: 40px 0;
      background-color: #f6f6f6;

      .reco-banner-item {
        .img {
          padding-bottom: 60%;
        }

        .area-info {
          background-color: #fff;

          .area-click {
            padding: 12px 48px 12px 12px;

            .title {
              color: #000;
              font-size: 13px;
              font-weight: 600;
              line-height: 130%;
              padding-right: 0;
            }

            .sub-title {
              margin-top: 2px;
              color: #777;
              font-size: 12px;
              font-weight: 400;
              line-height: 130%;
            }
          }

          .like-pick {
            width: 34px;
            height: 34px;
            right: 8px;
            top: 50%;
            transform: translateY(-50%);
          }
        }
      }
    }
  }

  @media ${({ theme }) => theme.media.smMax} {
    .cont-title {
      padding: ${mixin.pxToVw("0 20 8")};
    }

    .crnr-tit {
      font-size: ${mixin.pxToVw("16")};
      padding-bottom: ${mixin.pxToVw("12")};
    }

    .brand-wrap {
      .crnr-tit {
        padding: ${mixin.pxToVw("24 20 0 20")};
      }

      .input-box {
        padding: ${mixin.pxToVw("12 20 8 20")};
      }

      .category-menubar {
        padding: ${mixin.pxToVw("10 0")};

        .swiper {
          height: ${mixin.pxToVw("32")};
        }

        .item .area-click {
          margin: ${mixin.pxToVw("0 7")};
          font-size: ${mixin.pxToVw("14")};
        }

        .item.active .area-click {
          padding: ${mixin.pxToVw("0 12")};
        }
      }

      .corner-brand-list {
        padding: ${mixin.pxToVw("0 20")};

        .brand-list {
          .heart-brand-item {
            column-gap: ${mixin.pxToVw("30")};
            padding: ${mixin.pxToVw("12 0")};

            .area-click {
              .thumbnail {
                width: ${mixin.pxToVw("36")};
                height: ${mixin.pxToVw("36")};
                margin-right: ${mixin.pxToVw("10")};
              }

              .top-area {
                column-gap: ${mixin.pxToVw("8")};
              }

              .name-ko {
                font-size: ${mixin.pxToVw("14")};
              }

              .name-en {
                margin-top: ${mixin.pxToVw("2")};
                font-size: ${mixin.pxToVw("12")};
              }

              .tag {
                padding: ${mixin.pxToVw("3 4")};
                height: ${mixin.pxToVw("18")};
                font-size: ${mixin.pxToVw("10")};
                line-height: ${mixin.pxToVw("12")};
              }
            }

            .like-pick {
              width: ${mixin.pxToVw("32")};
              height: ${mixin.pxToVw("32")};
            }
          }
        }
      }

      .empty-box {
        padding-top: ${mixin.pxToVw("140")};
      }

      .corner-rising-brand {
        margin: ${mixin.pxToVw("0 -20")};
        padding: ${mixin.pxToVw("40 0")};

        .reco-banner-item {
          .area-info {
            .area-click {
              padding: ${mixin.pxToVw("12 48 12 12")};

              .title {
                font-size: ${mixin.pxToVw("13")};
              }

              .sub-title {
                margin-top: ${mixin.pxToVw("2")};
                font-size: ${mixin.pxToVw("12")};
              }
            }

            .like-pick {
              width: ${mixin.pxToVw("34")};
              height: ${mixin.pxToVw("34")};
              right: ${mixin.pxToVw("8")};
            }
          }
        }
      }
    }
  }
`;
