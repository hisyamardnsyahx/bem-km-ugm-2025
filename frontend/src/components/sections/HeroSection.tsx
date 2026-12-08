import React from 'react';

interface HeroSectionProps {
  title: string;
  description: string;
  center?: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({ title, description, center = false }) => {
  return (
    <div className="flex flex-col gap-5 text-center sm:text-left mb-16">
      <h1 data-aos="fade-up" data-aos-delay="500" className={`text-5xl text-center font-extrabold font-cromlin-bold text-gold-1 sm:text-5xl sm:tracking-tight lg:text-7xl ${center ? 'sm:text-center' : 'sm:text-left'}`}>
        {title}
      </h1>
      <p data-aos="fade-up" data-aos-delay="1000" data-aos-offset="20" className={`mt-2 text-sm text-center font-semibold font-poppins text-white-1 sm:text-lg ${center ? 'sm:text-center' : 'sm:text-left'}`}>
        {description}
      </p>
    </div>
  );
};

export default HeroSection; 