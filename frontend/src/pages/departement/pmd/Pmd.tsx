import heroImage from '../../../assets/img/departemen/pmd/galeri/10334de0-117c-46c7-b19a-662c5f52d0c5.jpeg';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import GallerySection from '../../../components/departement/GaleriSection';
import WorkProgramSection from '../../../components/departement/WorkProgram';

// Import proker images
import liveInDesaMitraImg from '../../../assets/img/departemen/pmd/proker/Live in Desa Mitra.jpg';
import gemilangDesaImg from '../../../assets/img/departemen/pmd/proker/Gemilang Desa.png';

// Import gallery images
import galeri1 from '../../../assets/img/departemen/pmd/galeri/4d9d90f4-b0ab-4b0c-9018-7ad655802113.jpeg';
import galeri2 from '../../../assets/img/departemen/pmd/galeri/7a13477d-b2cc-4730-8ee9-c13e044f183c.jpeg';
import galeri3 from '../../../assets/img/departemen/pmd/galeri/8d382650-a5ae-4b46-bb8c-c518bf930a1c.jpeg';
import galeri4 from '../../../assets/img/departemen/pmd/galeri/10334de0-117c-46c7-b19a-662c5f52d0c5.jpeg';
import galeri5 from '../../../assets/img/departemen/pmd/galeri/bf222112-a845-4b45-b11f-102c54a6006e.jpeg';
import galeri6 from '../../../assets/img/departemen/pmd/galeri/d48e60e8-4eb8-471e-9582-c9f068203f41.jpeg';
import galeri7 from '../../../assets/img/departemen/pmd/galeri/DSCF1292.JPG?url';
import galeri8 from '../../../assets/img/departemen/pmd/galeri/f4ca9cc4-a579-4afc-aed6-c623fed7de17.jpeg';
import galeri9 from '../../../assets/img/departemen/pmd/galeri/f07ab8a4-ceea-4709-9d2e-e2ccab0dd827.jpeg';

const PmdPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Live in Desa Mitra',
      date: '2025',
      department: 'Pengabdian Masyarakat Desa',
      imageUrl: galeri1,
      description: 'Program pengenalan dengan dunia pengabdian dan adaptasi dengan karakteristik desa mitra',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Kegiatan Pengabdian Desa',
      date: '2025',
      department: 'Pengabdian Masyarakat Desa',
      imageUrl: galeri2,
      description: 'Dokumentasi kegiatan pengabdian kepada masyarakat desa dengan mengedepankan kebersamaan',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Pemberdayaan Masyarakat Desa',
      date: '2025',
      department: 'Pengabdian Masyarakat Desa',
      imageUrl: galeri3,
      description: 'Program pemberdayaan dan pengembangan potensi masyarakat desa untuk keberlanjutan',
      type: "KEGIATAN",
    },
    {
      id: "4",
      title: 'Gemilang Desa - Kongres Abdi Desa',
      date: '2025',
      department: 'Pengabdian Masyarakat Desa',
      imageUrl: galeri4,
      description: 'Kongres Abdi Desa dengan ajang kompetisi skala nasional, expo, dan seminar pengabdian',
      type: "KEGIATAN",
    },
    {
      id: "5",
      title: 'Gemilang Desa - Gebyar Desa',
      date: '2025',
      department: 'Pengabdian Masyarakat Desa',
      imageUrl: galeri5,
      description: 'Apresiasi kesenian dan kebudayaan untuk memperkenalkan dan melestarikan budaya desa',
      type: "KEGIATAN",
    },
    {
      id: "6",
      title: 'Edukasi Masyarakat Desa',
      date: '2025',
      department: 'Pengabdian Masyarakat Desa',
      imageUrl: galeri6,
      description: 'Program edukasi dan pembelajaran untuk meningkatkan kapasitas masyarakat desa',
      type: "KEGIATAN",
    },
    {
      id: "7",
      title: 'Dokumentasi Kegiatan PMD',
      date: '2025',
      department: 'Pengabdian Masyarakat Desa',
      imageUrl: galeri7,
      description: 'Dokumentasi berbagai kegiatan pengabdian dan pemberdayaan masyarakat desa',
      type: "KEGIATAN",
    },
    {
      id: "8",
      title: 'Kolaborasi dengan Desa Mitra',
      date: '2025',
      department: 'Pengabdian Masyarakat Desa',
      imageUrl: galeri8,
      description: 'Kegiatan kolaboratif dengan desa mitra untuk pembangunan dan pengembangan berkelanjutan',
      type: "KEGIATAN",
    },
    {
      id: "9",
      title: 'Program Pembelajaran Desa',
      date: '2025',
      department: 'Pengabdian Masyarakat Desa',
      imageUrl: galeri9,
      description: 'Wadah pembelajaran dan pengabdian kepada masyarakat desa dengan fokus keberlanjutan',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Live in Desa Mitra',
      imageUrl: liveInDesaMitraImg,
      description: 'Live in Desa adalah program kerja yang menekankan pengenalan dengan dunia pengabdian dan dengan desa mitra terkait agar abdi desa dapat beradaptasi dan memahami karakteristik desa.',
      date: '',
    },
    {
      title: 'Gemilang Desa',
      imageUrl: gemilangDesaImg,
      description: 'Merupakan rangkaian program pengenalan isu desa kepada generasi muda dan khalayak lebih luas melalui Kongres Abdi Desa dan Gebyar Desa. Kongres Abdi Desa adalah sebuah agenda untuk mengeksplorasi pengabdian, pembangunan, dan pengembangan desa melalui ajang kompetisi skala nasional, expo, dan seminar yang bisa diikuti oleh berbagai kelompok masyarakat. Sedangkan Gebyar Desa merupakan bentuk apresiasi kesenian dan kebudayaan sebagai upaya untuk memperkenalkan kebudayaan kepada generasi muda untuk melestarikan kebudayaan.',
      date: '',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Pengabdian Masyarakat Desa"
        description="Departemen yang memberikan wadah pembelajaran dan pengabdian kepada masyarakat khususnya desa dengan mengedepankan kebersamaan untuk keberlanjutan."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default PmdPage;
