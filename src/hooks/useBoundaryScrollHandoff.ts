import { RefObject, useEffect } from 'react';

const OVERFLOW_TOLERANCE = 2;
const BOUNDARY_TOLERANCE = 1;

/**
 * Coordinates internal container scrolling with outer page (Lenis / native) scrolling:
 * - Scrolls internally when overflow exists and the container has room in the gesture direction.
 * - Hands off wheel and touch gestures to the outer page once at the top/bottom boundary,
 *   or immediately when no internal overflow exists.
 */
export function useBoundaryScrollHandoff(
  containerRef: RefObject<HTMLElement | null>,
  active = true
) {
  useEffect(() => {
    if (!active) return;
    const el = containerRef.current;
    if (!el) return;

    let startX: number | null = null;
    let startY: number | null = null;
    let lastY: number | null = null;
    let axis: 'x' | 'y' | null = null;
    let startedAtTop = false;
    let startedAtBottom = false;
    let handedOff = false;

    const resetTouch = () => {
      startX = null;
      startY = null;
      lastY = null;
      axis = null;
      startedAtTop = false;
      startedAtBottom = false;
      handedOff = false;
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY === 0 || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

      const { scrollTop, scrollHeight, clientHeight } = el;
      if (scrollHeight <= clientHeight + OVERFLOW_TOLERANCE) return;

      const atTop = scrollTop <= BOUNDARY_TOLERANCE;
      const atBottom = scrollTop + clientHeight >= scrollHeight - BOUNDARY_TOLERANCE;

      if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
        // Keep wheel inside this container so Lenis/outer page does not intercept it
        e.stopPropagation();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        resetTouch();
        return;
      }

      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      lastY = touch.clientY;
      axis = null;
      handedOff = false;

      const { scrollTop, scrollHeight, clientHeight } = el;
      startedAtTop = scrollTop <= BOUNDARY_TOLERANCE;
      startedAtBottom = scrollTop + clientHeight >= scrollHeight - BOUNDARY_TOLERANCE;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1 || startX === null || startY === null || lastY === null) {
        return;
      }

      const touch = e.touches[0];
      const totalDX = touch.clientX - startX;
      const totalDY = touch.clientY - startY;

      if (axis === null && (Math.abs(totalDX) > 6 || Math.abs(totalDY) > 6)) {
        axis = Math.abs(totalDX) > Math.abs(totalDY) * 1.2 ? 'x' : 'y';
      }

      if (axis !== 'y') return;

      const stepDY = lastY - touch.clientY;
      lastY = touch.clientY;

      const { scrollTop, scrollHeight, clientHeight } = el;
      if (scrollHeight <= clientHeight + OVERFLOW_TOLERANCE) return;

      const atTop = scrollTop <= BOUNDARY_TOLERANCE;
      const atBottom = scrollTop + clientHeight >= scrollHeight - BOUNDARY_TOLERANCE;

      if (
        handedOff ||
        (startedAtBottom && atBottom && stepDY > 0) ||
        (startedAtTop && atTop && stepDY < 0)
      ) {
        handedOff = true;
        if (e.cancelable) e.preventDefault();
        window.scrollBy(0, stepDY);
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: true });
    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    el.addEventListener('touchend', resetTouch, { passive: true });
    el.addEventListener('touchcancel', resetTouch, { passive: true });

    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', resetTouch);
      el.removeEventListener('touchcancel', resetTouch);
    };
  }, [containerRef, active]);
}
