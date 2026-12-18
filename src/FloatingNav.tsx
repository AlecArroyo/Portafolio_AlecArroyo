import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export type NavItem = {
  label: string;
  href: string;
  sectionId: string;
};

type FloatingNavProps = {
  items: NavItem[];
};

type PillMetrics = {
  left: number;
  width: number;
  ready: boolean;
};

function FloatingNav({ items }: FloatingNavProps) {
  const [activeId, setActiveId] = useState(items[0]?.sectionId ?? 'home');
  const [metrics, setMetrics] = useState<PillMetrics>({ left: 0, width: 0, ready: false });
  const [morphKey, setMorphKey] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [isScrolled, setIsScrolled] = useState(false);

  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const activeIdRef = useRef(activeId);
  const lockUntilRef = useRef(0);

  activeIdRef.current = activeId;

  const updateActive = (nextId: string) => {
    if (nextId === activeIdRef.current) return;
    const prevIdx = items.findIndex((i) => i.sectionId === activeIdRef.current);
    const nextIdx = items.findIndex((i) => i.sectionId === nextId);
    setDirection(nextIdx >= prevIdx ? 'right' : 'left');
    setActiveId(nextId);
    setMorphKey((k) => k + 1);
  };

  const measureActive = () => {
    const btn = buttonRefs.current[activeIdRef.current];
    if (!btn) return;
    setMetrics({
      left: btn.offsetLeft,
      width: btn.offsetWidth,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    measureActive();
  }, [activeId, items]);

  useEffect(() => {
    window.addEventListener('resize', measureActive);
    if (document.fonts?.ready) {
      document.fonts.ready.then(measureActive);
    }
    return () => window.removeEventListener('resize', measureActive);
  }, []);

  // Scroll-spy: automatically slide the pill as the user scrolls through sections
  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        setIsScrolled(window.scrollY > 24);

        if (Date.now() < lockUntilRef.current) return;

        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (nearBottom && items.length > 0) {
          updateActive(items[items.length - 1].sectionId);
          return;
        }

        const probeY = window.innerHeight * 0.38;
        let current = items[0]?.sectionId ?? 'home';
        for (const item of items) {
          const el = document.getElementById(item.sectionId);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY) {
            current = item.sectionId;
          }
        }
        updateActive(current);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [items]);

  const handleClick = (item: NavItem) => {
    lockUntilRef.current = Date.now() + 750;
    updateActive(item.sectionId);
    const target = document.getElementById(item.sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed top-4 left-3 md:top-5 md:left-1/2 md:-translate-x-1/2 z-50 font-Quicksand"
    >
      <div
        className={`relative flex items-center gap-0.5 md:gap-2 p-1 md:p-1.5 rounded-full border border-neutral-200/90 backdrop-blur-md transition-shadow duration-300 ${
          isScrolled
            ? 'bg-neutral-200/80 shadow-lg shadow-black/5'
            : 'bg-neutral-200/70 shadow-sm'
        }`}
      >
        {/* Crisp, GPU-accelerated Liquid Droplet Pill (no SVG pixelation) */}
        {metrics.ready && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 bottom-1 md:top-1.5 md:bottom-1.5 left-0 will-change-transform"
            style={{
              width: `${metrics.width}px`,
              transform: `translate3d(${metrics.left}px, 0, 0)`,
              transition:
                'transform 540ms cubic-bezier(0.22, 1.08, 0.36, 1), width 540ms cubic-bezier(0.22, 1.08, 0.36, 1)',
            }}
          >
            <span
              key={`morph-${morphKey}`}
              className={`block w-full h-full rounded-full bg-neutral-900 shadow-sm will-change-transform ${
                morphKey > 0
                  ? direction === 'right'
                    ? 'animate-droplet-right'
                    : 'animate-droplet-left'
                  : ''
              }`}
            />
          </span>
        )}

        {/* Nav Buttons (consistent font-medium prevents width jitter) */}
        {items.map((item) => {
          const isActive = activeId === item.sectionId;
          return (
            <button
              key={item.sectionId}
              ref={(el) => {
                buttonRefs.current[item.sectionId] = el;
              }}
              type="button"
              onClick={() => handleClick(item)}
              className={`relative z-10 px-3.5 py-1.5 md:px-6 md:py-2 rounded-full text-xs md:text-base font-medium transition-colors duration-300 cursor-pointer ${
                isActive ? 'text-white' : 'text-neutral-700 hover:text-neutral-950'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default FloatingNav;
