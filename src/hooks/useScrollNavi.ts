import { useEffect, useRef, useState, useCallback } from "react";

// 수동 스크롤(클릭 이동) 종료 판정 대기시간. 스크롤 이벤트가 이 시간 동안
// 더 들어오지 않으면 스무스 스크롤이 실제로 멈췄다고 간주함
const MANUAL_SCROLL_END_DELAY = 150;

export const useScrollNavi = (sectionIds: string[]) => {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? "");
  const isManualScrolling = useRef(false);
  const sectionIdsRef = useRef(sectionIds);
  const armManualScrollEndRef = useRef<() => void>(() => {});

  // sectionIds 변경 시 ref 동기화 (실제론 모듈 상수라 변경 없음)
  useEffect(() => {
    sectionIdsRef.current = sectionIds;
  });

  useEffect(() => {
    const getActiveSection = () => {
      // 뷰포트 상단 30% 지점을 기준으로 해당 지점을 지나간 마지막 섹션을 활성화
      const threshold = window.innerHeight * 0.3;
      let current = sectionIdsRef.current[0] ?? "";

      for (const id of sectionIdsRef.current) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      return current;
    };

    let scrollSpyTimer: ReturnType<typeof setTimeout> | null = null;
    let manualScrollEndTimer: ReturnType<typeof setTimeout> | null = null;

    // 클릭 이동한 스무스 스크롤 소요 시간은 이동 거리에 따라 달라짐
    // 고정 타임아웃으로 수동 스크롤 모드를 풀면, 스크롤이 아직 목적지에
    // 도착하기 전에 풀려서 중간 섹션이 activeSection으로 잠깐 잡히는
    // 깜빡임이 생김. 그래서 "스크롤 이벤트가 잠잠해질 때"를 종료 시점으로 삼음
    const armManualScrollEnd = () => {
      if (manualScrollEndTimer !== null) clearTimeout(manualScrollEndTimer);
      manualScrollEndTimer = setTimeout(() => {
        isManualScrolling.current = false;
        setActiveSection(getActiveSection());
      }, MANUAL_SCROLL_END_DELAY);
    };
    armManualScrollEndRef.current = armManualScrollEnd;

    const handleScroll = () => {
      if (isManualScrolling.current) {
        armManualScrollEnd();
        return;
      }
      if (scrollSpyTimer !== null) return;
      scrollSpyTimer = setTimeout(() => {
        setActiveSection(getActiveSection());
        scrollSpyTimer = null;
      }, 80);
    };

    // 초기 활성 섹션 설정
    setActiveSection(getActiveSection());
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollSpyTimer !== null) clearTimeout(scrollSpyTimer);
      if (manualScrollEndTimer !== null) clearTimeout(manualScrollEndTimer);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    isManualScrolling.current = true;
    setActiveSection(sectionId);
    element.scrollIntoView({ behavior: "smooth" });
    armManualScrollEndRef.current();
  }, []);

  return { activeSection, scrollToSection };
};
