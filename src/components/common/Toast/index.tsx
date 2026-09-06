import React, { useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "styled-components";
import { theme } from "@/styles/theme";
import { IS_BROWSER } from "@/utils/commonUtils";
import { IconX } from "@/components/common/svg";
import * as S from "./style";
import type { ToastType } from "./style";

export type { ToastType };

interface ToastData {
  id: number;
  type: ToastType;
  message: React.ReactNode;
  icon?: React.ReactNode;
  closing: boolean;
}

export interface ShowToastOptions {
  /** 토스트 종류 (기본: 'info') */
  type?: ToastType;
  /** 자동 사라짐 시간(ms). 0이면 수동으로만 닫힘 (기본: 3000) */
  duration?: number;
  /** 커스텀 아이콘 (지정하지 않으면 아이콘 영역 없음) */
  icon?: React.ReactNode;
}

const EXIT_DURATION = 200; // style.ts fadeOut 시간과 동기화

let toasts: ToastData[] = [];
let idSeed = 0;
const listeners = new Set<() => void>();
const timers = new Map<number, ReturnType<typeof setTimeout>>();

const getSnapshot = () => toasts;
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
const notify = () => listeners.forEach((listener) => listener());

const clearTimer = (id: number) => {
  const timer = timers.get(id);
  if (timer) {
    clearTimeout(timer);
    timers.delete(id);
  }
};

// 특정 토스트 즉시 제거 (퇴장 애니메이션 재생 후 목록에서 제거)
export const removeToast = (id: number) => {
  clearTimer(id);
  toasts = toasts.map((toast) =>
    toast.id === id ? { ...toast, closing: true } : toast,
  );
  notify();
  const exitTimer = setTimeout(() => {
    toasts = toasts.filter((toast) => toast.id !== id);
    notify();
  }, EXIT_DURATION);
  timers.set(id, exitTimer);
};

let root: ReturnType<typeof createRoot> | null = null;

const ensureMounted = () => {
  if (!IS_BROWSER || root) return;
  const container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  // 앱의 ThemeProvider 트리 밖에 별도로 마운트되는 루트이므로 theme을 직접 주입한다
  root.render(
    <ThemeProvider theme={theme}>
      <ToastViewport />
    </ThemeProvider>,
  );
};

// 토스트 노출: 어디서든 바로 호출 → 생성된 id 반환
export const showToast = (
  message: React.ReactNode,
  options?: ShowToastOptions,
): number => {
  const id = ++idSeed;
  const duration = options?.duration ?? 3000;
  toasts = [
    ...toasts,
    {
      id,
      type: options?.type ?? "info",
      message,
      icon: options?.icon,
      closing: false,
    },
  ];
  ensureMounted();
  notify();

  if (duration > 0) {
    const timer = setTimeout(() => removeToast(id), duration);
    timers.set(id, timer);
  }
  return id;
};

const ToastViewport = () => {
  const items = useSyncExternalStore(subscribe, getSnapshot);

  if (items.length === 0) return null;

  return (
    <S.ToastViewport role="region" aria-label="알림">
      {items.map((toast) => (
        <S.ToastItem
          key={toast.id}
          $type={toast.type}
          $closing={toast.closing}
          role="alert"
        >
          {toast.icon && (
            <span className="icon" aria-hidden="true">
              {toast.icon}
            </span>
          )}
          <span className="message">{toast.message}</span>
          <button
            type="button"
            className="close"
            aria-label="알림 닫기"
            onClick={() => removeToast(toast.id)}
          >
            <IconX />
          </button>
        </S.ToastItem>
      ))}
    </S.ToastViewport>
  );
};

export default showToast;
