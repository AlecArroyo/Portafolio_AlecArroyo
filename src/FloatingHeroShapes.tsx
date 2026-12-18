import { useEffect, useRef } from 'react';

type ShapeDepth = {
  scrollFactor: number; // px of vertical parallax per px of scroll (subtle, slow)
  mouseFactor: number;  // max px of horizontal/vertical shift on cursor move
};

const SHAPE_DEPTHS: ShapeDepth[] = [
  { scrollFactor: 0.16, mouseFactor: 14 }, // 1. Hope (top-left)
  { scrollFactor: 0.10, mouseFactor: 9 },  // 2. Rainbow (upper-center, deeper)
  { scrollFactor: 0.20, mouseFactor: 16 }, // 3. Explosion (top-right, closer)
  { scrollFactor: 0.22, mouseFactor: 18 }, // 4. Depth (bottom-left, closer)
  { scrollFactor: 0.12, mouseFactor: 10 }, // 5. Heavy Waves (bottom-center)
  { scrollFactor: 0.08, mouseFactor: 8 },  // 6. Soft Star (bottom-right, distant)
];

function FloatingHeroShapes() {
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let targetScrollY = window.scrollY;
    let currentScrollY = targetScrollY;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let rafId = 0;

    const onScroll = () => {
      targetScrollY = Math.min(window.scrollY, window.innerHeight * 1.4);
    };

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
    };

    const tick = () => {
      // Very slow, silky damping (lerp) so the parallax feels weightless in space
      currentScrollY += (targetScrollY - currentScrollY) * 0.055;
      currentMouseX += (targetMouseX - currentMouseX) * 0.04;
      currentMouseY += (targetMouseY - currentMouseY) * 0.04;

      for (let i = 0; i < SHAPE_DEPTHS.length; i++) {
        const el = layerRefs.current[i];
        if (!el) continue;
        const { scrollFactor, mouseFactor } = SHAPE_DEPTHS[i];
        const x = currentMouseX * mouseFactor;
        const y = -currentScrollY * scrollFactor + currentMouseY * mouseFactor;
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0 opacity-45 md:opacity-100"
    >
      {/* 1. Hope — top-left blue circle star */}
      <div
        ref={(el) => {
          layerRefs.current[0] = el;
        }}
        className="absolute left-[-2%] md:left-[8%] top-[10%] md:top-[12%] scale-[0.55] md:scale-100 will-change-transform"
      >
        <div className="animate-space-float-a" style={{ animationDuration: '11s' }}>
          <div className="animate-space-spin-cw" style={{ animationDuration: '34s' }}>
            <svg width="122" height="122" viewBox="0 0 122 122" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M111.851 90.2518C111.851 90.2518 126.013 67.1233 120.05 44.8702C114.087 22.6177 90.2592 9.6682 90.2592 9.6682C90.2592 9.6682 90.1861 9.78722 90.053 10.0166C90.109 9.9196 90.1529 9.84147 90.1855 9.7839C90.2298 9.70501 90.2516 9.66383 90.2516 9.66383C90.2516 9.66383 67.123 -4.49713 44.8702 1.46527C22.6176 7.42804 9.66808 31.2561 9.66808 31.2561C9.66808 31.2561 32.7971 45.4171 55.0494 39.4544C75.389 34.0049 87.9565 13.6294 89.9669 10.1658C87.973 13.6389 76.611 34.7104 82.0609 55.0495C88.0235 77.3021 111.851 90.2518 111.851 90.2518ZM1.46526 76.6449C-4.49725 54.3924 9.66371 31.2637 9.66371 31.2637C9.66371 31.2637 33.492 44.2135 39.4543 66.4659C44.9046 86.8054 33.5426 107.877 31.5482 111.35C33.5592 107.886 46.1266 87.5109 66.4658 82.061C88.7184 76.0985 111.847 90.2593 111.847 90.2593C111.847 90.2593 98.8979 114.088 76.6449 120.05C54.3923 126.012 31.2636 111.852 31.2636 111.852C31.2636 111.852 31.3302 111.729 31.4622 111.499C31.3292 111.728 31.256 111.847 31.256 111.847C31.256 111.847 7.428 98.8976 1.46526 76.6449Z"
                fillRule="evenodd"
                clipRule="evenodd"
                fill="#35649E"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 2. Rainbow — upper-left-center red arch */}
      <div
        ref={(el) => {
          layerRefs.current[1] = el;
        }}
        className="absolute left-[28%] top-[18%] scale-75 md:scale-100 will-change-transform"
      >
        <div
          className="animate-space-float-b"
          style={{ animationDuration: '9.5s', animationDelay: '-2s' }}
        >
          <div className="animate-space-spin-ccw" style={{ animationDuration: '26s' }}>
            <svg width="55" height="45" viewBox="0 0 55 45" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M37.6959 25.8043L54.6407 16.0373C46.0908 1.20414 27.9109 -4.33667 14.0347 3.66157C0.15853 11.6598 -4.15929 30.1684 4.39054 45.0015L21.3353 35.2345C18.5516 30.405 19.9574 24.3791 24.4753 21.775C28.9932 19.1709 34.9122 20.9748 37.6959 25.8043Z"
                fillRule="evenodd"
                clipRule="evenodd"
                fill="#F13A3A"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 3. Explosion — top-right cyan starburst */}
      <div
        ref={(el) => {
          layerRefs.current[2] = el;
        }}
        className="hidden sm:block absolute right-[2%] md:right-[8%] top-[12%] scale-[0.55] md:scale-100 will-change-transform"
      >
        <div
          className="animate-space-float-a"
          style={{ animationDuration: '13s', animationDelay: '-4s' }}
        >
          <div className="animate-space-spin-cw" style={{ animationDuration: '40s' }}>
            <svg width="118" height="118" viewBox="0 0 118 118" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M74.9603 83.7187L53.7994 118L56.6685 82.6358L15.7812 99.5965L44.8328 72.5323L0 74.3364L35.5076 60.9847L0 33.9205L39.0942 40.4159V0L53.7994 40.4159L74.9603 4.69113L67.4286 44.3852L98.2737 13.3517L74.9603 51.2415L111.185 36.8074L74.9603 65.3148H118L74.9603 83.7187Z"
                fill="#4CD8EE"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 4. Depth — bottom-left teal geometric cross */}
      <div
        ref={(el) => {
          layerRefs.current[3] = el;
        }}
        className="absolute left-[-2%] md:left-[3%] bottom-[6%] md:bottom-[8%] scale-[0.55] md:scale-100 will-change-transform"
      >
        <div
          className="animate-space-float-b"
          style={{ animationDuration: '12s', animationDelay: '-3s' }}
        >
          <div className="animate-space-spin-ccw" style={{ animationDuration: '36s' }}>
            <svg width="128" height="128" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M107.778 16.9167L70.8056 2.78726e-05L53.889 36.9723L16.9167 20.0557L-9.29087e-06 57.028L36.9723 73.9446L20.0556 110.917L57.0279 127.834L73.9446 90.8613L110.917 107.778L127.834 70.8057L90.8613 53.889L107.778 16.9167ZM90.8613 53.889L73.9446 90.8613L36.9723 73.9446L53.889 36.9723L90.8613 53.889Z"
                fillRule="evenodd"
                clipRule="evenodd"
                fill="#03B0B9"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 5. Heavy Waves — bottom-center dark squiggle */}
      <div
        ref={(el) => {
          layerRefs.current[4] = el;
        }}
        className="hidden sm:block absolute left-[38%] bottom-[11%] scale-75 md:scale-100 will-change-transform"
      >
        <div
          className="animate-space-float-a"
          style={{ animationDuration: '10.5s', animationDelay: '-1.5s' }}
        >
          <div className="animate-space-spin-cw" style={{ animationDuration: '32s' }}>
            <svg width="99" height="22" viewBox="0 0 99 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M1.5 1.5C6.30169 1.5 6.30169 20.5 11.1034 20.5C15.9051 20.5 15.9051 1.5 20.7068 1.5C25.5084 1.5 25.5085 20.5 30.2989 20.5C35.1007 20.5 35.1007 1.5 39.891 1.5C44.6928 1.5 44.6928 20.5 49.4831 20.5C54.2849 20.5 54.2849 1.5 59.0863 1.5C63.8881 1.5 63.8881 20.5 68.6899 20.5C73.4914 20.5 73.4914 1.5 78.2932 1.5C83.095 1.5 83.095 20.5 87.8968 20.5C92.6982 20.5 92.6982 1.5 97.5 1.5"
                strokeWidth="3"
                strokeMiterlimit="10"
                strokeLinecap="round"
                stroke="#4F4F4F"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 6. Soft Star — bottom-right orange 4-point star */}
      <div
        ref={(el) => {
          layerRefs.current[5] = el;
        }}
        className="absolute right-[10%] md:right-[11%] bottom-[13%] scale-75 md:scale-100 will-change-transform"
      >
        <div
          className="animate-space-float-b"
          style={{ animationDuration: '8.5s', animationDelay: '-5s' }}
        >
          <div className="animate-space-spin-cw" style={{ animationDuration: '24s' }}>
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M0.201119 3.1542C-0.410715 2.4462 0.498391 1.45042 1.25903 1.99543L7.63956 6.56819C15.8786 12.4728 27.0903 11.9627 34.7589 5.33432L40.6979 0.201038C41.4059 -0.410877 42.4017 0.498229 41.8566 1.25895L37.2839 7.63948C31.3793 15.8784 31.8894 27.0901 38.5178 34.7588L43.6511 40.6977C44.263 41.4058 43.3539 42.4016 42.5932 41.8565L36.2126 37.2837C27.9737 31.3791 16.762 31.8893 9.09326 38.5177L3.15435 43.651C2.44635 44.2628 1.45057 43.3537 1.99558 42.5931L6.56833 36.2126C12.473 27.9736 11.9629 16.7618 5.3344 9.09311L0.201119 3.1542Z"
                fill="#F2994A"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FloatingHeroShapes;
