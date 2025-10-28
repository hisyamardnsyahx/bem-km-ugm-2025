import heroImage from '../../../assets/img/departemen/hublu/galeri/hublu.jpg';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import GallerySection from '../../../components/departement/GaleriSection';

// Import proker images
import gamaExploreImg from '../../../assets/img/departemen/hublu/proker/drive-download-20250803T103733Z-1-001/Gama Explore.jpg';
import gmflImg from '../../../assets/img/departemen/hublu/proker/drive-download-20250803T103733Z-1-001/Gadjah Mada Future Leaders.jpg';
import aseanSummitImg from '../../../assets/img/departemen/hublu/proker/drive-download-20250803T103733Z-1-001/ASEAN Student Summit.jpg';
import gamaVisitImg from '../../../assets/img/departemen/hublu/proker/drive-download-20250803T103733Z-1-001/Gama Visit.jpg';
import gamaHostImg from '../../../assets/img/departemen/hublu/proker/drive-download-20250803T103733Z-1-001/Gama Host.jpg';
import simposiumImg from '../../../assets/img/departemen/hublu/proker/drive-download-20250803T103733Z-1-001/Simposium Almamater.jpg';

// Import gallery images
import galeri1 from '../../../assets/img/departemen/hublu/galeri/bpd 1.jpg';
import galeri2 from '../../../assets/img/departemen/hublu/galeri/bpd 2.jpg';
import galeri3 from '../../../assets/img/departemen/hublu/galeri/gamavisit.jpg';
import galeri4 from '../../../assets/img/departemen/hublu/galeri/gmx asean.jpg';
import galeri5 from '../../../assets/img/departemen/hublu/galeri/gmx compass.jpg';
import galeri6 from '../../../assets/img/departemen/hublu/galeri/gmxx.jpg';
import galeri7 from '../../../assets/img/departemen/hublu/galeri/gmxxx.jpg';
import galeri8 from '../../../assets/img/departemen/hublu/galeri/gmxxxx.jpg';
import galeri9 from '../../../assets/img/departemen/hublu/galeri/hublu 1.jpg';
import galeri10 from '../../../assets/img/departemen/hublu/galeri/hublu.jpg';
import galeri11 from '../../../assets/img/departemen/hublu/galeri/IMG_2073.JPG?url';
import galeri12 from '../../../assets/img/departemen/hublu/galeri/IMG_3129.JPG?url';
import galeri13 from '../../../assets/img/departemen/hublu/galeri/IMG_3143.JPG?url';
import galeri14 from '../../../assets/img/departemen/hublu/galeri/WhatsApp Image 2025-06-21 at 19.15.15_616fca0c.jpg';
import galeri15 from '../../../assets/img/departemen/hublu/galeri/WhatsApp Image 2025-06-21 at 19.15.16_9486b7fb.jpg';

const HubluPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Simposium Almamater - BPD',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri1,
      description: 'Program pertemuan praktisi alumni dengan mahasiswa untuk bertukar pengalaman dan memperkuat jejaring',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Simposium Almamater - Diskusi',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri2,
      description: 'Sesi diskusi dan tukar ide antara praktisi eksternal dengan mahasiswa UGM',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Gama Visit',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri3,
      description: 'Program kunjungan strategis ke berbagai sektor untuk membangun jejaring dan membuka peluang kolaborasi',
      type: "KEGIATAN",
    },
    {
      id: "4",
      title: 'Gama Explore - ASEAN Program',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri4,
      description: 'Program visitasi studi berskala besar untuk mengeksplorasi dan mengadvokasi isu terkini',
      type: "KEGIATAN",
    },
    {
      id: "5",
      title: 'Gama Explore - Compass Discussion',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri5,
      description: 'Sesi pembelajaran dan advokasi dengan stakeholder penting melalui visitasi studi',
      type: "KEGIATAN",
    },
    {
      id: "6",
      title: 'Gama Explore - Networking',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri6,
      description: 'Interaksi langsung mahasiswa UGM dengan praktisi pemerintahan, korporasi, dan media',
      type: "KEGIATAN",
    },
    {
      id: "7",
      title: 'Gama Explore - Corporate Visit',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri7,
      description: 'Kunjungan ke instansi korporasi sebagai bagian dari program visitasi studi mahasiswa',
      type: "KEGIATAN",
    },
    {
      id: "8",
      title: 'Gama Explore - Educational Institution',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri8,
      description: 'Visitasi ke instansi pendidikan untuk pembelajaran dan eksplorasi isu-isu strategis',
      type: "KEGIATAN",
    },
    {
      id: "9",
      title: 'Kegiatan Departemen Hubungan Luar',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri9,
      description: 'Dokumentasi berbagai kegiatan Departemen Hubungan Luar BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "10",
      title: 'Program Hubungan Luar',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri10,
      description: 'Kegiatan membangun dan memberdayakan jejaring eksternal untuk kemaslahatan BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "11",
      title: 'ASEAN Student Summit',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri11,
      description: 'Program mengundang BEM Universitas mewakili negara ASEAN untuk diskusi isu regional',
      type: "KEGIATAN",
    },
    {
      id: "12",
      title: 'Gadjah Mada Future Leaders',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri12,
      description: 'Pelatihan kepemimpinan bagi pemuda inspiratif dari seluruh provinsi di Indonesia',
      type: "KEGIATAN",
    },
    {
      id: "13",
      title: 'Gama Host Program',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri13,
      description: 'Program penyambutan organisasi kemahasiswaan luar UGM untuk silaturahmi dan kerja sama',
      type: "KEGIATAN",
    },
    {
      id: "14",
      title: 'External Relations Event',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri14,
      description: 'Kegiatan membangun jejaring dan kolaborasi dengan stakeholder eksternal',
      type: "KEGIATAN",
    },
    {
      id: "15",
      title: 'Networking & Collaboration',
      date: '2025',
      department: 'Hubungan Luar',
      imageUrl: galeri15,
      description: 'Program pengembangan kompetensi berjejaring dan akselerasi potensi kerjasama',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Gama Explore',
      imageUrl: gamaExploreImg,
      description: 'Ajang bagi 100 mahasiswa Universitas Gadjah Mada untuk mengeksplorasi serta mengadvokasi isu terkini di masyarakat berbasis visitasi studi. Gama Explore merupakan program visitasi studi berskala besar perdana yang diselenggarakan BEM KM UGM. Pada inisiasi pertama ini, 100 mahasiswa UGM yang tergabung dalam BEM KM UGM akan berinteraksi langsung dari praktisi pemerintahan, korporasi, media, hingga instansi pendidikan. Kegiatan ini ditujukan sebagai sarana pembelajaran sekaligus advokasi kepada stakeholder penting di Indonesia.',
      date: '21 Agustus 2025',
    },
    {
      title: 'Gadjah Mada Future Leaders',
      imageUrl: gmflImg,
      description: 'Pelatihan kepemimpinan bagi 38 pemuda inspiratif dari seluruh provinsi, dilakukan di UGM (Jogja) dengan mengundang praktisi dan akademisi, melakukan visitasi company /government /media, dan diakhiri dengan projek sosial berkelanjutan. Gadjah Mada Future Leaders merupakan kegiatan pemberdayaan dan pelatihan kepemimpinan bagi pelajar SMA. Dalam hal ini, pemimpin organisasi penggerak di tingkat pelajar merupakan target peserta kegiatan ini. Kegiatan ini berskala nasional, bertempat di Yogyakarta dan Jakarta, selama 5 hari. \nGMFL memiliki tujuan yaitu untuk\nMengembangkan jiwa kepemimpinan\nMemberdayakan soft skills, hard skills, serta potensi\nMempertemukan aktor pemimpin masa depan\nMenginisiasi rencana aksi pasca kegiatan\nMengapresiasi pelajar berprestasi\nbagi 100 pelajar SMA terbaik mewakili OSIS, Paskibra, Ekskul, MPK, Duta SMA, dan organisasi penggerak tingkat pelajar lainnya.',
      date: '28 Oktober 2025',
    },
    {
      title: 'ASEAN Student Summit',
      imageUrl: aseanSummitImg,
      description: 'Mengundang 10 BEM Universitas mewakili negara-negara di ASEAN. Bertemu di Jakarta/Online, untuk mendiskusikan isu Regional/Global. Ajang berjejaring, inisiasi kolaborasi, promosi budaya, dan belajar mengajar.',
      date: '15 Desember 2025',
    },
    {
      title: 'Gama Visit',
      imageUrl: gamaVisitImg,
      description: 'Program kunjungan strategis BEM KM UGM ke ragam sektor seperti media, LSM, perguruan tinggi, perusahaan, atau instansi publik dalam rangka membangun jejaring, memperdalam wawasan mahasiswa, dan membuka peluang kolaborasi.',
      date: '6 kali dalam satu periode',
    },
    {
      title: 'Gama Host',
      imageUrl: gamaHostImg,
      description: 'Program penyambutan dan pendampingan organisasi kemahasiswaan di luar UGM yang berkunjung ke UGM, sebagai ajang silaturahmi, tukar gagasan, dan kerja sama lintas organisasi kemahasiswaan.',
      date: '6 kali dalam satu periode',
    },
    {
      title: 'Simposium Almamater',
      imageUrl: simposiumImg,
      description: 'Program kerja yang mempertemukan praktisi (alumni maupun eksternal) dengan mahasiswa untuk bertukar pengalaman dan ide sekaligus memperkuat jejaring dengan alumni/eksternal.',
      date: '17 November 2025',
    },
  ];
         
  return (
    <MainLayout>
      <DepartmentHero
        title="Hubungan Luar"
        description="Departemen Hubungan Luar memiliki tugas dan fungsi untuk membangun, membina, dan memberdayakan jejaring eksternal untuk kemaslahatan BEM KM UGM. Kehadiran Departemen Hubungan Luar turut serta sebagai garda terdepan citra organisasi, katalisator potensi kerjasama, dan akselerator kompetensi berjejaring."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default HubluPage;
