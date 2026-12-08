import { useState, useEffect } from 'react';
import MainLayout from '../components/layouts/MainLayout';
import kabinetImage from '../assets/img/kabinet.png';
import ketuaImage from '../assets/img/ketua.png';
import patternImage from '../assets/img/pattern2.svg';
import type { Article } from '../types/Article';
import type { StudyPost } from '../types/dto/StudyPost';
import type { DocumentationPost } from '../types/dto/DocumentationPost';
import type { LinkGet } from '../types/dto/Link';
import { useApi } from '../api/useApi';
import { mapStudyPostToArticle, mapDocumentationPostToArticle } from '../utils/mappers';
import ArticleCard from '../components/article/ArticleCard';
import { IconRenderer } from 'rc-fa-icon-picker';
import CalendarAgenda from '../components/calendar/CalendarAgenda';
import LoadingAnimation from '../components/common/LoadingAnimation';
import { useImageLoader } from '../hooks/useImageLoader';
import { extractImageUrls } from '../utils/imageConfig';
import { Link } from 'react-router-dom';
import { CalendarProvider } from '../contexts/CalendarContext';
import { CalendarDialogs } from '../components/calendar/EventDialog';

interface ApiUnitResponse {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  posts: StudyPost[];
}

interface JejakAksiApiResponse {
  data: DocumentationPost[];
}

const HomePage = () => {
  const [latestArticles, setLatestArticles] = useState<Article[]>([]);
  const [latestJejakAksi, setLatestJejakAksi] = useState<Article[]>([]);
  const [links, setLinks] = useState<LinkGet[]>([]);
  const [loadingArticles, setLoadingArticles] = useState(true);
  const [loadingJejakAksi, setLoadingJejakAksi] = useState(true);
  const [loadingLinks, setLoadingLinks] = useState(true);
  const api = useApi();

  useEffect(() => {
    const fetchHomepageData = async () => {
      setLoadingArticles(true);
      setLoadingJejakAksi(true);
      setLoadingLinks(true);
      try {
        const [kajianResponse, jejakAksiResponse, linksResponse] = await Promise.all([
          api.getKajianPosts(),
          api.getJejakAksiPosts(),
          api.getLinks(),
        ]);

        if (Array.isArray(kajianResponse.data)) {
          const apiUnits = kajianResponse.data as ApiUnitResponse[];
          const allArticles = apiUnits
            .flatMap((unit) =>
              unit.posts ? unit.posts.map(mapStudyPostToArticle) : []
            )
            .sort(
              (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
            );
          setLatestArticles(allArticles.slice(0, 4));
        }

        let fetchedPosts: DocumentationPost[] = [];
        if (Array.isArray(jejakAksiResponse.data)) {
          fetchedPosts = jejakAksiResponse.data as DocumentationPost[];
        } else if (jejakAksiResponse.data && Array.isArray((jejakAksiResponse.data as JejakAksiApiResponse).data)) {
          fetchedPosts = (jejakAksiResponse.data as JejakAksiApiResponse).data;
        }
        const mappedJejakAksi = fetchedPosts.map(mapDocumentationPostToArticle)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setLatestJejakAksi(mappedJejakAksi.slice(0, 4));

        // Process links data
        if (linksResponse.data && Array.isArray(linksResponse.data)) {
          setLinks(linksResponse.data.slice(0, 3)); // Show first 3 links
        } else {
          setLinks([]); // Fallback to empty array
        }

      } catch (error) {
        console.error('Failed to fetch homepage data', error);
        // Reset to empty arrays on error
        setLatestArticles([]);
        setLatestJejakAksi([]);
        setLinks([]);
      } finally {
        setLoadingArticles(false);
        setLoadingJejakAksi(false);
        setLoadingLinks(false);
      }
    };

    fetchHomepageData();
  }, []);

  const imageUrls = extractImageUrls([
    kabinetImage,
    ketuaImage,
    patternImage,
  ]);

  const { isLoading, progress } = useImageLoader(imageUrls);

  return (
    <MainLayout>
      <CalendarProvider>
        {isLoading && <LoadingAnimation className='fixed inset-0' progress={progress} />}
        <div style={{ visibility: isLoading ? 'hidden' : 'visible', opacity: isLoading ? 0 : 1, transition: 'opacity 1s ease-in-out' }}>
          <section
            className="relative h-screen text-center bg-cover bg-center text-white"
            style={{ backgroundImage: `url(${kabinetImage})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
          </section>

          <div className="relative -mt-48 z-20 mb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center py-16 sm:py-20">
                <div className="mb-6">
                  <div data-aos="fade-up" className="bg-[#D1A86B] text-black inline-block px-6 py-2 rounded-full text-xs md:text-sm font-bold shadow-lg">
                    SELAMAT DATANG DI OFFICIAL WEBSITE
                  </div>
                </div>
                <h1 data-aos="fade-up" data-aos-delay="100" className="font-cromlin-medium-regular text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#D8B993] mb-6">
                  BEM UGM 2025
                </h1>
                <p data-aos="fade-up" data-aos-delay="200" className="font-poppins max-w-4xl mx-auto text-base md:text-lg text-white/90 leading-relaxed">
                  Badan Eksekutif Mahasiswa (BEM) UGM merupakan organisasi
                  mahasiswa yang berperan sebagai wadah aktivisme dan pengembangan
                  diri mahasiswa UGM.
                </p>
              </div>
            </div>
          </div>

          <section className=" text-white pt-0 pb-16 sm:pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col-reverse md:flex-row gap-12 items-center">
                <div className="text-left md:w-1/2">
                  <h2 data-aos="fade-up" data-aos-delay="300" className="font-cromlin-medium-regular text-4xl font-bold mb-6">
                    Sambutan Ketua BEM 
                  </h2>
                  <p data-aos="fade-up" data-aos-delay="400" className="font-poppins mb-6 text-white/80">
                    Transformasi dipilih sebagai nama Kabinet dengan harapan adanya
                    perubahan baik yang berdampak positif bagi mahasiswa serta
                    masyarakat termasuk bagi BEM UGM sebagai organisasi dan sejarah
                    yang kelak ditulis. Tujuannya jelas: BEM UGM harus menjawab
                    persoalan.
                  </p>
                  <p data-aos="fade-up" data-aos-delay="500" className="font-poppins mb-8 text-white/80">
                    Karenanya, siapa saja yang dalam hatinya bergolak ketika
                    menyaksikan persoalan mahasiswa dan masyarakat Indonesia,
                    berhimpunlah & bergeraklah bersama Kabinet Transformasi BEM UGM
                    2025. Semoga hal-hal baik menguatkan kebersamaan dan perjalanan
                    kita. Setelah ini ceritanya akan menjadi sangat panjang.
                  </p>
                  <Link data-aos="fade-up" data-aos-delay="600" to="/kabinet"
                    className="inline-block bg-[#D1A86B] text-black px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all duration-300 shadow-lg"
                  >
                    Selengkapnya →
                  </Link>
                </div>
                <div className="relative flex justify-center items-center mt-10 md:mt-0 md:w-1/2">
                  <img
                    data-aos="zoom-in-up" data-aos-delay="200"
                    src={patternImage}
                    alt="Pattern"
                    className="absolute w-full h-full object-contain opacity-10"
                  />
                  <div className="relative">
                    <img
                      data-aos="fade-up" data-aos-delay="400"
                      src={ketuaImage}
                      alt="Tiyo Ardianto, Ketua BEM UGM 2025"
                      className="max-w-xs md:max-w-sm rounded-lg z-10"
                    />
                    <span data-aos="fade-up" data-aos-delay="500" className='absolute -bottom-6 left-1/2 -translate-x-1/2 shadow-lg flex flex-col-reverse justify-center text-center font-poppins px-14 py-2 rounded-full bg-gradient-to-r from-gold-1 to-gold-2 w-max'>
                      <h3 className='text-[10px] text-black-2'>Ketua BEM UGM 2025</h3>
                      <p className='text-[20px] font-semibold text-black-2'>Tiyo Ardiyanto</p>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="pt-0 pb-16 sm:pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div data-aos="fade-up" data-aos-delay="100" className="text-left h-full w-full flex flex-col">
                <h2 className="font-cromlin-medium-regular text-4xl font-bold mb-4 text-white">
                  Linimasa
                </h2>
                <p className="font-poppins max-w-3xl text-white/80">
                  Menelusuri perjalanan dalam rentang waktu, sebagai catatan reflektif atas kerja, aksi, dan dinamika gerakan yang terus berkembang.
                </p>
              </div>
              <div data-aos="fade-up" data-aos-delay="200" className="flex-1 w-full min-h-0">
                <CalendarAgenda />

              </div>
            </div>
          </section>

          <section className=" pt-16 sm:pt-24 pb-16 sm:pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center mb-12">
                <div className="text-left">
                  <h2 data-aos="fade-up" data-aos-delay="300" className="font-cromlin-medium-regular text-4xl font-bold mb-4 text-white">
                    Ruang Baca
                  </h2>
                  <p data-aos="fade-up" data-aos-delay="400" className="font-poppins max-w-3xl text-white/80">
                    Menyajikan informasi dan kajian lintas bidang sebagai ruang
                    tumbuh, berpikir, dan bergerak bersama mahasiswa dan masyarakat.
                  </p>
                </div>
                <Link
                  data-aos="fade-up" data-aos-delay="500"
                  to="/ruang-baca"
                  className="hidden sm:inline-block bg-[#D1A86B] text-black px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all duration-300 shadow-lg whitespace-nowrap"
                >
                  Selengkapnya →
                </Link>
              </div>

              {loadingArticles ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 min-h-[200px] items-center justify-center">
                  <p className="text-white col-span-4 text-center">Memuat artikel...</p>
                </div>
              ) : latestArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
                  {latestArticles.map((article, index) => (
                    <ArticleCard dataAos="fade-up" dataAosDelay={(index * 100).toString()} key={article.id} article={article} />
                  )
                  )}
                </div>
              ) : (
                <div className="min-h-[200px] flex items-center justify-center">
                  <p className="text-white/80 text-center py-10">
                    Saat ini belum ada artikel yang tersedia.
                  </p>
                </div>
              )}

              {latestArticles.length > 0 && (
                <div className="text-center sm:hidden mt-12">
                  <Link
                    data-aos="fade-up" data-aos-delay="500"
                    to="/ruang-baca"
                    className="inline-block bg-[#D1A86B] text-black px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all duration-300 shadow-lg"
                  >
                    Selengkapnya →
                  </Link>
                </div>
              )}
            </div>
          </section>

          <section className=" pt-16 sm:pt-24 pb-16 sm:pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center mb-12">
                <div className="text-left">
                  <h2 data-aos="fade-up" data-aos-delay="300" className="font-cromlin-medium-regular text-4xl font-bold mb-4 text-white">
                    Jejak Aksi
                  </h2>
                  <p data-aos="fade-up" data-aos-delay="400" className="font-poppins max-w-3xl text-white/80">
                    Merangkum langkah dan karya BEM UGM dalam laporan nyata
                    sebagai wujud akuntabilitas gerakan.
                  </p>
                </div>
                <Link
                  data-aos="fade-up" data-aos-delay="500"
                  to="/jejak-aksi"
                  className="hidden sm:inline-block bg-[#D1A86B] text-black px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all duration-300 shadow-lg whitespace-nowrap"
                >
                  Selengkapnya →
                </Link>
              </div>

              {loadingJejakAksi ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 min-h-[200px] items-center justify-center">
                  <p className="text-white col-span-4 text-center">Memuat jejak aksi...</p>
                </div>
              ) : latestJejakAksi.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
                  {latestJejakAksi.map((item, index) => (
                    <ArticleCard dataAos="fade-up" dataAosDelay={(index * 100).toString()} key={item.id} article={item} />
                  ))}
                </div>
              ) : (
                <div className="min-h-[200px] flex items-center justify-center">
                  <p className="text-white/80 text-center py-10">
                    Saat ini belum ada jejak aksi yang tersedia.
                  </p>
                </div>
              )}

              {latestJejakAksi.length > 0 && (
                <div className="text-center sm:hidden mt-12">
                  <Link
                    data-aos="fade-up" data-aos-delay="500"
                    to="/jejak-aksi"
                    className="inline-block bg-[#D1A86B] text-black px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all duration-300 shadow-lg"
                  >
                    Selengkapnya →
                  </Link>
                </div>
              )}
            </div>
          </section>

          <section className="pt-16 sm:pt-24 pb-16 sm:pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center mb-12">
                <div className="text-left">
                  <h2 data-aos="fade-up" data-aos-delay="100" className="font-cromlin-medium-regular text-4xl font-bold mb-4 text-white">
                    Tautan Cepat
                  </h2>
                  <p data-aos="fade-up" data-aos-delay="200" className="font-poppins max-w-3xl text-white/80">
                    Akses cepat ke berbagai platform dan dokumen penting BEM UGM.
                  </p>
                </div>
                <Link
                  data-aos="fade-up" data-aos-delay="400"
                  to="/tautan-cepat"
                  className="hidden sm:inline-block bg-[#D1A86B] text-black px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all duration-300 shadow-lg whitespace-nowrap"
                >
                  Selengkapnya →
                </Link>
              </div>

              {loadingLinks ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[200px] items-center justify-center">
                  <p className="text-white col-span-3 text-center">Memuat tautan cepat...</p>
                </div>
              ) : links && Array.isArray(links) && links.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                  {links.map((link, index) => (
                    <a
                      data-aos="fade-up"
                      data-aos-delay={(index * 100).toString()}
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block border-2 border-[#D1A86B]/50 rounded-3xl p-8 text-center transition-all duration-300 hover:bg-[#D1A86B]/10 hover:border-[#D1A86B] h-[250px]"
                    >
                      <div className="flex flex-col items-center justify-center h-full">
                        {link.icon && (
                          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4">
                            <IconRenderer
                              iconName={JSON.parse(link.icon).name}
                              iconType={JSON.parse(link.icon).type}
                              size="3x"
                              color={JSON.parse(link.icon).color}
                            />
                          </div>
                        )}
                        <h3 className="font-cromlin-medium-regular text-xl font-bold text-[#D1A86B] mb-2">
                          {link.title}
                        </h3>
                        {link.description && (
                          <p className="text-sm text-white/70 text-center line-clamp-2">
                            {link.description}
                          </p>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="min-h-[200px] flex items-center justify-center">
                  <p className="text-white/80 text-center py-10">
                    Saat ini belum ada tautan cepat yang tersedia.
                  </p>
                </div>
              )}

              {links && Array.isArray(links) && links.length > 0 && (
                <div className="text-center sm:hidden mt-12">
                  <Link
                    data-aos="fade-up" data-aos-delay="500"
                    to="/tautan-cepat"
                    className="inline-block bg-[#D1A86B] text-black px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition-all duration-300 shadow-lg"
                  >
                    Selengkapnya →
                  </Link>
                </div>
              )}
            </div>
          </section>
        </div>
        <CalendarDialogs />
      </CalendarProvider>
    </MainLayout>
  );
};

export default HomePage;