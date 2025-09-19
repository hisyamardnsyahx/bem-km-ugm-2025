import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Article } from '../../types/Article';
import articlePlaceholder from '../../assets/img/article-placeholder.jpg';
import BounceClickWrapper from '../common/BounceClickWrapper';
import { stripHtml } from '../../utils/htmlUtils';

interface ArticleCardProps {
  article: Article;
  isLarge?: boolean;
  dataAos?: string;
  dataAosDelay?: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, isLarge = false, dataAos, dataAosDelay }) => {
  const navigate = useNavigate();
  const imageUrl = article.imageUrl || articlePlaceholder;

  const handleNavigate = () => {
    navigate(`/article/${article.id}`);
  };

  return (
    <BounceClickWrapper
      onClick={handleNavigate}
      className={`block group ${isLarge ? 'md:col-span-2' : ''}`}
      dataAos={dataAos}
      dataAosDelay={dataAosDelay}
    >
      <div 
        className={"relative overflow-hidden rounded-[25px] shadow-lg h-[408px]"}
      >
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center" 
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black-1 via-black-1/70 to-transparent opacity-100 transition-opacity duration-300"></div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black-1 via-black-1/80 to-black-1/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-col transition-all duration-300 transform group-hover:opacity-0">
          <h3 className="text-xl sm:text-[26px] font-cromlin-bold text-[#EAEAEA] leading-tight mb-1 line-clamp-2">{article.title}</h3>
          <p className="text-xs sm:text-[13px] text-[#CACACA] mb-3 sm:mb-4">{article.date}</p>
          {article.department && (
            <div className="flex items-center bg-purple-1 self-start rounded-2xl px-3 sm:px-[13px] py-1 sm:py-2">
              <span className="text-xs sm:text-[13px] font-medium text-white">{article.department}</span>
            </div>
          )}
        </div>
        
        <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-300">
          <h3 className="text-xl sm:text-[26px] font-cromlin-bold text-[#EAEAEA] leading-tight mb-1 line-clamp-2">{article.title}</h3>
          <p className="text-xs sm:text-[13px] text-[#CACACA] mb-2">{article.date}</p>
          {article.department && (
             <p className="text-xs sm:text-[13px] font-medium text-purple-300 mb-3">{article.department}</p>
          )}
          <p className="text-[#EAEAEA] font-poppins text-sm sm:text-base leading-relaxed line-clamp-3 sm:line-clamp-4 mb-3 sm:mb-4">
            {stripHtml(article.description)}
          </p>
          <div className="flex items-center text-[#EAEAEA] hover:text-gold-1 cursor-pointer transition-colors duration-300 self-start">
            <span className="font-poppins font-medium text-sm sm:text-lg mr-2">Baca Selengkapnya</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-6 sm:h-6">
              <path d="M5 12H19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </BounceClickWrapper>
  );
};

export default ArticleCard; 