import { useEffect, useRef, useState } from 'react';
import { FaGithub } from 'react-icons/fa';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { CarouselLabels } from './translations';

export type CarouselProject = {
  name: string;
  problemTitle: string;
  problem: string;
  solutionTitle?: string;
  solution: string;
  tags: string[];
  image?: string;
  problemImage?: string;
  solutionImage?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
};

type ProjectCarouselProps = {
  projects: CarouselProject[];
  labels: CarouselLabels;
};

type ExitingState = {
  index: number;
  tab: 'problem' | 'solution';
  direction: 'next' | 'prev';
  id: number;
};

function ProjectSlide({
  project,
  isSolution,
  labels,
  animateImagePop = false,
  className = '',
}: {
  project: CarouselProject;
  isSolution: boolean;
  labels: CarouselLabels;
  animateImagePop?: boolean;
  className?: string;
}) {
  const problemImg = project.problemImage ?? project.image;
  const solutionImg = project.solutionImage ?? project.image;

  return (
    <div className={className}>
      {/* Choreographed Desktop Stage: Problem (Left) <-> Translating Image <-> Solution (Right) */}
      <div className="hidden md:block relative w-full md:h-[460px] lg:h-[430px] overflow-hidden">
        {/* LEFT COLUMN: Problem Content (clean storytelling: title + description only) */}
        <div
          aria-hidden={isSolution}
          className={`absolute left-0 top-1/2 -translate-y-1/2 w-[42%] flex flex-col gap-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isSolution
              ? 'opacity-0 -translate-x-12 pointer-events-none'
              : 'opacity-100 translate-x-0 delay-150 pointer-events-auto'
          }`}
        >
          <h3 className="text-neutral-900 text-3xl lg:text-4xl font-normal tracking-tight leading-tight">
            {project.problemTitle}
          </h3>

          <p className="text-neutral-600 text-base leading-relaxed">
            {project.problem}
          </p>
        </div>

        {/* TRANSLATING MEDIA SHOWCASE (Right on Problem -> Left on Solution) */}
        <div
          className={`absolute left-0 top-1/2 -translate-y-1/2 w-[54%] will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isSolution ? 'translate-x-0' : 'translate-x-[85.185%]'
          }`}
        >
          <div
            className={`relative w-full aspect-[4/3] rounded-[32px] bg-neutral-100 border border-neutral-200 shadow-md overflow-hidden will-change-transform ${
              animateImagePop ? 'animate-image-pop' : ''
            }`}
          >
            {problemImg ? (
              <img
                src={problemImg}
                alt={`${project.name} — problem`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${
                  isSolution && solutionImg !== problemImg ? 'opacity-0' : 'opacity-100'
                }`}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-neutral-400 text-sm">
                Project preview
              </div>
            )}

            {solutionImg && solutionImg !== problemImg && (
              <img
                src={solutionImg}
                alt={`${project.name} — solution`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-out ${
                  isSolution ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}

            {/* Floating GitHub icon — top-right corner of image */}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} GitHub repository`}
                title="GitHub"
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/80 shadow-md text-neutral-800 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <FaGithub className="text-xl" />
              </a>
            )}

            {/* Floating Live Demo button — bottom-right corner of image */}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-900/90 backdrop-blur-md text-white text-xs sm:text-sm font-medium shadow-md hover:bg-teal-600 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                {labels.liveDemo}
              </a>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Solution Content (project title + solution + tech stack) */}
        <div
          aria-hidden={!isSolution}
          className={`absolute right-0 top-1/2 -translate-y-1/2 w-[42%] flex flex-col gap-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isSolution
              ? 'opacity-100 translate-x-0 delay-150 pointer-events-auto'
              : 'opacity-0 translate-x-12 pointer-events-none'
          }`}
        >
          <h3 className="text-neutral-900 text-3xl lg:text-4xl font-normal tracking-tight leading-tight">
            {project.solutionTitle ?? project.name}
          </h3>

          <p className="text-neutral-600 text-base leading-relaxed">
            {project.solution}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs bg-neutral-100 border border-neutral-200/80 px-2.5 py-1 rounded-md text-neutral-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive Mobile Layout */}
      <div className="md:hidden flex flex-col gap-6">
        <div
          className={`relative w-full aspect-[4/3] rounded-[28px] bg-neutral-100 border border-neutral-200 shadow-md overflow-hidden will-change-transform ${
            animateImagePop ? 'animate-image-pop' : ''
          }`}
        >
          {problemImg && (
            <img
              src={isSolution ? solutionImg : problemImg}
              alt={`${project.name} — ${isSolution ? 'solution' : 'problem'}`}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} GitHub repository`}
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200/80 shadow-md text-neutral-800 hover:bg-neutral-900 hover:text-white transition-all duration-300"
            >
              <FaGithub className="text-lg" />
            </a>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-900/90 backdrop-blur-md text-white text-xs font-medium shadow-md hover:bg-teal-600 transition-all duration-300"
            >
              {labels.liveDemo}
            </a>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-neutral-900 text-3xl font-normal tracking-tight">
            {isSolution ? (project.solutionTitle ?? project.name) : project.problemTitle}
          </h3>

          <p className="text-neutral-600 text-base leading-relaxed">
            {isSolution ? project.solution : project.problem}
          </p>

          {isSolution && (
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-neutral-100 border border-neutral-200/80 px-2.5 py-1 rounded-md text-neutral-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const STEP_DURATION_MS = 6000;

function ProjectCarousel({ projects, labels }: ProjectCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'problem' | 'solution'>('problem');
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [transitionCount, setTransitionCount] = useState(0);
  const [exiting, setExiting] = useState<ExitingState | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [progressKey, setProgressKey] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);

  // Refs so the rAF autoplay loop always sees the latest state without restarting mid-frame
  const currentIndexRef = useRef(currentIndex);
  const activeTabRef = useRef(activeTab);
  const isPausedRef = useRef(isPaused);
  const isInViewRef = useRef(isInView);
  const projectsLenRef = useRef(projects.length);

  currentIndexRef.current = currentIndex;
  activeTabRef.current = activeTab;
  isPausedRef.current = isPaused;
  isInViewRef.current = isInView;
  projectsLenRef.current = projects.length;

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    };
  }, []);

  // Only tick autoplay when the carousel is visible in the viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const resetProgress = () => {
    elapsedRef.current = 0;
    setProgressKey((k) => k + 1);
  };

  const goToProject = (nextIndex: number, dir: 'next' | 'prev') => {
    if (nextIndex === currentIndexRef.current) return;
    if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);

    const id = Date.now();
    setExiting({
      index: currentIndexRef.current,
      tab: activeTabRef.current,
      direction: dir,
      id,
    });
    setDirection(dir);
    setCurrentIndex(nextIndex);
    setActiveTab('problem');
    setTransitionCount((c) => c + 1);
    resetProgress();

    exitTimerRef.current = window.setTimeout(() => {
      setExiting((prev) => (prev?.id === id ? null : prev));
    }, 380);
  };

  const handleSelectTab = (tab: 'problem' | 'solution') => {
    setActiveTab(tab);
    resetProgress();
  };

  const handlePrev = () => {
    const nextIdx = currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToProject(nextIdx, 'prev');
  };

  const handleNext = () => {
    const nextIdx = currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToProject(nextIdx, 'next');
  };

  // Autoplay loop: Problem -> Solution -> Next Project (Problem), synced with progress underline
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const delta = now - lastTime;
      lastTime = now;

      if (isInViewRef.current && !isPausedRef.current) {
        elapsedRef.current += delta;

        if (elapsedRef.current >= STEP_DURATION_MS) {
          elapsedRef.current = 0;
          setProgressKey((k) => k + 1);

          if (activeTabRef.current === 'problem') {
            setActiveTab('solution');
          } else {
            const nextIdx = (currentIndexRef.current + 1) % projectsLenRef.current;
            goToProject(nextIdx, 'next');
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const isSolution = activeTab === 'solution';
  const enterAnim =
    transitionCount === 0
      ? ''
      : direction === 'next'
        ? 'animate-carousel-in-right'
        : 'animate-carousel-in-left';

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full"
    >
      {/* Top Bar: Centered Sliding Pill (Problem / Solution) + Right Carousel Arrows */}
      <div className="flex flex-wrap items-center justify-center md:justify-between gap-3 md:gap-4 mb-10 md:mb-14">
        <div className="hidden md:block w-[92px]" aria-hidden="true" />

        {/* Soft Gray Sliding Pill Toggle + Progress Bar under active label */}
        <div
          role="tablist"
          aria-label="Project perspective"
          className="relative inline-grid grid-cols-2 items-center p-1"
        >
          <span
            aria-hidden="true"
            className={`absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-neutral-200/85 transition-transform duration-500 ease-[cubic-bezier(0.22,1.08,0.36,1)] ${
              isSolution ? 'translate-x-full' : 'translate-x-0'
            }`}
          >
            {/* Smooth GPU compositor progress bar in teal-600 — fades out cleanly when paused on hover */}
            <span
              className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 w-12 md:w-14 h-[2.5px] rounded-full bg-neutral-300/85 overflow-hidden transition-all duration-300 ease-out ${
                isPaused ? 'opacity-0 scale-x-75' : 'opacity-100 scale-x-100'
              }`}
            >
              <span
                key={`prog-${progressKey}`}
                className="block w-full h-full bg-teal-600 rounded-full will-change-transform"
                style={{
                  animation: `carousel-progress ${STEP_DURATION_MS}ms linear forwards`,
                  animationPlayState: isInView && !isPaused ? 'running' : 'paused',
                }}
              />
            </span>
          </span>

          <button
            type="button"
            role="tab"
            aria-selected={!isSolution}
            onClick={() => handleSelectTab('problem')}
            className={`relative z-10 px-5 md:px-7 pt-2 pb-3 rounded-full text-sm md:text-base transition-colors duration-300 cursor-pointer ${
              !isSolution
                ? 'text-neutral-900 font-medium'
                : 'text-neutral-400 font-normal hover:text-neutral-700'
            }`}
          >
            {labels.problemTab}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={isSolution}
            onClick={() => handleSelectTab('solution')}
            className={`relative z-10 px-5 md:px-7 pt-2 pb-3 rounded-full text-sm md:text-base transition-colors duration-300 cursor-pointer ${
              isSolution
                ? 'text-neutral-900 font-medium'
                : 'text-neutral-400 font-normal hover:text-neutral-700'
            }`}
          >
            {labels.solutionTab}
          </button>
        </div>

        {/* Carousel Prev / Next Pill */}
        <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-neutral-200/75 border border-neutral-200 shadow-sm">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={labels.prevAria}
            className="p-2 rounded-full text-neutral-700 hover:bg-white hover:text-neutral-900 active:scale-90 transition duration-200 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={labels.nextAria}
            className="p-2 rounded-full text-neutral-700 hover:bg-white hover:text-neutral-900 active:scale-90 transition duration-200 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Animated Carousel Viewport */}
      <div className="relative overflow-hidden">
        {/* Outgoing Slide */}
        {exiting && (
          <div
            key={`exit-${exiting.id}`}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-0 will-change-transform ${
              exiting.direction === 'next'
                ? 'animate-carousel-out-left'
                : 'animate-carousel-out-right'
            }`}
          >
            <ProjectSlide
              project={projects[exiting.index]}
              isSolution={exiting.tab === 'solution'}
              labels={labels}
            />
          </div>
        )}

        {/* Active Incoming Slide */}
        <div
          key={`slide-${currentIndex}-${transitionCount}`}
          className={`relative z-10 will-change-transform ${enterAnim}`}
        >
          <ProjectSlide
            project={projects[currentIndex]}
            isSolution={isSolution}
            labels={labels}
            animateImagePop={transitionCount > 0}
          />
        </div>
      </div>

      {/* Project Thumbnails Selector (dimmed when inactive, full brightness when active) */}
      <div className="flex items-center justify-center gap-3 md:gap-3.5 mt-10 md:mt-14">
        {projects.map((item, idx) => {
          const isCurrent = idx === currentIndex;
          const thumbSrc = item.image ?? item.problemImage ?? item.solutionImage;
          return (
            <button
              key={item.name}
              type="button"
              aria-label={`View ${item.name}`}
              aria-current={isCurrent ? 'true' : undefined}
              onClick={() => goToProject(idx, idx > currentIndex ? 'next' : 'prev')}
              className={`relative w-16 h-11 sm:w-[72px] sm:h-12 md:w-20 md:h-14 rounded-lg overflow-hidden bg-neutral-200 transition-all duration-400 ease-out cursor-pointer ${
                isCurrent
                  ? 'scale-105 opacity-100 ring-2 ring-teal-600 ring-offset-2 ring-offset-neutral-50 shadow-md'
                  : 'scale-95 opacity-70 hover:opacity-95 hover:scale-100 border border-neutral-200'
              }`}
            >
              {thumbSrc ? (
                <img
                  src={thumbSrc}
                  alt={item.name}
                  className={`w-full h-full object-cover transition-all duration-400 ${
                    isCurrent
                      ? 'brightness-100 saturate-100'
                      : 'brightness-45 saturate-50 hover:brightness-75'
                  }`}
                />
              ) : (
                <span className="text-[10px] text-neutral-500">{item.name}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center justify-center gap-2.5 mt-6">
        {projects.map((item, idx) => (
          <button
            key={item.name}
            type="button"
            aria-label={`View ${item.name}`}
            onClick={() => goToProject(idx, idx > currentIndex ? 'next' : 'prev')}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentIndex
                ? 'w-6 bg-neutral-900'
                : 'w-2 bg-neutral-300 hover:bg-neutral-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default ProjectCarousel;
