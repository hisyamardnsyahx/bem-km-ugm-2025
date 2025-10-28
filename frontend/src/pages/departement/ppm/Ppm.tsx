import heroImage from '../../../assets/img/departemen/ppm/galeri/IMG_5091.jpg';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import GallerySection from '../../../components/departement/GaleriSection';

// Import proker images
import sekolahPersonaliaImg from '../../../assets/img/departemen/ppm/proker/Sekolah Personalia.jpg';
import tinjauLangsungImg from '../../../assets/img/departemen/ppm/proker/Tinjau Langsung.jpg';

// Import gallery images (skipping .HEIC files as they're not web-compatible)
import galeri1 from '../../../assets/img/departemen/ppm/galeri/IMG_5091.jpg';
import galeri2 from '../../../assets/img/departemen/ppm/galeri/JKT08097.JPG?url';
import galeri3 from '../../../assets/img/departemen/ppm/galeri/JKT08129.JPG?url';
import galeri4 from '../../../assets/img/departemen/ppm/galeri/JKT08146.JPG?url';
import galeri5 from '../../../assets/img/departemen/ppm/galeri/JKT08147.JPG?url';
import galeri6 from '../../../assets/img/departemen/ppm/galeri/JKT08150.JPG?url';
import galeri7 from '../../../assets/img/departemen/ppm/galeri/JKT08172.JPG?url';
import galeri8 from '../../../assets/img/departemen/ppm/galeri/JKT08194.JPG?url';

const PPMPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Kegiatan Biro Pengendali dan Penjamin Mutu',
      date: '2025',
      department: 'Pengendali dan Penjamin Mutu',
      imageUrl: galeri1,
      description: 'Dokumentasi kegiatan dan program kerja Biro Pengendali dan Penjamin Mutu BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Kegiatan Biro Pengendali dan Penjamin Mutu',
      date: '2025',
      department: 'Pengendali dan Penjamin Mutu',
      imageUrl: galeri2,
      description: 'Dokumentasi kegiatan dan program kerja Biro Pengendali dan Penjamin Mutu BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Kegiatan Biro Pengendali dan Penjamin Mutu',
      date: '2025',
      department: 'Pengendali dan Penjamin Mutu',
      imageUrl: galeri3,
      description: 'Dokumentasi kegiatan dan program kerja Biro Pengendali dan Penjamin Mutu BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "4",
      title: 'Kegiatan Biro Pengendali dan Penjamin Mutu',
      date: '2025',
      department: 'Pengendali dan Penjamin Mutu',
      imageUrl: galeri4,
      description: 'Dokumentasi kegiatan dan program kerja Biro Pengendali dan Penjamin Mutu BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "5",
      title: 'Kegiatan Biro Pengendali dan Penjamin Mutu',
      date: '2025',
      department: 'Pengendali dan Penjamin Mutu',
      imageUrl: galeri5,
      description: 'Dokumentasi kegiatan dan program kerja Biro Pengendali dan Penjamin Mutu BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "6",
      title: 'Kegiatan Biro Pengendali dan Penjamin Mutu',
      date: '2025',
      department: 'Pengendali dan Penjamin Mutu',
      imageUrl: galeri6,
      description: 'Dokumentasi kegiatan dan program kerja Biro Pengendali dan Penjamin Mutu BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "7",
      title: 'Kegiatan Biro Pengendali dan Penjamin Mutu',
      date: '2025',
      department: 'Pengendali dan Penjamin Mutu',
      imageUrl: galeri7,
      description: 'Dokumentasi kegiatan dan program kerja Biro Pengendali dan Penjamin Mutu BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "8",
      title: 'Kegiatan Biro Pengendali dan Penjamin Mutu',
      date: '2025',
      department: 'Pengendali dan Penjamin Mutu',
      imageUrl: galeri8,
      description: 'Dokumentasi kegiatan dan program kerja Biro Pengendali dan Penjamin Mutu BEM KM UGM',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Sekolah Personalia',
      imageUrl: sekolahPersonaliaImg,
      description: "Sekolah Personalia sebagai wadah bagi staf Personalia dari seluruh Biro/Departemen BEM KM UGM untuk memberikan penjelasan mengenai fungsi teknis personalia yang telah ditetapkan dalam SOP. Sekolah Personalia kali ini bertemakan 'From Growth to Greatness' sebagai bentuk pengenalan awal dan panduan teknis program kerja yang akan dijalani oleh personalia ke depannya, termasuk upgrading, monitoring, awarding, serta pengaturan SOP keanggotaan seperti rekomput (pengunduran diri dan pemutihan staf).",
      date: '25 Mei 2025',
    },
    {
      title: 'Tinjau Langsung',
      imageUrl: tinjauLangsungImg,
      description: 'program kerja baru untuk memaksimalkan fungsi pengawasan dan membantu setiap biro/departemen dalam memaksimalkan peran aktif staf masing-masing Biro/Departemen dengan melakukan peninjauan langsung dan pendampingan program kerja yang dilakukan oleh Biro PPM guna mempertahankan dan meningkatkan mutu BEM KM UGM 2025.',
      date: 'Juni-Desember 2025',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Pengendali dan Penjamin Mutu"
        description="Biro yang bertanggung jawab menjamin dan meningkatkan mutu internal BEM KM UGM melalui monitoring, pengawasan, dan penyelesaian permasalahan yang dihadapi oleh setiap biro/departemen, serta mengevaluasi kinerja staf BEM KM UGM berdasarkan SOP (Standart Operating Procedure) yang telah ditentukan"
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default PPMPage;
