import { useState, useEffect } from 'react';
import MainLayout from '../components/layouts/MainLayout';
import SearchBar from '../components/filters/SearchBar';
// import useWindowSize from '../hooks/useWindowSize';
import { useApi } from '../api/useApi';
import type { LinkGet } from '../types/dto/Link';
import { IconRenderer } from 'rc-fa-icon-picker';
import LoadingAnimation from '../components/common/LoadingAnimation';
import EmptyState from '../components/common/EmptyState';
import HeroSection from '../components/sections/HeroSection';

const TautanCepatPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  // const { width } = useWindowSize();
  // const isMobile = width < 768;

  const { getLinks } = useApi();
  const [links, setLinks] = useState<LinkGet[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const itemsPerCategory = 3;
  const [expandedCategories, setExpandedCategories] = useState<{ [key: string]: boolean }>({});
  
  useEffect(() => {
    const fetchLinks = async () => {
      setIsLoading(true);
      try {
        const response = await getLinks();
        setLinks(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error('Error fetching links:', error); 
      } finally {
        setIsLoading(false);
      }
    };
    fetchLinks();
  }, []);

  const quickLinks = links.reduce((acc, link) => {
    const linkType = link.LinkType?.name || 'Dokumen Umum';
    if (!acc[linkType]) {
      acc[linkType] = [];
    }
    acc[linkType].push(link);
    return acc;
  }, {} as { [key: string]: LinkGet[] });

  const handleShowMore = (category: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const handleSearchChange = (term: string) => {
    setSearchTerm(term.toLowerCase());
  };

  const filteredLinks = Object.entries(quickLinks).reduce((acc, [category, categoryLinks]) => {
    const filtered = categoryLinks.filter(link => 
      link.title.toLowerCase().includes(searchTerm) ||
      (link.description && link.description.toLowerCase().includes(searchTerm))
    );
    if (filtered.length > 0) {
      acc[category] = filtered;
    }
    return acc;
  }, {} as { [key: string]: LinkGet[] });

 
  return (
    <MainLayout>
      <div className="py-24 sm:py-32 text-white font-cromlin">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HeroSection
            title="Tautan Cepat"
            description="Sajian ringkas yang berpijak pada nilai transparansi, intelektualitas, dan kolaborasi."
            center={true}
          />
          <div className="w-[328px] h-[56px] flex items-center mb-12">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
              placeholder="Cari Tautan Cepat"
            />
          </div>

          <div className="space-y-20">
            {isLoading && (
              <div className="flex justify-center items-center h-[60vh]">
                <LoadingAnimation />
              </div>
            )}

            {!isLoading && (
              Object.entries(filteredLinks).length === 0 ? (
              <EmptyState
                name="Tautan Cepat"
                type={searchTerm ? 'no-results' : 'no-data'}
                {...(searchTerm ? { searchTerm } : {})}
              />
              ) : null
            )}

            {Object.entries(filteredLinks).map(([category, categoryLinks]) => {
              const isExpanded = expandedCategories[category];
              const displayedLinks = isExpanded ? categoryLinks : categoryLinks.slice(0, itemsPerCategory);
              const hasMoreItems = categoryLinks.length > itemsPerCategory;

              return (
                <div key={category} data-aos="fade-up" data-aos-delay="20">
                  <div className="mb-8">
                    <h2 className="text-4xl font-bold font-cromlin-bold text-gold-1">{category}</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {displayedLinks.map((link, index) => (
                      <a
                        data-aos="fade-up"
                        data-aos-delay={(index % 3) * 500}
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block border-2 border-gold-1/50 rounded-3xl p-8 text-center transition-all duration-300 hover:bg-gold-1/10 hover:border-gold-1 h-[290px]"
                        title={link.description}
                      >
                        <div className="absolute inset-0 p-8 flex flex-col items-center justify-center transition-all duration-300 transform group-hover:opacity-0">
                          {link.icon && (
                            <div className="w-[80.841px] h-[81.09px] rounded-full flex items-center justify-center mb-5">
                              <IconRenderer iconName={JSON.parse(link.icon).name} iconType={JSON.parse(link.icon).type} size="4x" color={JSON.parse(link.icon).color} />
                            </div>
                          )}
                          <p className="font-semibold font-cromlin-bold text-gold-1 text-ellipsis break-all leading-tight line-clamp-3" style={{ fontSize: '35.45px' }}>
                            {link.title}
                          </p>
                        </div>

                        <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-300">
                          {link.icon ? (
                            <div className="w-full h-[41.09px] rounded-full flex items-center justify-center mb-2">
                              <IconRenderer iconName={JSON.parse(link.icon).name} iconType={JSON.parse(link.icon).type} size="2x" color={JSON.parse(link.icon).color} />
                            </div>
                          ) : <div className='h-4'></div>}
                          
                          <h3 className="text-xl font-cromlin-bold text-gold-1 leading-tight mb-3 line-clamp-2">
                            {link.title}
                          </h3>
                          {link.description && (
                            <div className="border-y-gold-1 border-t-2 max-h-28 flex-grow min-h-0 overflow-y-auto pr-2 no-scrollbar">
                              <p className="text-white font-poppins py-1 text-sm leading-relaxed text-center">
                                &quot;{link.description}&quot;
                              </p>
                            </div>
                          )}

                          <div className="absolute top-0 right-0 p-4">
                            <div className="flex items-center cursor-pointer self-start rounded-tr-3xl rounded-xl border-2 bg-black-1/50 border-gold-1">
                            <div className="flex items-center text-white hover:text-gold-1 cursor-pointer transition-all p-3 duration-300 self-start hover:-rotate-45">
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                                <path d="M5 12H19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                            </div>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                  
                  {hasMoreItems && (
                    <div data-aos="fade-up" data-aos-delay="300" className="mt-8 flex justify-start">
                      <button
                        onClick={() => handleShowMore(category)}
                        className="bg-gold-1 hover:bg-gold-1/90 text-sm cursor-pointer font-poppins font-medium py-3 px-8 rounded-full transition-all duration-300 flex items-center gap-2"
                        style={{ backgroundColor: '#B5934A', color: '#1E1E1E' }}
                      >
                        {isExpanded ? (
                          <>
                            Tampilkan lebih sedikit
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform rotate-180">
                              <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </>
                        ) : (
                          <>
                            Tampilkan Lebih Banyak
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default TautanCepatPage;