import { useEffect, useState } from 'react';

function BirdSvg({
  wingColor,
  backWingColor,
  isFlying,
  peckClass,
  flip = false,
}: {
  wingColor: string;
  backWingColor: string;
  isFlying: boolean;
  peckClass: string;
  flip?: boolean;
}) {
  return (
    <svg
      width="56"
      height="48"
      viewBox="0 0 56 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`overflow-visible ${flip ? '-scale-x-100' : ''}`}
    >
      {/* Legs planted on top edge of the photo (tuck away on takeoff) */}
      <g
        className={`transition-opacity duration-150 ${
          isFlying ? 'opacity-0' : 'opacity-100'
        }`}
        stroke="#262626"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d="M25 36L24 45M22 45H26" />
        <path d="M30 36L30.5 45M28.5 45H32.5" />
      </g>

      {/* Bird body group (pecks when perched; pitches sleekly into flight when flying) */}
      <g
        className={!isFlying ? peckClass : 'animate-bird-flight-bob'}
        style={{ transformOrigin: '27px 34px' }}
      >
        {/* BACK SPREAD WING (behind body, visible during flight for depth) */}
        <g
          className={`transition-opacity duration-150 ${
            isFlying ? 'opacity-100 animate-wing-back' : 'opacity-0'
          }`}
          style={{ transformOrigin: '27px 27px' }}
        >
          <path
            d="M27 27C23 19 16 10 9 7C12 13 13 18 10 21C14 21 17 22 15 25C19 25 23 26.5 27 27Z"
            fill={backWingColor}
          />
        </g>

        {/* Tail feathers (spread slightly wider in flight) */}
        <path
          d={
            isFlying
              ? 'M18 30L6 24L8.5 31L6 34L19 33.5Z'
              : 'M18 30L10 25L12.5 32.5L19 33.5Z'
          }
          fill="#262626"
        />

        {/* Rounded body silhouette */}
        <path
          d="M17 31C17 24.5 22.5 20.5 29.5 20.5C35 20.5 39 24 39 28.5C39 33.5 34.5 37 27.5 37C21.5 37 17 34.5 17 31Z"
          fill="#262626"
        />

        {/* Head */}
        <circle cx="35" cy="24.5" r="5.5" fill="#262626" />

        {/* Beak */}
        <path d="M40 23.2L46.5 25.2L40 26.8Z" fill="#F2994A" />

        {/* Eye */}
        <circle cx="36.8" cy="23.6" r="1.15" fill="#FAFAFA" />

        {/* FOLDED WING (shown neatly at rest while pecking) */}
        <path
          d="M21 28.5C23.5 24.5 29 24.2 32.5 27.5C30 30.8 24.5 31.5 21 28.5Z"
          fill={wingColor}
          className={`transition-opacity duration-150 ${
            isFlying ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* FRONT SPREAD WING (large expressive feathered wing flapping during flight) */}
        <g
          className={`transition-opacity duration-150 ${
            isFlying ? 'opacity-100 animate-wing-front' : 'opacity-0'
          }`}
          style={{ transformOrigin: '28px 28px' }}
        >
          <path
            d="M28 28C24 18 17 7 7 3C11 11 11.5 17 7.5 20.5C12.5 20.5 15.5 22.5 13 26C18.5 26 23.5 27.5 28 28Z"
            fill={wingColor}
          />
        </g>
      </g>
    </svg>
  );
}

function PeckingBirds() {
  const [isFlying, setIsFlying] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsFlying(window.scrollY > 36);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-[44px] left-4 sm:left-7 z-20 flex items-end gap-0"
    >
      {/* Bird 1 (facing right) — takes off beak-first in a rising curve up-and-right */}
      <div
        className={`will-change-transform ${
          isFlying
            ? 'animate-bird-takeoff-right'
            : 'transition-all duration-700 ease-out translate-x-0 translate-y-0 opacity-100'
        }`}
      >
        <BirdSvg
          wingColor="#35649E"
          backWingColor="#234672"
          isFlying={isFlying}
          peckClass="animate-bird-peck-a"
        />
      </div>

      {/* Bird 2 (facing left) — startled slightly after, takes off beak-first up-and-left */}
      <div
        className={`-ml-2 will-change-transform ${
          isFlying
            ? 'animate-bird-takeoff-left'
            : 'transition-all duration-700 ease-out translate-x-0 translate-y-0 opacity-100 scale-[0.92]'
        }`}
      >
        <BirdSvg
          wingColor="#0D9488"
          backWingColor="#08665E"
          isFlying={isFlying}
          peckClass="animate-bird-peck-b"
          flip
        />
      </div>
    </div>
  );
}

export default PeckingBirds;
