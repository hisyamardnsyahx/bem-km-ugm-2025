import { useState, useEffect } from 'react';
import MainLayout from '../components/layouts/MainLayout';
import type { Article } from '../types/Article';
import type { DocumentationPost } from '../types/dto/DocumentationPost';
import { useApi } from '../api/useApi';
import { mapDocumentationPostToArticle } from '../utils/mappers';
import HeroSection from '../components/sections/HeroSection';
import DepartmentFilter from '../components/filters/DepartmentFilter';
import SearchBar from '../components/filters/SearchBar';
import ArticleGrid from '../components/article/ArticleGrid';
import ShowMoreButton from '../components/article/ShowMoreButton';
import EmptyState from '../components/common/EmptyState';
import ErrorPage from '../components/common/ErrorPage';
import BounceClickWrapper from '../components/common/BounceClickWrapper';
import LoadingAnimation from '../components/common/LoadingAnimation';

const JejakAksiPage = () => {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('Semua Departemen');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showMore, setShowMore] = useState<boolean>(false);
  const [isSearchVisible, setIsSearchVisible] = useState<boolean>(false);
  
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [departments, setDepartments] = useState<string[]>(['Semua Departemen']);

  const api = useApi();

  useEffect(() => {
    const fetchJejakAksi = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.getJejakAksiPosts();
        let fetchedPosts: DocumentationPost[] = [];

        if (Array.isArray(response.data)) {
          fetchedPosts = response.data as DocumentationPost[];
        } else if (response.data && Array.isArray((response.data as any).data)) {
          fetchedPosts = (response.data as any).data as DocumentationPost[];
        } else {
          console.warn('Unexpected API response structure for getJejakAksiPosts:', response.data);
        }

        const mappedArticles = fetchedPosts.map(mapDocumentationPostToArticle);
        setArticles(mappedArticles);

        const uniqueDepartments = [
          'Semua Departemen', 
          ...new Set(mappedArticles.map(article => article.department).filter(dept => dept))
        ] as string[];
        setDepartments(uniqueDepartments);

      } catch (err) {
        setError('Gagal memuat data Jejak Aksi. Silakan coba lagi nanti.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchJejakAksi();
  }, []);

  // Filter artikel berdasarkan departemen dan pencarian
  const filteredArticles = articles.filter(article => {
    const matchDepartment = selectedDepartment === 'Semua Departemen' || article.department === selectedDepartment;
    const matchSearch = searchTerm === '' || // Show all if search term is empty
                        article.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                       (article.department && article.department.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchDepartment && matchSearch;
  });

  // Tampilkan artikel terbatas jika "show more" tidak diaktifkan
  const articlesPerPage = 11; 
  const displayedArticles = showMore ? filteredArticles : filteredArticles.slice(0, articlesPerPage);

  const toggleShowMore = () => {
    setShowMore(!showMore);
  };

  const toggleSearchVisibility = () => {
    setIsSearchVisible(!isSearchVisible);
  };

  if (error) {
    return <ErrorPage code={500} message={error} />;
  }

  return (
    <MainLayout>
      {/* Hero Section */}
      <div className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <HeroSection 
            title="Jejak Aksi"
            description="Merangkum langkah dan karya BEM UGM dalam laporan nyata sebagai wujud akuntabilitas gerakan."
          />
          
          {/* Filter Section */}
          <div className="flex items-center justify-between mb-10">
            <DepartmentFilter
              departments={departments}
              selectedDepartment={selectedDepartment}
              onDepartmentChange={setSelectedDepartment}
            />
            <div data-aos="fade-left" data-aos-delay="1200">
              <BounceClickWrapper
                onClick={toggleSearchVisibility}
                className="bg-[#D3B06D] hover:bg-[#c8a05a] text-black rounded-[25px] p-3 shadow-md cursor-pointer"
                aria-label="Buka pencarian"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth={2}
                  stroke="currentColor" 
                  className="w-6 h-6"
                  >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" 
                    />
                </svg>
              </BounceClickWrapper>
            </div>
          </div>

          {loading ? (
            <LoadingAnimation className='h-[60vh]' />
            ) : articles.length === 0 ? (
            <EmptyState name='Jejak Aksi' type='no-data' />
            ) : displayedArticles.length === 0 && searchTerm !== '' ? (
            <EmptyState name='Jejak Aksi' type='no-results' searchTerm={searchTerm} />
          ) : null}

          {displayedArticles.length > 0 && <ArticleGrid articles={displayedArticles} />}
          
          {filteredArticles.length > articlesPerPage && (
            <ShowMoreButton
              showMore={showMore}
              onClick={toggleShowMore}
              totalCount={filteredArticles.length}
            />
          )}
        </div>
      </div>

      {isSearchVisible && (
        <div 
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={toggleSearchVisibility}
        >
          <div 
            className="w-full max-w-md bg-transparent"
            onClick={(e) => e.stopPropagation()}
          >
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              variant="floating"
              setSearchVisible={setIsSearchVisible}
            />
          </div>
        </div>
      )}
    </MainLayout>
  );
};

export default JejakAksiPage; 