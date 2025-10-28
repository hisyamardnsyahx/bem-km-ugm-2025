import MainLayout from '../../components/layouts/MainLayout';
import KabinetImage from '../../assets/img/kabinet.png';
import KetuaImage from '../../assets/img/ketua.png';
import { KritisIcon, StrategisIcon, SolutifIcon, InklusifIcon } from '../../components/icons/BudayaOrganisasiIcons';
import { useImageLoader } from '../../hooks/useImageLoader';
import { extractImageUrls } from '../../utils/imageConfig';
import LoadingAnimation from '../../components/common/LoadingAnimation';
import { useEffect } from 'react';
import Lenis from 'lenis';

const KabinetPage = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.5,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      lerp: 0.2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const imageUrls = extractImageUrls([
    KabinetImage,
    KetuaImage,
  ]);

  const { isLoading, progress } = useImageLoader(imageUrls);

  return (
    <MainLayout isKabinet={!isLoading}>
      {isLoading && <LoadingAnimation className='fixed inset-0' progress={progress} />}

      <div style={{ visibility: isLoading ? 'hidden' : 'visible', opacity: isLoading ? 0 : 1, transition: 'opacity 1s ease-in-out' }}>
        <div>
          <div className="relative">
            <img
              src={KabinetImage}
              alt="Kabinet"
              className="w-full h-screen object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, rgba(27, 27, 27, 0.25) 0%, rgba(129, 129, 129, 0) 60%, rgba(57, 57, 57, 0.704082) 87%, rgba(42, 42, 42, 0.848042) 92%, #1B1B1B 100%)',
              }}
            />
            <div className="absolute top-[80%] sm:top-[70%] md:top-[80%] inset-0 flex items-center justify-center">
              <h1 data-aos="fade-up" data-aos-delay="1200" className="font-cromlin-medium-regular text-6xl sm:text-6xl lg:text-8xl text-[#D8B993] font-medium text-center sm:whitespace-nowrap">
                <span className="block sm:inline">Kabinet</span>
                <span className="block sm:inline"> Transformasi</span>
              </h1>
            </div>
          </div>
        </div>

        <section className="text-white py-10 md:py-20 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <div className="relative lg:w-1/3 flex justify-center mb-8">
              <img 
                data-aos="fade-up" 
                data-aos-delay="1500"
                src={KetuaImage} 
                alt="Ketua BEM" 
                className="w-full max-w-xs sm:max-w-sm" 
              />
              <span data-aos="fade-up" data-aos-delay="300" className='absolute -bottom-6 shadow-lg flex flex-col-reverse justify-center text-center font-poppins px-14 py-2 rounded-full bg-gradient-to-r from-gold-1 to-gold-2'>
                <h3 data-aos="fade-up" data-aos-delay="400" className='text-[10px] text-black-2'>Ketua BEM UGM 2025</h3>
                <p data-aos="fade-up" data-aos-delay="500" className='text-[20px] font-semibold text-black-2'>Tiyo Ardiyanto</p>
              </span>
            </div>
            <div className="lg:w-2/3 text-center lg:text-left">
              <h2 data-aos="fade-up" data-aos-delay="500" className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[#E6CCAF]">Sambutan Ketua BEM</h2>
              <p data-aos="fade-up" data-aos-delay="700" className="font-poppins font-medium text-base sm:text-lg lg:text-2xl mt-6 lg:mt-12 leading-relaxed">
                Transformasi dipilih sebagai nama Kabinet dengan harapan adanya perubahan baik yang berdampak positif bagi mahasiswa serta masyarakat termasuk bagi BEM UGM sebagai organisasi dan sejarah yang kelak ditulis. Tujuannya jelas: BEM UGM harus menjawab persoalan.
              </p>
              <p data-aos="fade-up" data-aos-delay="700" className="font-poppins font-medium text-base sm:text-lg lg:text-2xl mt-6 lg:mt-12 leading-relaxed">
                Karenanya, siapa saja yang dalam hatinya bergolak ketika menyaksikan persoalan mahasiswa dan masyarakat Indonesia, berhimpunlah & bergeraklah bersama Kabinet Transformasi BEM UGM 2025. Semoga hal-hal baik menguatkan kebersamaan dan perjalanan kita. Setelah ini ceritanya akan menjadi sangat panjang.
              </p>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-20 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-8 md:gap-12">
            <div className="border border-[#DBBA7B] rounded-2xl p-6 md:p-12 w-full text-center">
              <h2 data-aos="fade-up" data-aos-delay="500" className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F3DFC9]">Visi</h2>
              <p data-aos="fade-up" data-aos-delay="700" className="font-poppins font-medium text-xl sm:text-2xl lg:text-3xl text-white mt-4 md:mt-8">
                Mewujudkan BEM UGM yang menjawab persoalan mahasiswa dan masyarakat dengan semangat transformasi yang berkelanjutan.
              </p>
            </div>
            <div className="border border-[#DBBA7B] rounded-2xl p-6 md:p-12 w-full">
              <h2 data-aos="fade-up" data-aos-delay="500" className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F3DFC9] text-center">Misi</h2>
              <ol className="font-poppins font-medium text-xl sm:text-2xl lg:text-3xl text-white mt-4 md:mt-8 list-decimal list-outside pl-8 space-y-2 md:space-y-4">
                <li data-aos="fade-up" data-aos-delay="700">Memperjuangkan aksesibilitas pendidikan dan aspirasi mahasiswa secara kritis, strategis, serta solutif.</li>
                <li data-aos="fade-up" data-aos-delay="800">Menjalin kerja sama dengan pihak eksternal untuk kebermanfaatan kepada mahasiswa.</li>
                <li data-aos="fade-up" data-aos-delay="900">Mengorkestrasi isu aktual kampus, regional, dan nasional dengan bernapaskan ilmu pengetahuan dan kebudayaan.</li>
                <li data-aos="fade-up" data-aos-delay="1000">Menavigasikan aktivisme dalam konteks zaman dan nilai ke-UGM-an.</li>
                <li data-aos="fade-up" data-aos-delay="1100">Mengupayakan secara aktif dan progresif tercapainya Tujuan Pembangunan Berkelanjutan (SDGs).</li>
              </ol>
            </div>
          </div>
        </section>

        <section className="py-20 relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-12">
            <h2 data-aos="fade-up" data-aos-delay="500" className="font-poppins font-bold text-5xl text-[#E6CCAF]">Budaya Organisasi</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              <div data-aos="fade-up" data-aos-delay="500" className="flex flex-col items-center text-center transition-all duration-300 hover:brightness-125 transform hover:scale-105 cursor-pointer group p-4">
                <KritisIcon />
              </div>
              <div data-aos="fade-up" data-aos-delay="600" className="flex flex-col items-center text-center transition-all duration-300 hover:brightness-125 transform hover:scale-105 cursor-pointer group p-4">
                <StrategisIcon />
              </div>
              <div data-aos="fade-up" data-aos-delay="700" className="flex flex-col items-center text-center transition-all duration-300 hover:brightness-125 transform hover:scale-105 cursor-pointer group p-4">
                <SolutifIcon />
              </div>
              <div data-aos="fade-up" data-aos-delay="800" className="flex flex-col items-center text-center transition-all duration-300 hover:brightness-125 transform hover:scale-105 cursor-pointer group p-4">
                <InklusifIcon />
              </div>
            </div>
          </div>
        </section>


        </div>
      </MainLayout>
  );
};

export default KabinetPage;