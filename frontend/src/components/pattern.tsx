import type { ReactNode } from 'react';
import pattern1 from '../assets/img/pattern1.svg';
import pattern2 from '../assets/img/pattern2.svg';

interface PatternProps {
  children: ReactNode;
}

export default function Pattern({ children }: PatternProps) {
  return (
    <div className="relative h-full overflow-hidden">
      {/* Pattern kiri (repeat manual) */}
      <div data-aos="fade-right" className="absolute left-0 top-0 h-full overflow-hidden flex flex-col gap-[600px] sm:gap-[284px] z-0">
        {Array.from({ length: 5 }).map((_, idx) => (
          <img
            key={`left-${idx}`}
            src={pattern1}
            alt="Pattern Left"
            className="w-[300px] xl:w-[613.805px] 2xl:h-[1245.492px] lg:w-[450px] sm:w-[350px]"
          />
        ))}
      </div>

      {/* Pattern kanan (repeat manual) */}
      <div data-aos="fade-left" className="absolute right-0 h-full overflow-hidden flex flex-col top-[600px] gap-[600px] sm:top-0 sm:gap-[284px] z-0">
        {Array.from({ length: 5 }).map((_, idx) => (
          <img
            key={`right-${idx}`}
            src={pattern2}
            alt="Pattern Right"
            className="w-[300px] xl:w-[613.805px] 2xl:h-[1245.492px] lg:w-[450px] sm:w-[350px]"
          />
        ))}
      </div>

      {/* Konten utama */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
}
