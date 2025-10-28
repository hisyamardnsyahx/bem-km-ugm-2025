import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../components/layouts/MainLayout';
import OrganizationCard from '../../components/profile/OrganizationCard';
import type { OrganizationStructure } from '../../types/Organization';
import BounceClickWrapper from '../../components/common/BounceClickWrapper';
import baganSvgUrl from '../../assets/svgs/bagan.svg';

import chevronLeftActive from '../../assets/svgs/chevron-left active.svg';
import chevronLeftInactive from '../../assets/svgs/chevron-left inactive.svg';
import chevronRightActive from '../../assets/svgs/chevron-right active.svg';
import chevronRightInactive from '../../assets/svgs/chevron-right inactive.svg';

import { useImageLoader } from '../../hooks/useImageLoader';
import LoadingAnimation from '../../components/common/LoadingAnimation';

// Import department images
import psdmImg from '../../assets/img/departemen/psdm/image6.jpg';
import ppmImg from '../../assets/img/departemen/ppm/image1.jpg';
import sekkabImg from '../../assets/img/departemen/sekkab/image20.png';
import anstratImg from '../../assets/img/departemen/anstrat/image8.jpg';
import sosmasImg from '../../assets/img/departemen/sosmas/image5.jpg';
import pmdImg from '../../assets/img/departemen/pmd/image6.jpg';
import hubluImg from '../../assets/img/departemen/hublu/image3.jpg';
import kolabinImg from '../../assets/img/departemen/kolabin/image1.jpg';
import aksproImg from '../../assets/img/departemen/akspro/image3.jpg';
import keuanganImg from '../../assets/img/departemen/keuangan/galeri/IMG_2907.JPG?url';
import medinfoImg from '../../assets/img/departemen/medinfo/galeri/DSC09571.JPG?url';
import litbangImg from '../../assets/img/departemen/litbang/galeri/1000018001.jpg';
import kesmenImg from '../../assets/img/departemen/kesmen/galeri/Kesmen_1.jpg';
import ekrafImg from '../../assets/img/departemen/ekraf/galeri/IMG_2974.JPG?url';
import kreasiImg from '../../assets/img/departemen/psdm/galeri/Action .jpg';
import ajarmasImg from '../../assets/img/departemen/psdm/galeri/Action .jpg';

const organizationData: OrganizationStructure = {
  president: {
    id: 1,
    title: "Ketua BEM"
  },
  sections: [
    {
      id: 1,
      title: "Sekretariat Jendral",
      departments: [
        { id: 3, name: "Biro Sekretaris Kabinet", color: "#9A4581", path: "/departemen/sekkab", imageUrl: sekkabImg },
        { id: 4, name: "Biro Keuangan", color: "#5A8751", path: "/departemen/keuangan", imageUrl: keuanganImg },
        { id: 5, name: "Biro Media dan Informasi", color: "#7A4B9E", path: "/departemen/medinfo", imageUrl: medinfoImg }
      ]
    },
    {
      id: 2,
      title: "Inspektorat Jendral",
      departments: [
        { id: 1, name: "Biro Pengembangan Sumber Daya Manusia", color: "#84ACC8", path: "/departemen/psdm", imageUrl: psdmImg },
        { id: 2, name: "Biro Pengendali dan Penjamin Mutu", color: "#9A4581", path: "/departemen/ppm", imageUrl: ppmImg }
      ]
    },
    {
      id: 3,
      title: "Bidang Analisis",
      departments: [
        { id: 6, name: "Departemen Penelitian dan Pengembangan", color: "#3E0089", path: "/departemen/litbang", imageUrl: litbangImg },
        { id: 7, name: "Departemen Analisis Isu Strategis", color: "#B75E39", path: "/departemen/anstrat", imageUrl: anstratImg }
      ]
    },
    {
      id: 4,
      title: "Bidang Kemasyarakatan",
      departments: [
        { id: 8, name: "Departemen Sosial Masyarakat", color: "#F0C45A", path: "/departemen/sosmas", imageUrl: sosmasImg },
        { id: 9, name: "Departemen Pengembangan Masyarakat Desa", color: "#B75E39", path: "/departemen/pmd", imageUrl: pmdImg }
      ]
    },
    {
      id: 5,
      title: "Bidang Relasi",
      departments: [
        { id: 10, name: "Departemen Hubungan Luar", color: "#75B6A8", path: "/departemen/hublu", imageUrl: hubluImg },
        { id: 11, name: "Departemen Kolaborasi Internal", color: "#3B7E99", path: "/departemen/kolabin", imageUrl: kolabinImg }
      ]
    },
    {
      id: 6,
      title: "Bidang Kemahasiswaan",
      departments: [
        { id: 12, name: "Departemen Advokasi Kesejahteraan Mahasiswa", color: "#E38E93", path: "/departemen/kesma" },
        { id: 13, name: "Departemen Kesehatan Mental", color: "#C9A677", path: "/departemen/kesmen", imageUrl: kesmenImg },
        { id: 14, name: "Departemen Ekonomi Kreatif", color: "#F0593D", path: "/departemen/ekraf", imageUrl: ekrafImg },
        { id: 15, name: "Departemen Pengembangan Karir, Karya, dan Inovasi", color: "#84ACC8", path: "/departemen/kreasi", imageUrl: kreasiImg }
      ]
    },
    {
      id: 7,
      title: "Bidang Pergerakan",
      departments: [
        { id: 16, name: "Departemen Aksi dan Propaganda", color: "#9A4581", path: "/departemen/akspro", imageUrl: aksproImg },
        { id: 17, name: "Departemen Advokasi dan Jejaring Masyarakat", color: "#5A8751", path: "/departemen/ajarmas", imageUrl: ajarmasImg }
      ]
    }
  ]
};

interface OrganizationSectionProps {
  section: {
    id: number;
    title: string;
    departments: Array<{
      id: number;
      name: string;
      color: string;
      path: string;
      imageUrl?: string;
    }>;
  };
}

const OrganizationSection: React.FC<OrganizationSectionProps> = ({ section }) => {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateArrowState = useCallback(() => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 1); // Use a small tolerance
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1); // Use a small tolerance
    }
  }, []);

  const handleScroll = useCallback(() => {
    if (scrollRef.current) {
      const { scrollLeft, children } = scrollRef.current;
      if (children.length > 0) {
        const cardWidth = children[0].clientWidth;
        const gap = 24; // space-x-6 -> 1.5rem -> 24px
        const newIndex = Math.round(scrollLeft / (cardWidth + gap));
        setActiveIndex(newIndex);
      }
    }
    updateArrowState();
  }, [updateArrowState]);

  useEffect(() => {
    const scrollElement = scrollRef.current;
    if (scrollElement) {
      // A small delay to ensure layout is stable before initial check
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
        const gap = 24; // space-x-6
        scrollRef.current.scrollTo({
          left: index * (cardWidth + gap),
          behavior: 'smooth'
        });
      }
    }
  };

  const scrollHorizontally = (direction: 'left' | 'right') => {
    if (scrollRef.current && scrollRef.current.children.length > 0) {
      const card = scrollRef.current.children[0] as HTMLElement;
      const cardWidth = card.offsetWidth;
      const gap = 24; // Corresponds to space-x-6
      const scrollAmount = cardWidth + gap;

      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });

      // The 'scroll' event might not fire immediately after a programmatic scroll,
      // especially with 'smooth' behavior. We'll manually update the arrow states
      // after a short delay to ensure they reflect the new scroll position.
      setTimeout(() => {
        updateArrowState();
      }, 400);
    }
  };

  return (
    <div className="flex flex-col gap-6 items-start my-4">
      <div className="flex justify-between items-center w-full">
        <h2 className="text-2xl lg:text-3xl font-poppins font-medium text-white">
          {section.title}
        </h2>
        {section.departments.length > 2 && (
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => scrollHorizontally('left')}
              disabled={!canScrollLeft}
              className="transition-opacity duration-300 disabled:opacity-50"
              aria-label="Scroll left"
            >
              <img src={canScrollLeft ? chevronLeftActive : chevronLeftInactive} alt="Scroll Left" />
            </button>
            <button
              onClick={() => scrollHorizontally('right')}
              disabled={!canScrollRight}
              className="transition-opacity duration-300 disabled:opacity-50"
              aria-label="Scroll right"
            >
              <img src={canScrollRight ? chevronRightActive : chevronRightInactive} alt="Scroll Right" />
            </button>
          </div>
        )}
      </div>
      <div className="flex flex-col items-center w-full">
        <div ref={scrollRef} className="flex overflow-x-auto space-x-6 w-full pb-4 no-scrollbar scroll-smooth">
          {section.departments.map((department) => (
            <BounceClickWrapper
              key={department.id}
              onClick={() => navigate(department.path)}
              className="flex-shrink-0 w-full md:w-[calc(50%-0.75rem)]"
            >
              <OrganizationCard
                name={department.name}
                color={department.color}
                imageUrl={department.imageUrl}
              />
            </BounceClickWrapper>
          ))}
        </div>
        <div className="flex justify-center w-full md:hidden mb-4">
          <div className="flex space-x-2">
            {section.departments.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeIndex === index ? 'bg-gold-1 w-6' : 'bg-gray-500'
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Struktur = () => {
  const imageUrls = organizationData.sections.flatMap(section =>
    section.departments
      .map(department => department.imageUrl)
      .filter((url): url is string => !!url)
  );

  const { isLoading, progress } = useImageLoader(imageUrls);

  return (
    <MainLayout>
      {isLoading && <LoadingAnimation className="fixed inset-0" progress={progress} />}

      <div style={{ visibility: isLoading ? 'hidden' : 'visible', opacity: isLoading ? 0 : 1, transition: 'opacity 1s ease-in-out' }}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-50 pointer-events-none">
          <div className="w-full h-full bg-repeat"></div>
        </div>

        <div className="relative z-10 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="text-center mb-16">
              <h1 data-aos="fade-up" data-aos-delay="1200" className="text-5xl lg:text-7xl xl:text-8xl font-cromlin-medium-regular text-gold-1 mb-8">
                Struktur Organisasi
              </h1>
            </div>

            {/* Organization Structure */}
            <div className="flex flex-col space-y-16">
              {/* Bagan */}
              <div className="w-full overflow-x-auto scroll-mask no-scrollbar">
                <div className="min-w-[1216px] mx-auto relative">
                  <div className="relative">
                    <img data-aos="zoom-in" data-aos-delay="1200" src={baganSvgUrl} alt="Struktur Organisasi" className="w-full h-auto" />
                  </div>
                </div>
              </div>

              {/* Sections */}
              <div className="mb-12">
                {organizationData.sections.map((section) => (
                  <div data-aos="fade-up" data-aos-delay="1200" key={section.id}>
                    <OrganizationSection section={section} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Struktur;