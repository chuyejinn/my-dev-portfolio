'use client';

import { useCallback, useEffect, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'focus-mode';
const CHANGE_EVENT = 'focus-mode-change';
const HTML_CLASS = 'focus-mode';
const ACTIVE_ATTR = 'data-focus-active';
const SECTION_SELECTOR = 'main section';
/** 화면 위에서 이 비율 지점에 걸친 섹션을 "지금 보는 섹션"으로 판단 */
const FOCUS_LINE = 0.4;

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener('storage', callback); // 다른 탭에서 바꾼 경우
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

/** 기본값은 켜짐. 사용자가 직접 끈 경우('0')에만 꺼진 상태로 기억 */
const DEFAULT_ENABLED = true;

function getSnapshot() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === null ? DEFAULT_ENABLED : saved === '1';
  } catch {
    return DEFAULT_ENABLED;
  }
}

function getServerSnapshot() {
  return DEFAULT_ENABLED;
}

function updateActiveSection() {
  const sections = document.querySelectorAll<HTMLElement>(SECTION_SELECTOR);
  if (sections.length === 0) return;

  const line = window.innerHeight * FOCUS_LINE;
  let active: HTMLElement | null = null;
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= line && rect.bottom > line) {
      active = section;
      break;
    }
  }
  // 페이지 맨 아래에 닿으면 마지막 섹션을 활성화 (짧은 마지막 섹션 대비)
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  if (atBottom) active = sections[sections.length - 1];
  if (!active) return;

  sections.forEach((section) => {
    section.toggleAttribute(ACTIVE_ATTR, section === active);
  });
}

function clearActiveSection() {
  document
    .querySelectorAll(`[${ACTIVE_ATTR}]`)
    .forEach((el) => el.removeAttribute(ACTIVE_ATTR));
}

/**
 * 집중 모드(헤더의 Blur 스위치) on/off 상태.
 * 켜면 지금 보고 있는 섹션만 선명하고 나머지 섹션은 흐려진다.
 * localStorage에 저장해서 새로고침해도 유지된다.
 */
export function useFocusMode() {
  const enabled = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove(HTML_CLASS);
      clearActiveSection();
      return;
    }

    // 클래스보다 활성 섹션을 먼저 표시해야 현재 섹션이 깜빡이지 않음
    updateActiveSection();
    root.classList.add(HTML_CLASS);

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [enabled]);

  const setEnabled = useCallback((next: boolean) => {
    try {
      localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
    } catch {
      // 저장소를 쓸 수 없는 환경에서는 토글이 동작하지 않음
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return [enabled, setEnabled] as const;
}
