import bemkmLogo from '../../../assets/img/bemkm25-logo.svg';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import GallerySection from '../../../components/departement/GaleriSection';

// Import proker images
import gamadataImg from '../../../assets/img/departemen/litbang/proker/gamadata 2.jpg';
import gamaSpaceImg from '../../../assets/img/departemen/litbang/proker/risetspasial.jpeg';
import produkDigitalImg from '../../../assets/img/departemen/litbang/proker/prodig 2.jpeg';

// Import gallery images (skipping .heic file as it's not web-compatible)
import galeri1 from '../../../assets/img/departemen/litbang/galeri/copywriting gamadata.jpeg';
import galeri2 from '../../../assets/img/departemen/litbang/galeri/gamadata 1.jpg';
import galeri3 from '../../../assets/img/departemen/litbang/galeri/gamadata 2.jpg';
import galeri4 from '../../../assets/img/departemen/litbang/galeri/gamadata 3.jpeg';
import galeri5 from '../../../assets/img/departemen/litbang/galeri/phpi almet.JPG?url';
import galeri6 from '../../../assets/img/departemen/litbang/galeri/phpi putih.JPG?url';
import galeri7 from '../../../assets/img/departemen/litbang/galeri/prodig 2.jpeg';
import galeri8 from '../../../assets/img/departemen/litbang/galeri/raker.jpeg';
import galeri9 from '../../../assets/img/departemen/litbang/galeri/risetspasial.jpeg';
import galeri10 from '../../../assets/img/departemen/litbang/galeri/1000018001.jpg';

const LitbangPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'GamaData - Copywriting',
      date: '2025',
      department: 'Departemen Penelitian dan Pengembangan',
      imageUrl: galeri1,
      description: 'Proses copywriting untuk program GamaData dalam menghasilkan kajian berbasis data',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'GamaData - Riset Data',
      date: '2025',
      department: 'Departemen Penelitian dan Pengembangan',
      imageUrl: galeri2,
      description: 'Kegiatan riset data dan analisis statistik dalam program GamaData',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'GamaData - Visualisasi Data',
      date: '2025',
      department: 'Departemen Penelitian dan Pengembangan',
      imageUrl: galeri3,
      description: 'Pembuatan visualisasi data dan infografik untuk program GamaData',
      type: "KEGIATAN",
    },
    {
      id: "4",
      title: 'GamaData - Analisis Sentimen',
      date: '2025',
      department: 'Departemen Penelitian dan Pengembangan',
      imageUrl: galeri4,
      description: 'Proses analisis sentimen dan machine learning dalam riset GamaData',
      type: "KEGIATAN",
    },
    {
      id: "5",
      title: 'PHPI - Pelatihan Alumni',
      date: '2025',
      department: 'Departemen Penelitian dan Pengembangan',
      imageUrl: galeri5,
      description: 'Dokumentasi kegiatan PHPI (Pelatihan Himpunan Peneliti Indonesia) dengan alumni',
      type: "KEGIATAN",
    },
    {
      id: "6",
      title: 'PHPI - Workshop Metodologi',
      date: '2025',
      department: 'Departemen Penelitian dan Pengembangan',
      imageUrl: galeri6,
      description: 'Workshop metodologi penelitian dalam program PHPI',
      type: "KEGIATAN",
    },
    {
      id: "7",
      title: 'Produk Digital - Development',
      date: '2025',
      department: 'Departemen Penelitian dan Pengembangan',
      imageUrl: galeri7,
      description: 'Proses pengembangan produk digital dan website BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "8",
      title: 'Rapat Kerja Litbang',
      date: '2025',
      department: 'Departemen Penelitian dan Pengembangan',
      imageUrl: galeri8,
      description: 'Rapat kerja koordinasi dan evaluasi Departemen Litbang',
      type: "KEGIATAN",
    },
    {
      id: "9",
      title: 'GamaSpace - Riset Spasial',
      date: '2025',
      department: 'Departemen Penelitian dan Pengembangan',
      imageUrl: galeri9,
      description: 'Kegiatan riset spasial dan analisis geografis dalam program GamaSpace',
      type: "KEGIATAN",
    },
    {
      id: "10",
      title: 'First Gathering Litbang',
      date: '2025',
      department: 'Departemen Penelitian dan Pengembangan',
      imageUrl: galeri10,
      description: 'Kegiatan First Gathering Departemen Litbang untuk membangun kekompakan tim',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'GamaData',
      imageUrl: gamadataImg,
      description: 'Kedirjenan Riset Data menghasilkan kajian berbasis data mengenai isu-isu di lingkungan UGM dan nasional, dilengkapi visualisasi data menarik serta wawasan mendalam. Objektif: Mengembangkan model statistik dan machine learning untuk berbagai kajian, serta menghasilkan visualisasi data yang jelas dan informatif. Target: Menghasilkan analisis sentimen terkait isu-isu terkini atau panas. Bentuk: Kajian berbasis data yang menghasilkan laporan analisis dan visualisasi data, seperti wordcloud dari komentar-komentar. Waktu Pelaksanaan: Timeline riset bulanan yang mencakup penentuan topik (7 hari), pengumpulan data (5 hari), pembersihan data (5 hari), analisis dan visualisasi (7 hari), serta copywriting dan media (6 hari).',
      date: '',
    },
    {
      title: 'GamaSpace',
      imageUrl: gamaSpaceImg,
      description: 'Kedirjenan Riset Spasial yang mengembangkan riset berbasis spasial guna memetakan dan menganalisis kewilayahan sebuah isu, menghasilkan pemahaman yang komprehensif dari perspektif geografis. Objektif: Menganalisis isu-isu kampus dan nasional dari perspektif spasial. Target: Melakukan analisis berbasis geografis untuk mendukung kajian tata ruang dan kebijakan. Bentuk: Kajian spasial yang menghasilkan laporan, contohnya "Ibu Kota Nusantara (IKN): Mimpi Besar Bangsa atau Kerakusan Satu Orang?". Waktu Pelaksanaan: Timeline riset bulanan yang mencakup penentuan topik (7 hari), pengumpulan data (5 hari), pembersihan data (5 hari), analisis dan visualisasi (5 hari), serta copywriting dan media (6 hari).',
      date: '',
    },
    {
      title: 'Website BEM KM UGM',
      imageUrl: produkDigitalImg,
      description: 'Kedirjenan Produk Digital bertanggung jawab atas website resmi BEM KM UGM. Mereka memastikan website berfungsi optimal melalui pemeliharaan rutin, pembaruan konten, dan peningkatan kualitas berkelanjutan sehingga website dapat menjadi platform informasi yang andal dan menarik. Objektif: Merancang, mengembangkan, dan memelihara website BEM KM UGM, serta mengelola infrastruktur teknis dan memastikan sistem berjalan dengan optimal. Target: Menyediakan platform online yang informatif dan fungsional untuk BEM KM UGM, menampilkan sambutan ketua, visi, misi, artikel, dan SOP. Bentuk: Pengembangan website dengan tahapan UX Research, perancangan Front End dan UI/Back End, testing, evaluasi, dan server management.',
      date: 'April - November 2025',
    },
    {
      title: 'Internal Evaluation',
      imageUrl: bemkmLogo,
      description: 'Objektif: Melakukan evaluasi kinerja dan memberikan umpan balik kepada anggota. Target: Seluruh anggota departemen. Bentuk: Evaluasi kinerja anggota. Waktu Pelaksanaan: Setiap program kerja.',
      date: '',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Departemen Penelitian dan Pengembangan"
        description="Departemen Penelitian dan Pengembangan (Litbang) bertujuan untuk membangun budaya kerja yang terstruktur dan kolaboratif, di mana setiap anggota memiliki peran yang jelas dan berkontribusi aktif. Departemen ini juga berfokus pada penghasilan kajian berbasis data yang berdampak luas bagi BEM KM UGM, masyarakat kampus, dan masyarakat umum. Tujuan umumnya adalah mewujudkan kementerian yang berkelanjutan dengan distribusi kerja yang merata, produktivitas optimal, serta koordinasi yang efektif."
        heroImage={galeri10}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default LitbangPage;