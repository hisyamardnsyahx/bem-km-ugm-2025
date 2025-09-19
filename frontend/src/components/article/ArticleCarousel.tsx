import { useState, useEffect } from 'react';
import type { Article } from '../../types/Article';
import { Link } from 'react-router-dom';

interface ArticleCarouselProps {
  articles: Article[];
}

const ArticleCarousel: React.FC<ArticleCarouselProps> = ({ articles }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const maxSlides = Math.min(5, articles.length);

  const nextSlide = () => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) => 
      prevIndex === articles.length - 1 ? 0 : prevIndex + 1
    );
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? articles.length - 1 : prevIndex - 1
    );
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  };

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentIndex) return;
    
    setIsTransitioning(true);
    setCurrentIndex(index);
    
    setTimeout(() => {
      setIsTransitioning(false);
    }, 500);
  };

  // Auto slide effect
  useEffect(() => {
    const interval = setInterval(() => {
      if (articles.length > 1) {
        nextSlide();
      }

    }, 5000);
    return () => clearInterval(interval);
  }, [isTransitioning]);

  if (!articles.length) return null;

  const currentArticle = articles[currentIndex];

  return (
    <div data-aos="fade-up" data-aos-delay="1200" className="w-full relative overflow-hidden mb-8">
      {/* Background dengan gradient overlay */}
      <div className="group-39763 relative w-full h-[400px] sm:h-[500px] lg:h-[600px] rounded-[15px] sm:rounded-[25px] overflow-hidden">
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${isTransitioning ? 'opacity-80' : 'opacity-100'}`}
          style={{ backgroundImage: `url(${currentArticle.imageUrl})` }}
        />
        <div 
          className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1B1B1B]" 
        />
      </div>

      {/* Content container */}
      <div className={`absolute inset-0 flex flex-col justify-end p-4 sm:p-6 lg:p-[32px_42px_40px] transition-all duration-500 ${isTransitioning ? 'opacity-80 transform scale-[0.98]' : 'opacity-100 transform scale-100'}`}>
        {/* Navigation buttons */}
        <div className="flex justify-between items-center w-full mb-8 sm:mb-16 lg:mb-24">
          <button 
            onClick={prevSlide}
            disabled={isTransitioning}
            className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 flex items-center justify-center rounded-full transition-all duration-300 ${
              currentIndex === 0 || isTransitioning
                ? 'bg-[#AAAAAA]/50 cursor-not-allowed' 
                : 'bg-[#121212]/80 hover:bg-[#121212] cursor-pointer'
            }`}
          >
            <svg width="8" height="16" viewBox="0 0 10 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-[10px] sm:h-[20px]">
              <path 
                d="M9 1L1 10L9 19" 
                stroke={currentIndex === 0 ? "#202020" : "#EAEAEA"} 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="sm:strokeWidth-4"
              />
            </svg>
          </button>
          <button 
            onClick={nextSlide}
            disabled={isTransitioning}
            className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 flex items-center justify-center rounded-full bg-[#121212]/80 hover:bg-[#121212] transition-all duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-70"
          >
            <svg width="8" height="16" viewBox="0 0 10 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-[10px] sm:h-[20px]">
              <path 
                d="M1 1L9 10L1 19" 
                stroke="#EAEAEA" 
                strokeWidth="3" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="sm:strokeWidth-4"
              />
            </svg>
          </button>
        </div>

        {/* Article content */}
        <div className="flex flex-col items-center w-full">
          <div className="w-full mb-4 sm:mb-6 lg:mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-[56px] text-[#EAEAEA] font-cromlin-bold leading-tight mb-4 sm:mb-6 lg:mb-0">
              {currentArticle.title}
            </h1>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-4 sm:mt-6 lg:mt-8 gap-4 sm:gap-0">
              <div className="flex items-center">
                <div className="bg-[#B75E39] text-white px-2 py-1 sm:px-3 sm:py-2 rounded-[10px] sm:rounded-[15px]">
                  <span className="font-poppins font-medium text-sm sm:text-base">{currentArticle.department}</span>
                </div>
                <div className="w-[2px] h-6 sm:h-8 bg-[#EAEAEA] mx-3 sm:mx-4"></div>
                <div className="font-poppins font-medium text-base sm:text-lg text-[#CACACA]">
                  {currentArticle.date}
                </div>
              </div>
              
              <Link to={`/article/${currentArticle.id}`} className="flex items-center gap-1.5 hover:gap-3 transition-all duration-300 group self-start sm:self-auto">
                <span className="font-poppins font-medium text-base sm:text-lg text-[#EAEAEA] group-hover:underline">Baca Selengkapnya</span>
                <div className="w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <svg width="12" height="12" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="sm:w-[15px] sm:h-[15px]">
                    <path d="M8 0L15 7.05078L8 14.1016" stroke="#EAEAEA" strokeWidth="1.4" />
                    <path d="M0 7.05078H15" stroke="#EAEAEA" strokeWidth="1.4" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>

          {/* Dots navigation */}
          <div className="flex gap-3 sm:gap-4 md:hidden">
            {Array.from({ length: maxSlides }).map((_, index) => (
              <button
                key={index}
                disabled={isTransitioning}
                onClick={() => goToSlide(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === index ? 'bg-gold-1 w-6' : 'bg-gray-500'
                } ${isTransitioning ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCarousel; 