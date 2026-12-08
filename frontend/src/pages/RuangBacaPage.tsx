import { useState, useEffect } from 'react';
import MainLayout from '../components/layouts/MainLayout';
import type { Article } from '../types/Article';
import type { StudyPost } from '../types/dto/StudyPost';
import ArticleCard from '../components/article/ArticleCard';
import ArticleCarousel from '../components/article/ArticleCarousel';
import { useApi } from '../api/useApi';
import { mapStudyPostToArticle } from '../utils/mappers';
import HeroSection from '../components/sections/HeroSection';
import EmptyState from '../components/common/EmptyState';
import ErrorPage from '../components/common/ErrorPage';
import LoadingAnimation from '../components/common/LoadingAnimation';

interface ApiUnitResponse {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  posts: StudyPost[];
}

interface UnitWithArticles {
  id: string;
  name: string;
  posts: Article[];
}

const RuangBacaPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [units, setUnits] = useState<UnitWithArticles[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [categoryShowMore, setCategoryShowMore] = useState<Record<string, boolean>>({});

  const api = useApi();

  useEffect(() => {
    const fetchUnits = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.getKajianPosts();
        
        if (Array.isArray(response.data)) {
          const apiUnits = response.data as ApiUnitResponse[];
          const unitsWithArticles = apiUnits.map(unit => ({
            ...unit,
            posts: unit.posts?.length > 0 ? unit.posts.map(mapStudyPostToArticle) : []
          }));
          setUnits(unitsWithArticles);

          const initialShowMore: Record<string, boolean> = {};
          unitsWithArticles.forEach(unit => {
            initialShowMore[unit.id] = false;
          });
          setCategoryShowMore(initialShowMore);

        } else {
          console.warn('Unexpected API response structure for getKajianPosts:', response.data);
          setUnits([]);
        }
      } catch (err) {
        setError('Gagal memuat artikel. Silakan coba lagi nanti.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUnits();
  }, []);
  
  const hasAnyArticles = units.some(unit => unit.posts.length > 0);
  const featuredArticles = units.flatMap(unit => unit.posts).slice(0, 5);

  const handleToggleShowMore = (unitId: string) => {
    setCategoryShowMore(prev => ({
      ...prev,
      [unitId]: !prev[unitId],
    }));
  };

  if (error) {
    return <ErrorPage code={500} message={error} />
  }
  
  const allFilteredArticles = units.flatMap(unit => 
    unit.posts.filter(article => 
      searchTerm === '' || 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (article.description && article.description.toLowerCase().includes(searchTerm.toLowerCase()))
    )
  );

  return (
    <MainLayout>
      {/* Header section dengan carousel */}
      <div className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <HeroSection 
            title="Ruang Baca"
            description="Menyajikan informasi dan kajian lintas bidang sebagai ruang tumbuh, berpikir, dan bergerak bersama mahasiswa dan masyarakat."
          />
          
        {loading && <LoadingAnimation className='h-[60vh]' />}

        {/* Carousel Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-4 relative z-10">
          <ArticleCarousel articles={featuredArticles} />
        </div>
        {/* Search bar */}
        {!loading &&
          <div className="max-w-7xl mx-auto pb-4 sm:pb-8 relative z-10">
            <div className="flex justify-center sm:justify-start">
              <div data-aos="fade-up" className="bg-gold-1 rounded-[25px] p-2 flex items-center w-auto max-w-sm">
                <input
                  type="text"
                  placeholder="Cari Bacaan"
                  className="bg-transparent text-[#624816] font-poppins focus:outline-none w-full ml-3 text-sm placeholder:text-black"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="p-1 ml-2 mr-1">
                  <svg className="h-5 w-5 text-black-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        }
        </div>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">

          {!loading && !hasAnyArticles && (
            <EmptyState name='Ruang Baca' type='no-data' />
          )}
          
          {hasAnyArticles && allFilteredArticles.length === 0 && searchTerm !== '' && (
            <EmptyState name='Ruang Baca' type='no-results' searchTerm={searchTerm} />
          )}

          {units.map((unit) => {
            const articlesInUnit = unit.posts.filter(article => 
              searchTerm === '' || 
              article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
              (article.description && article.description.toLowerCase().includes(searchTerm.toLowerCase()))
            );

            if (articlesInUnit.length === 0) return null;

            const showMore = categoryShowMore[unit.id] || false;
            const displayedArticles = showMore ? articlesInUnit : articlesInUnit.slice(0, 4);
            
            return (
              <div key={unit.id} className="mb-16">
                <h2 data-aos="fade-up" data-aos-delay="400" className="text-3xl text-[#E6CCAF] font-poppins font-bold text-left mb-8">{unit.name}</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                  {displayedArticles.map((article, index) => {
                      const getWaveDelay = (index: number) => {
                        const isMobile = window.innerWidth < 768;
                        const isTablet = window.innerWidth < 1024;
                       
                        let columns = 4;
                        if (isMobile) columns = 1;
                        else if (isTablet) columns = 2;
                        
                        const row = Math.floor(index / columns);
                        const col = index % columns;
                       
                        return (row * 200) + (col * 200);
                      };
                    return (
                      <div key={article.id}>
                        <ArticleCard article={article} dataAos="fade-up" dataAosDelay={getWaveDelay(index).toString()} />
                      </div>
                    );
                  })}
                </div>
                
                {articlesInUnit.length > 4 && (
                  <div className="flex justify-start sm:justify-center">
                    <button
                      className="bg-[#BC9A56] hover:bg-[#A88746] text-black-1 cursor-pointer font-poppins font-medium px-6 py-2 rounded-[17px] transition duration-300 text-sm flex items-center gap-2"
                      onClick={() => handleToggleShowMore(unit.id)}
                    >
                      {showMore ? <>
                        Tampilkan Lebih Sedikit
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform rotate-180">
                          <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </> : <>
                        Tampilkan Lebih Banyak
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </>}
                    </button>
                  </div>
                )}
              </div>
            );
          })}

        </div>
      </div>
    </MainLayout>
  );
};

export default RuangBacaPage;