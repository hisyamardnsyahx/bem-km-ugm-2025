import heroImage from '../../../assets/img/departemen/anstrat/proker/Kajian Series .png';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import GallerySection from '../../../components/departement/GaleriSection';

// Import proker images
import kajianKolaboratifImg from '../../../assets/img/departemen/anstrat/proker/Kajian Kolaboratif_.png';
import kajianSeriesImg from '../../../assets/img/departemen/anstrat/proker/Kajian Series .png';
import pesatImg from '../../../assets/img/departemen/anstrat/proker/Pesat_.png';
import rekapanImg from '../../../assets/img/departemen/anstrat/proker/Rekapan_Riungan Evaluasi Kajian dan Pesan Anstrat.jpg';
import upgradingImg from '../../../assets/img/departemen/anstrat/proker/Upgrading_.jpg';

// Import galeri images
import galeriImg1 from '../../../assets/img/departemen/anstrat/galeri/Kajian Series_.png';
import galeriImg2 from '../../../assets/img/departemen/anstrat/galeri/image2.png';
import galeriImg5 from '../../../assets/img/departemen/anstrat/galeri/image5.png';
import galeriImg6 from '../../../assets/img/departemen/anstrat/galeri/image6.png';
import galeriImg8 from '../../../assets/img/departemen/anstrat/galeri/image8.jpg';
import galeriImg9 from '../../../assets/img/departemen/anstrat/galeri/PHOTO-2025-06-19-21-34-09.jpg';
import galeriImg10 from '../../../assets/img/departemen/anstrat/galeri/FIRST GATHERING_UPGRADING 10_3.jpg';
import galeriImg11 from '../../../assets/img/departemen/anstrat/galeri/FOTO Kabinet 2023-2025.jpg';

const AnstratPage = () => {

  const articles: Article[] = [
    {
      id: "anstrat-9",
      title: 'First Gathering Anstrat',
      date: '2025',
      department: 'Anstrat',
      imageUrl: galeriImg10,
      description: 'Kegiatan pertemuan awal untuk mempererat keakraban dan menyamakan visi antar staf Departemen Anstrat.',
      type: "PROFIL",
    },
    {
      id: "anstrat-11",
      title: 'Foto Kabinet 2023-2025',
      date: '2025',
      department: 'Anstrat',
      imageUrl: galeriImg11,
      description: 'Anggota kabinet periode 2023 sampai 2025 dari Departemen Analisis Isu Strategis.',
      type: "PROFIL",
    },
    {
      id: "anstrat-10",
      title: 'Dokumentasi Kajian Series',
      date: '2025',
      department: 'Anstrat',
      imageUrl: rekapanImg,
      description: 'Dokumentasi dari kegiatan Kajian Series yang telah dilaksanakan oleh Departemen Anstrat.',
      type: "PROFIL",
    },
    {
      id: "anstrat-4",
      title: 'Rekapan (Riungan Evaluasi Kajian dan Pesan Anstrat)',
      date: '20/04/2025',
      department: 'Anstrat',
      imageUrl: galeriImg8,
      description: 'Rekapan adalah diskusi isu strategis maupun insidental yang sedang terjadi, dilakukan satu atau dua bulan sekali.',
      type: "PROFIL",
    },
    {
      id: "anstrat-12",
      title: 'Evaluasi Berkala Anstrat',
      date: '2025',
      department: 'Anstrat',
      imageUrl: galeriImg9,
      description: 'Rapat evaluasi berkala yang dilaksanakan oleh anggota Departemen Analisis Isu Strategis.',
      type: "PROFIL",
    },
    {
      id: "anstrat-8",
      title: 'Upgrading Riset dan Data',
      date: '24/05/2025',
      department: 'Anstrat',
      imageUrl: upgradingImg,
      description: 'Upgrading bertujuan meningkatkan kualitas staf dalam kepenulisan, manajemen isu, dan penyuntingan melalui pelatihan rutin.',
      type: "PROFIL",
    },
    {
      id: "anstrat-2",
      title: 'Kilas Balik #1: Tentara Tidak Pernah di Barak',
      date: '20/03/2025',
      department: 'Anstrat',
      imageUrl: galeriImg2,
      description: 'Tulisan lawas Anstrat yang diproduksi kembali karena pembahasannya tetap relevan dengan konteks masa kini.',
      type: "PROFIL",
    },
    {
      id: "anstrat-1",
      title: 'Telisik #1: Logika Pasar dalam Efisiensi Anggaran',
      date: '19/03/2025',
      department: 'Anstrat',
      imageUrl: galeriImg1,
      description: 'Karya ilmiah populer yang menyajikan analisis isu-isu aktual secara jelas dan mendalam menggunakan pendekatan keilmuan.',
      type: "PROFIL",
    },
    {
      id: "anstrat-3",
      title: 'Telisik #2: Ketika Teror Dijadikan Bahasa Penguasa',
      date: '09/04/2025',
      department: 'Anstrat',
      imageUrl: galeriImg5,
      description: 'Karya ilmiah populer yang menyajikan analisis isu-isu aktual secara jelas dan mendalam menggunakan pendekatan keilmuan.',
      type: "PROFIL",
    },
    {
      id: "anstrat-5",
      title: 'Onigiri #1: Tanda-Tanda Keruntuhan Ekonomi Indonesia',
      date: '04/05/2025',
      department: 'Anstrat',
      imageUrl: pesatImg,
      description: 'Penelitian yang bertujuan menghasilkan penemuan baru atau analisis menggunakan data sekunder guna menjawab rumusan masalah.',
      type: "PROFIL",
    },
    {
      id: "anstrat-6",
      title: 'Telisik #3: Cacat Logika Gerakan Mahasiswa',
      date: '05/05/2025',
      department: 'Anstrat',
      imageUrl: galeriImg6,
      description: 'Karya ilmiah populer yang menyajikan analisis isu-isu aktual secara jelas dan mendalam menggunakan pendekatan keilmuan.',
      type: "PROFIL",
    },
    {
      id: "anstrat-7",
      title: 'Kajian Kolaboratif: Safari Mayday',
      date: '09/05/2025',
      department: 'Anstrat',
      imageUrl: kajianKolaboratifImg,
      description: 'Kajian Kolaboratif mengupayakan koalisi pemikiran antarlembaga mahasiswa untuk membahas isu-isu relevan.',
      type: "PROFIL",
    },
  ];

  const workPrograms = [
    {
      title: 'Kajian Kolaboratif',
      imageUrl: kajianKolaboratifImg,
      description: 'Program kerja yang menghasilkan kajian mendalam mengenai isu strategis nasional melalui kolaborasi dengan berbagai pihak untuk menghasilkan analisis yang komprehensif dan berkualitas.',
      date: '',
    },
    {
      title: 'Kajian Series',
      imageUrl: kajianSeriesImg,
      description: 'Serangkaian kajian berkelanjutan yang membahas isu-isu strategis terkini dengan pendekatan sistematis dan terstruktur untuk memberikan wawasan yang mendalam.',
      date: '',
    },
    {
      title: 'PESAT (Publikasi Ekstensi Strategi Analisis dan Tindakan)',
      imageUrl: pesatImg,
      description: 'Platform publikasi untuk menyebarluaskan hasil analisis strategis dan rekomendasi tindakan kepada masyarakat luas melalui berbagai media.',
      date: '',
    },
    {
      title: 'REKAPAN (Riungan Evaluasi Kajian dan Pesan Anstrat)',
      imageUrl: rekapanImg,
      description: 'Forum evaluasi internal untuk mengkaji ulang hasil kerja, membahas pembelajaran, dan merumuskan pesan strategis Departemen Anstrat.',
      date: '',
    },
    {
      title: 'Upgrading',
      imageUrl: upgradingImg,
      description: 'Program pengembangan kapasitas anggota Departemen Anstrat dalam bidang analisis strategis, metodologi penelitian, dan keterampilan teknis lainnya.',
      date: '',
    },
  ];
  
  return (
    <MainLayout>
      <DepartmentHero
        title="Analisis Isu Strategis"
        description="Departemen Analisis Isu Strategis menjadi pilar utama dalam merancang arah gerak BEM KM UGM. Departemen ini berperan dalam mengidentifikasi, menganalisis, dan merumuskan strategi pengawalan isu nasional yang relevan bagi kepentingan masyarakat melalui pendekatan keilmuan."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={articles} />
    </MainLayout>
  );
};

export default AnstratPage;
