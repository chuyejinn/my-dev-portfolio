'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
// 코드용 글꼴 (외부 요청 없이 패키지에서 제공, /ide 화면에서만 로드)
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/nanum-gothic-coding/400.css';
import '@fontsource/nanum-gothic-coding/700.css';
import { leadingSpaces, type CodeLine, type Token } from './tokens';

type CodeViewProps = {
  lines: CodeLine[];
  /** 들여쓰기 한 단계의 공백 수 (가이드선 간격) */
  tabSize: number;
};

const LINE_REVEAL_STEP_MS = 14;
const LINE_REVEAL_MAX_MS = 700;

const QUOTED = /^(['"`])([\s\S]*)$/;

/** 문자열의 따옴표는 흐리게 해서 내용이 먼저 읽히도록 */
function TokenText({ token }: { token: Token }) {
  const m = token.kind === 'str' ? QUOTED.exec(token.text) : null;
  if (!m) return <>{token.text}</>;
  return (
    <>
      <span className='tok-quote'>{m[1]}</span>
      {m[2]}
      <span className='tok-quote'>{m[1]}</span>
    </>
  );
}

function TokenSpan({ token }: { token: Token }) {
  const className = cn(
    token.kind && `tok-${token.kind}`,
    token.strong && 'tok-strong'
  );
  if (token.href) {
    const external = token.href.startsWith('http');
    return (
      <a
        href={token.href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={cn(className, 'tok-link')}
      >
        <TokenText token={token} />
      </a>
    );
  }
  return (
    <span className={className || undefined}>
      <TokenText token={token} />
    </span>
  );
}

/** 미니맵 한 줄: 토큰 길이만큼의 색 막대 */
function MinimapLine({ line }: { line: CodeLine }) {
  return (
    <div className='flex h-[3px] gap-px'>
      {line.map((token, i) => {
        const width = Math.min(token.text.length, 60);
        if (!token.kind && token.text.trim() === '') {
          return <span key={i} style={{ width }} />;
        }
        return (
          <span
            key={i}
            className={cn(
              'rounded-[1px] opacity-70',
              token.kind ? `tok-bg-${token.kind}` : 'tok-bg-plain'
            )}
            style={{ width }}
          />
        );
      })}
    </div>
  );
}

export function CodeView({ lines, tabSize }: CodeViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const minimapRef = useRef<HTMLDivElement>(null);

  // 미니맵의 "현재 보이는 영역" 표시를 스크롤에 맞춰 이동 (리렌더 없이 DOM 직접 갱신)
  useEffect(() => {
    const scroller = scrollRef.current;
    const slider = sliderRef.current;
    const minimap = minimapRef.current;
    if (!scroller || !slider || !minimap) return;

    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = scroller;
      const ratio = scrollHeight > 0 ? clientHeight / scrollHeight : 1;
      const mapHeight = minimap.scrollHeight;
      slider.style.height = `${Math.max(ratio * mapHeight, 24)}px`;
      slider.style.transform = `translateY(${(scrollTop / Math.max(scrollHeight, 1)) * mapHeight}px)`;
      slider.style.opacity = ratio >= 1 ? '0' : '1';
    };
    update();
    scroller.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(scroller);
    return () => {
      scroller.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, [lines]);

  // 미니맵 클릭 → 해당 위치로 이동
  const onMinimapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const scroller = scrollRef.current;
    const minimap = minimapRef.current;
    if (!scroller || !minimap) return;
    const rect = minimap.getBoundingClientRect();
    const ratio = (e.clientY - rect.top) / minimap.scrollHeight;
    scroller.scrollTo({
      top: ratio * scroller.scrollHeight - scroller.clientHeight / 2,
      behavior: 'smooth',
    });
  };

  return (
    <div className='flex min-h-0 flex-1'>
      <div
        ref={scrollRef}
        className='code-view min-w-0 flex-1 overflow-y-auto py-2'
      >
        {lines.map((line, i) => {
          const indent = leadingSpaces(line);
          const tokens =
            indent > 0
              ? [{ text: line[0].text.trimStart() }, ...line.slice(1)]
              : line;
          const isLast = i === lines.length - 1;
          return (
            <div
              key={i}
              className='code-line group flex hover:bg-[var(--vsc-line-hover)]'
              style={{
                animationDelay: `${Math.min(i * LINE_REVEAL_STEP_MS, LINE_REVEAL_MAX_MS)}ms`,
              }}
            >
              <span
                aria-hidden
                className='w-14 shrink-0 select-none pr-5 text-right text-[var(--vsc-line-number)] group-hover:text-[var(--vsc-fg)]'
              >
                {i + 1}
              </span>
              {indent > 0 && (
                <span
                  aria-hidden
                  className='code-indent shrink-0 self-stretch'
                  style={
                    {
                      width: `${indent}ch`,
                      '--tab': `${tabSize}ch`,
                    } as React.CSSProperties
                  }
                />
              )}
              <span className='min-w-0 flex-1 whitespace-pre-wrap break-words pr-6'>
                {tokens.map((token, j) => (
                  <TokenSpan key={j} token={token} />
                ))}
                {isLast && <span aria-hidden className='code-caret' />}
              </span>
            </div>
          );
        })}
        {/* 마지막 줄 아래 여백 (VS Code의 scroll beyond last line) */}
        <div aria-hidden className='h-[40vh]' />
      </div>

      {/* Minimap */}
      <div
        aria-hidden
        className='relative hidden w-24 shrink-0 cursor-pointer overflow-hidden border-l border-[var(--vsc-border)] px-2 py-1 lg:block'
        onClick={onMinimapClick}
      >
        <div ref={minimapRef} className='flex flex-col gap-px'>
          {lines.map((line, i) => (
            <MinimapLine key={i} line={line} />
          ))}
        </div>
        <div
          ref={sliderRef}
          className='pointer-events-none absolute inset-x-0 top-0 bg-[var(--vsc-minimap-slider)] transition-opacity'
        />
      </div>
    </div>
  );
}
