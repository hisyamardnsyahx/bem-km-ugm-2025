import bemkmLogo from '../../../assets/img/bemkm25-logo.svg';
import heroImage from '../../../assets/img/departemen/medinfo/galeri/DSC09571.JPG?url';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import GallerySection from '../../../components/departement/GaleriSection';

// Import gallery images
import galeri1 from '../../../assets/img/departemen/medinfo/galeri/DSC09571.JPG?url';
import galeri2 from '../../../assets/img/departemen/medinfo/galeri/DSC09574.JPG?url';
import galeri3 from '../../../assets/img/departemen/medinfo/galeri/DSC09634.JPG?url';
import galeri4 from '../../../assets/img/departemen/medinfo/galeri/DSC09663.JPG?url';
import galeri5 from '../../../assets/img/departemen/medinfo/galeri/DSC09670.JPG?url';
import galeri6 from '../../../assets/img/departemen/medinfo/galeri/DSC09675.JPG?url';
import galeri7 from '../../../assets/img/departemen/medinfo/galeri/DSC09676.JPG?url';
import galeri8 from '../../../assets/img/departemen/medinfo/galeri/DSC09680.JPG?url';
import galeri9 from '../../../assets/img/departemen/medinfo/galeri/DSC09681.JPG?url';

const MedinfoPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Kegiatan Biro Media dan Informasi',
      date: '2025',
      department: 'Biro Media dan Informasi',
      imageUrl: galeri1,
      description: 'Dokumentasi kegiatan dan program kerja Biro Media dan Informasi BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Kegiatan Biro Media dan Informasi',
      date: '2025',
      department: 'Biro Media dan Informasi',
      imageUrl: galeri2,
      description: 'Dokumentasi kegiatan dan program kerja Biro Media dan Informasi BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Kegiatan Biro Media dan Informasi',
      date: '2025',
      department: 'Biro Media dan Informasi',
      imageUrl: galeri3,
      description: 'Dokumentasi kegiatan dan program kerja Biro Media dan Informasi BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "4",
      title: 'Kegiatan Biro Media dan Informasi',
      date: '2025',
      department: 'Biro Media dan Informasi',
      imageUrl: galeri4,
      description: 'Dokumentasi kegiatan dan program kerja Biro Media dan Informasi BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "5",
      title: 'Kegiatan Biro Media dan Informasi',
      date: '2025',
      department: 'Biro Media dan Informasi',
      imageUrl: galeri5,
      description: 'Dokumentasi kegiatan dan program kerja Biro Media dan Informasi BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "6",
      title: 'Kegiatan Biro Media dan Informasi',
      date: '2025',
      department: 'Biro Media dan Informasi',
      imageUrl: galeri6,
      description: 'Dokumentasi kegiatan dan program kerja Biro Media dan Informasi BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "7",
      title: 'Kegiatan Biro Media dan Informasi',
      date: '2025',
      department: 'Biro Media dan Informasi',
      imageUrl: galeri7,
      description: 'Dokumentasi kegiatan dan program kerja Biro Media dan Informasi BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "8",
      title: 'Kegiatan Biro Media dan Informasi',
      date: '2025',
      department: 'Biro Media dan Informasi',
      imageUrl: galeri8,
      description: 'Dokumentasi kegiatan dan program kerja Biro Media dan Informasi BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "9",
      title: 'Kegiatan Biro Media dan Informasi',
      date: '2025',
      department: 'Biro Media dan Informasi',
      imageUrl: galeri9,
      description: 'Dokumentasi kegiatan dan program kerja Biro Media dan Informasi BEM KM UGM',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Graphic Standard Manual',
      imageUrl: bemkmLogo,
      description: 'Membuat graphic standard manual untuk style branding BEM KM UGM',
      date: '',
    },
    {
      title: 'School of Medinfo',
      imageUrl: bemkmLogo,
      description: 'Memperkenalkan seputar Standard Operational Procedure publikasi dan Graphic Standard Manual Medinfo ke seluruh media BEM KM',
      date: '',
    },
    {
      title: 'On This Day',
      imageUrl: bemkmLogo,
      description: 'Membuat postingan untuk memperingati hari besar nasional dan internasional di story IG BEM KM UGM.',
      date: '',
    },
    {
      title: 'Upgrading Medinfo',
      imageUrl: bemkmLogo,
      description: 'Melakukan pelatihan staff internal medinfo',
      date: '',
    },
    {
      title: 'Dailygama',
      imageUrl: bemkmLogo,
      description: 'Konten up to date di tiktok BEM KM UGM',
      date: '',
    },
    {
      title: 'Regenerasi',
      imageUrl: bemkmLogo,
      description: 'Menyiapkan Open Recruitment (Penugasan, QnA, dll)',
      date: '',
    },
    {
      title: 'Medinfo 101',
      imageUrl: bemkmLogo,
      description: 'Postingan seputar tips & trik / tutorial yang berhubungan dengan media.',
      date: '',
    },
    {
      title: 'SOP',
      imageUrl: bemkmLogo,
      description: 'Membuat Standard Operational Procedure untuk pemesanan formulir publikasi dan formulir tolong kami untuk publikasi konten di media sosial BEM KM UGM.',
      date: '',
    },
    {
      title: 'Workspace',
      imageUrl: bemkmLogo,
      description: 'Memberikan dan membuat akses tempat kerja digital seperti figma dan gdrive dsb.',
      date: '',
    },
    {
      title: 'Foto Kabinet',
      imageUrl: bemkmLogo,
      description: 'Melakukan pemotretan untuk kabinet baru',
      date: '',
    },
    {
      title: 'Kalender Publikasi',
      imageUrl: bemkmLogo,
      description: 'Kalender menggunakan google calender untuk memesan tanggal publikasi konten di media sosial BEM KM UGM.',
      date: '',
    },
    {
      title: 'TolongKami',
      imageUrl: bemkmLogo,
      description: 'Formulir untuk meminta bantuan staff media dan informasi membuatkan konten.',
      date: '',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Biro Media dan Informasi"
        description="Mengelola media, informasi, dan komunikasi BEM KM UGM untuk memastikan penyebaran informasi yang efektif dan transparan. Biro Media dan Informasi bertugas memastikan penyebaran informasi yang fresh, engagement based dan memenuhi indikator brand image (strengthness, uniqueness, dan favorable)."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default MedinfoPage;