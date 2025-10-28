import bemkmLogo from '../../../assets/img/bemkm25-logo.svg';
import heroImage from '../../../assets/img/departemen/psdm/galeri/Action .jpg';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import GallerySection from '../../../components/departement/GaleriSection';

// Import gallery images (using placeholders since no Ajarmas specific images available)
import galeri1 from '../../../assets/img/departemen/sosmas/galeri/GM_2.jpg';
import galeri2 from '../../../assets/img/departemen/sosmas/galeri/PAB_1.jpg';
import galeri3 from '../../../assets/img/departemen/hublu/galeri/hublu 1.jpg';

const AjarmasPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Forum Jogja Kita',
      date: '2025',
      department: 'Advokasi dan Jejaring Masyarakat',
      imageUrl: galeri1,
      description: 'Dokumentasi Forum Jogja Kita yang mempertemukan kemitraan strategis dan masyarakat umum',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Gajahmada Advocacy',
      date: '2025',
      department: 'Advokasi dan Jejaring Masyarakat',
      imageUrl: galeri2,
      description: 'Dokumentasi kegiatan pengawalan isu regional melalui program Gajahmada Advocacy',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Srawung Kemitraan',
      date: '2025',
      department: 'Advokasi dan Jejaring Masyarakat',
      imageUrl: galeri3,
      description: 'Dokumentasi kunjungan kelembagaan kepada lembaga/komunitas di DIY',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Forum Jogja Kita',
      imageUrl: bemkmLogo,
      description: 'Forum Jogja Kita ialah wadah yang mempertemukan kemitraan strategis dan masyarakat umum untuk membahas kolaborasi pengawalan isu strategis. Forum ini akan dibungkus dengan festival dan konferensi yang akan dilakukan oleh masyarakat umum.',
      date: '',
    },
    {
      title: 'Gajahmada Advocacy',
      imageUrl: bemkmLogo,
      description: 'Program pengawalan isu regional yang dibungkus dengan berbagai rangkaian kegiatan di dalamnya, yaitu srawung komunitas, volunteering, dan public hearing.',
      date: '',
    },
    {
      title: 'Diskusi Advokasi (DIKSI)',
      imageUrl: bemkmLogo,
      description: 'Langkah pencerdasan publik terkait isu yang sedang dikawal dengan metode diskusi publik yang dibungkus secara menarik dan tidak terbatas pada seminar umum.',
      date: '',
    },
    {
      title: 'Srawung Kemitraan',
      imageUrl: bemkmLogo,
      description: 'Melakukan kunjungan kelembagaan baik secara formal maupun informal kepada lembaga/komunitas di DIY yang bergerak sesuai fokus isu strategis kabinet.',
      date: '',
    },
    {
      title: 'Jaring Pendapat',
      imageUrl: bemkmLogo,
      description: 'Melakukan jajak pendapat secara langsung kepada masyarakat terdampak sebagai langkah penggalangan opini publik.',
      date: '',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Advokasi dan Jejaring Masyarakat"
        description="Kementerian Advokasi dan Jejaring Masyarakat (Ajarmas) merupakan kementerian di bawah Kemenkoan Pergerakan BEM KM UGM yang berupaya menjadi penyambung aspirasi masyarakat dengan menjembatani antara kebutuhan masyarakat dengan stakeholder terkait. Kementerian Ajarmas berfokus pada isu regional di DIY yang bersifat baik strategis maupun insidental. Pengawalan isu Ajarmas berprinsip continue and sampling dan keduanya dioptimalkan melalui pemeliharan jaringan advokasi di skala DIY."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default AjarmasPage;
