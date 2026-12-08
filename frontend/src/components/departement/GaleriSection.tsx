import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { Article } from '../../types/Article';
import { useModal } from '../../contexts/GaleriModelContext';
import GaleriCard from './GaleriCard';
import chevronLeftActive from '../../assets/svgs/chevron-left active.svg';
import chevronLeftInactive from '../../assets/svgs/chevron-left inactive.svg';
import chevronRightActive from '../../assets/svgs/chevron-right active.svg';
import chevronRightInactive from '../../assets/svgs/chevron-right inactive.svg';
import BounceClickWrapper from '../common/BounceClickWrapper';

interface GallerySectionProps {
  articles: Article[];
}

const GallerySection: React.FC<GallerySectionProps> = ({ articles }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  
  const { openModal } = useModal();

  const updateArrowState = useCallback(() => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 1);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1);
    }
  }, []);

  const handleScroll = useCallback(() => {
    if (scrollRef.current) {
      const { scrollLeft, children } = scrollRef.current;
      if (children.length > 0) {
        const cardWidth = children[0].clientWidth;
        const gap = 16; // space-x-4 -> 1rem -> 16px
        const newIndex = Math.round(scrollLeft / (cardWidth + gap));
        setActiveIndex(newIndex);
      }
    }
    updateArrowState();
  }, [updateArrowState]);

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (scrollElement) {
      const timer = setTimeout(() => updateArrowState(), 100);
      scrollElement.addEventListener('scroll', handleScroll);
      window.addEventListener('resize', updateArrowState);

      return () => {
        clearTimeout(timer);
        scrollElement.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', updateArrowState);
      };
    }
  }, [handleScroll, updateArrowState]);

  const scrollToCard = (index: number) => {
    if (scrollRef.current) {
      const { children } = scrollRef.current;
      if (children.length > index) {
        const cardWidth = children[index].clientWidth;
        const gap = 16; // space-x-4
        scrollRef.current.scrollTo({
          left: index * (cardWidth + gap),
          behavior: 'smooth'
        });
      }
    }
  };

  const scrollHorizontally = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
      setTimeout(updateArrowState, 400);
    }
  };

  return (
    <div className="bg-[#1E1E1E] py-16 px-4 sm:px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold text-[#E6CCAF]">
            Galeri
          </h2>
          {articles.length > 2 && (
            <div className="hidden md:flex items-center space-x-4">
              <button onClick={() => scrollHorizontally('left')} disabled={!canScrollLeft} className="transition-all duration-300 disabled:opacity-30 hover:scale-110 active:scale-95" aria-label="Scroll left">
                <img src={canScrollLeft ? chevronLeftActive : chevronLeftInactive} alt="Scroll Left" className="w-8 h-8" />
              </button>
              <button onClick={() => scrollHorizontally('right')} disabled={!canScrollRight} className="transition-all duration-300 disabled:opacity-30 hover:scale-110 active:scale-95" aria-label="Scroll right">
                <img src={canScrollRight ? chevronRightActive : chevronRightInactive} alt="Scroll Right" className="w-8 h-8" />
              </button>
            </div>
          )}
        </div>

        <div className="relative">
          <div ref={scrollRef} className="flex overflow-x-auto space-x-4 no-scrollbar scroll-smooth pb-2">
            {articles.map((article, index) => (
              <BounceClickWrapper 
                key={article.id} 
                onClick={() => openModal(articles, index)} 
                className="cursor-pointer h-full flex-shrink-0 w-full sm:w-[48%] lg:w-[48%] transform transition-all duration-300"
              >
                <GaleriCard article={article} />
              </BounceClickWrapper>
            ))}
          </div>
          <div className="pointer-events-none absolute top-0 left-0 h-full w-8 bg-gradient-to-r from-[#1E1E1E] via-[#1E1E1E]/80 to-transparent" />
          <div className="pointer-events-none absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-[#1E1E1E] via-[#1E1E1E]/80 to-transparent" />
        </div>

        <div className="flex justify-center w-full pt-6 md:hidden">
          <div className="flex space-x-2">
            {articles.map((_, index) => (
              <button key={index} onClick={() => scrollToCard(index)} className={`rounded-full transition-all duration-300 ${activeIndex === index ? 'bg-[#E6CCAF] w-6 h-2.5' : 'bg-gray-500 w-2.5 h-2.5 hover:bg-gray-400'}`} aria-label={`Go to slide ${index + 1}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GallerySection;