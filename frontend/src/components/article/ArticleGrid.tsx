import React from 'react';
import type { Article } from '../../types/Article';
import ArticleCard from './ArticleCard';

interface ArticleGridProps {
  articles: Article[];
}

const ArticleGrid: React.FC<ArticleGridProps> = ({ articles }) => {
  const getWaveDelay = (index: number) => {
    index = index + 1;
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth < 1024;
   
    let columns = 3;
    if (isMobile) columns = 1;
    else if (isTablet) columns = 2;
    
    const row = Math.floor(index / columns);
    const col = index % columns;
   
    return (row * 200) + (col * 200);
  };

  return (
    <div data-aos="fade-up" data-aos-delay="1200" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
      {articles.map((article, index) => (
        <ArticleCard 
          dataAos="fade-up"
          dataAosDelay={getWaveDelay(index).toString()}
          key={article.id} 
          article={article} 
          isLarge={index === 0}
        />
      ))}
    </div>
  );
};

export default ArticleGrid; 