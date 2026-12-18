import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

type ScrollSectionButtonProps = {
  sectionIds: string[];
  downLabel: string;
  upLabel: string;
};

function ScrollSectionButton({ sectionIds, downLabel, upLabel }: ScrollSectionButtonProps) {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (nearBottom) {
          setCurrentIdx(sectionIds.length - 1);
          return;
        }

        const probeY = window.innerHeight * 0.4;
        let idx = 0;
        sectionIds.forEach((id, i) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= probeY) {
            idx = i;
          }
        });
        setCurrentIdx(idx);
      });
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', update);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  const isAtBottom = currentIdx >= sectionIds.length - 1;

  const handleClick = () => {
    const targetId = isAtBottom ? sectionIds[0] : sectionIds[currentIdx + 1];
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isAtBottom ? upLabel : downLabel}
      title={isAtBottom ? upLabel : downLabel}
      className="fixed bottom-6 right-5 sm:right-7 z-40 w-13 h-13 rounded-full bg-neutral-900 text-white shadow-lg shadow-black/25 hover:bg-teal-600 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer"
    >
      <ChevronDown
        strokeWidth={2.5}
        className={`w-6 h-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isAtBottom ? 'rotate-180' : ''
        }`}
      />
    </button>
  );
}

export default ScrollSectionButton;
