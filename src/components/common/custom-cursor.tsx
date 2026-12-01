'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, summary, [data-cursor="hover"]';

const RING_SIZE = 32;
const RING_HOVER_SCALE = 1.8;

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // 링은 스프링으로 살짝 늦게 따라온다
  const ringX = useSpring(x, { stiffness: 600, damping: 36, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 600, damping: 36, mass: 0.4 });

  // 마우스(정밀 포인터) 환경에서만 활성화
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add('custom-cursor-active');

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as Element | null;
      setHovering(!!target?.closest?.(INTERACTIVE_SELECTOR));
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.addEventListener('pointerleave', onLeave);

    return () => {
      root.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ringScale = (hovering ? RING_HOVER_SCALE : 1) * (pressed ? 0.85 : 1);

  return (
    <div aria-hidden className='pointer-events-none fixed inset-0 z-[9999]'>
      {/* 따라오는 동그라미 */}
      <motion.div
        className='cursor-ring-glow absolute top-0 left-0 rounded-full'
        style={{
          x: ringX,
          y: ringY,
          width: RING_SIZE,
          height: RING_SIZE,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ scale: ringScale, opacity: visible ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
      >
        {/* 호버 시 안쪽을 옅게 채움 */}
        <motion.div
          className='absolute inset-0 rounded-full cursor-ring-fill'
          animate={{ opacity: hovering ? 0.14 : 0 }}
          transition={{ duration: 0.2 }}
        />
        {/* 그라데이션 테두리 */}
        <div className='cursor-ring-border absolute inset-0 rounded-full' />
      </motion.div>
      {/* 작은 점 */}
      <motion.div
        className='cursor-dot absolute top-0 left-0 h-2 w-2 rounded-full'
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0.6 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
