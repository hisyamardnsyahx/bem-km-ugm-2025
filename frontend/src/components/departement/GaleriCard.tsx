import React from 'react';
import type { Article } from '../../types/Article';
import articlePlaceholder from '../../assets/img/article-placeholder.jpg';

interface GaleriCardProps {
  article: Article;
}

const GaleriCard: React.FC<GaleriCardProps> = ({ article }) => {
  const imageUrl = article.imageUrl || articlePlaceholder;

  return (
      <div 
        className={"relative overflow-hidden rounded-[25px] shadow-lg h-[408px]"}
      >
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center" 
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      </div>
  );
};

export default GaleriCard;
