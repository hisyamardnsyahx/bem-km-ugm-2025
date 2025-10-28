import bemkmLogo from '../../../assets/img/bemkm25-logo.svg';
import heroImage from '../../../assets/img/departemen/ekraf/galeri/IMG_2974.JPG?url';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import GallerySection from '../../../components/departement/GaleriSection';

// Import gallery images
import galeri1 from '../../../assets/img/departemen/ekraf/galeri/IMG_2974.JPG?url';
import galeri2 from '../../../assets/img/departemen/ekraf/galeri/IMG_2981.JPG?url';
import galeri3 from '../../../assets/img/departemen/ekraf/galeri/IMG-20250509-WA0034.jpg';

const EkrafPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Gama Expo - Business Competition',
      date: '2025',
      department: 'Ekonomi Kreatif',
      imageUrl: galeri1,
      description: 'Program Gama Expo dengan Business Case Competition dan networking untuk pelaku UMKM',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Forum Pertemuan Ekonomi Kreatif (FOPEK)',
      date: '2025',
      department: 'Ekonomi Kreatif',
      imageUrl: galeri2,
      description: 'Forum diskusi yang mempertemukan pelaku usaha mahasiswa dengan narasumber ekonomi kreatif',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Inkubasi Mahasiswa - Workshop Kewirausahaan',
      date: '2025',
      department: 'Ekonomi Kreatif',
      imageUrl: galeri3,
      description: 'Program pembinaan mahasiswa melalui workshop branding, pemasaran, dan manajemen bisnis',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Forum Pertemuan Ekonomi Kreatif',
      imageUrl: bemkmLogo,
      description: 'Forum Pertemuan Ekonomi Kreatif (FOPEK) merupakan program kerja yang bertujuan untuk memfasilitasi pengembangan ekosistem bisnis dan ekonomi kreatif di lingkungan Universitas Gadjah Mada. Kegiatan ini dirancang sebagai forum diskusi yang mempertemukan pelaku usaha dari kalangan mahasiswa, khususnya yang tergabung dalam Departemen Ekonomi Kreatif BEM KM UGM dan BEM fakultas, dengan narasumber dari bidang ekonomi kreatif yang juga merupakan pelaku usaha. Objektif utama dari FOPEK adalah membangun ruang kolaboratif yang mendorong pertukaran ide, pengalaman, serta potensi sinergi antarlembaga mahasiswa. Target kegiatan ini mencakup terjalinnya silaturahmi awal antara Ekraf BEM KM Universitas dengan Ekraf BEM fakultas, terbentuknya kerja sama lintas lembaga, dan terciptanya ruang diskusi produktif dalam pengembangan usaha mahasiswa. FOPEK akan dilaksanakan pada tanggal 28 Mei 2025, dan diharapkan menjadi langkah awal dalam membangun jejaring ekonomi kreatif yang kuat dan berkelanjutan di lingkungan kampus.',
      date: '28 Mei 2025',
    },
    {
      title: 'Kunjungan Cuan',
      imageUrl: bemkmLogo,
      description: 'Program kerja yang bertujuan untuk meningkatkan wawasan, keterampilan, dan jaringan mahasiswa dalam bidang ekonomi kreatif dan kewirausahaan melalui kunjungan ke pelaku usaha, industri kreatif, lembaga/instansi, serta startup yang telah berkembang. Program ini rencana akan dilaksanakan pada bulan Agustus 2025 ke salah satu instansi/pelaku industri.',
      date: 'Agustus 2025',
    },
    {
      title: 'Digital Cuan',
      imageUrl: 'https://www.instagram.com/p/C_nhrJByFu9/?igsh=YzQ5dWdqcWI3ZmJ3',
      description: 'Program kerja yang mempublikasikan konten terkait wawasan mendalam tentang ekonomi kreatif, startup, perusahaan, atau lembaga pemerintah serta membangun pemahaman yang lebih luas bagi semua kalangan. Program ini rencananya akan dilaksanakan pada bulan Agustus 2025.',
      date: 'Agustus 2025',
    },
    {
      title: 'ITS',
      imageUrl: 'https://www.instagram.com/p/DKt7mb9yjBW/?igsh=MWZlNXo3aGZva2xnaA==',
      description: 'IELTS Training & Scholarship Webinar 2025 adalah program pelatihan bahasa Inggris yang diinisiasi oleh Kementerian Ekonomi Kreatif BEM KM UGM. Peserta akan dibimbing langsung oleh tutor tersertifikasi untuk memahami strategi menjawab soal IELTS. Rangkaian acara akan ditutup dengan sesi inspiratif bersama awardee beasiswa luar negeri. Seluruh rangkaian berlangsung secara online dan terbuka untuk umum. Program ini akan dilaksanakan pada bulan Juli dan September 2025.',
      date: 'Juli & September 2025',
    },
    {
      title: 'Inkubasi Mahasiswa',
      imageUrl: bemkmLogo,
      description: 'Program kerja yang mewadahi mahasiswa untuk mendapatkan inkubasi dan pembinaan melalui workshop berkala yang membahas topik seperti branding, pemasaran, produksi, dan manajemen bisnis. Selain itu, mereka juga akan memperoleh mentoring dari wirausahawan sukses atau alumni berpengalaman untuk membantu menyusun strategi bisnis yang matang. Dalam tahap produksi, BEM akan merancang produk unggulan yang dapat dijual bersama, membuka peluang kolaborasi antar mahasiswa yang memiliki usaha. Hasil dari kolaborasi ini juga dapat dimanfaatkan untuk menambah kas BEM. Pada tahap pemasaran dan distribusi, BEM berperan sebagai penghubung antara mahasiswa sebagai penyedia produk dan target pasar, baik melalui stand, online marketplace, maupun fasilitasi akses tenant di event UGM atau kantin kampus. Selain itu, BEM juga akan menjalin kerja sama dengan komunitas, penyelenggara acara, dan instansi kampus untuk memperluas jangkauan distribusi produk mahasiswa.',
      date: '',
    },
    {
      title: 'Gama Expo',
      imageUrl: 'https://www.instagram.com/gamaexpo?igsh=OGQweHVwcnNiM2Y3',
      description: 'Program ini akan dilaksanakan selama dua hari pada bulan Oktober dan November 2025. Hari pertama Gama Expo akan diisi dengan rangkaian Final Business Case Competition (BCC) dan acara Welcome to Gama Expo. Kegiatan ini berfokus pada penyaringan finalis terbaik dari BCC serta memberikan pengalaman eksklusif kepada para peserta. Selain itu, hari pertama juga bertujuan untuk mempersiapkan mereka agar siap berjejaring dan mengikuti rangkaian acara utama di hari kedua. Pada hari kedua, sebagai puncak acara Gama Expo, akan diselenggarakan dua sesi talkshow yang membahas topik ekspor dan investasi, sesi pitching oleh pelaku UMKM, pertunjukan hiburan, serta kehadiran berbagai tenant. Acara ini dirancang sebagai wadah networking yang mempertemukan pebisnis, UMKM, calon investor, dan pelanggan potensial.',
      date: 'Oktober & November 2025',
    },
    {
      title: 'Elaborasi',
      imageUrl: bemkmLogo,
      description: 'Program kerja dengan tujuan untuk mempererat hubungan antara staf Ekraf dengan alumni KAGAMA, serta menyediakan kesempatan untuk berbagi pengalaman dan pengetahuan. Selain itu, program ini bertujuan untuk membangun jaringan relasi yang kuat, memberikan pembelajaran dari pengalaman alumni, dan memberikan wawasan baru yang bisa digunakan oleh staf Ekraf untuk berkembang baik secara pribadi maupun profesional. Rencana akan dilaksanakan pada bulan Oktober 2025.',
      date: 'Oktober 2025',
    },
    {
      title: 'ForGa',
      imageUrl: 'IMG_9293.HEIC',
      description: 'Program kerja berlangsung dengan kegiatan bonding dan upgrading yang dapat mempererat hubungan antara staf Ekraf, serta memberikan arahan relevan untuk pengembangan diri selama menjadi staf Ekraf. Program ini bertujuan untuk menciptakan hubungan yang lebih baik antar sesama staf, memperkuat kerja sama tim, dan memberikan kesempatan untuk belajar hal-hal baru yang dapat meningkatkan kinerja di masa depan. Rencana akan dilaksanakan pada bulan Mei dan Agustus 2025.',
      date: 'Mei & Agustus 2025',
    },
  ];
  
  return (
    <MainLayout>
      <DepartmentHero
        title="Ekonomi Kreatif"
        description="Departemen Ekonomi Kreatif memiliki peran strategis dalam menjaga stabilitas keuangan BEM KM UGM serta mendorong pengembangan jiwa kewirausahaan dan pemberdayaan mahasiswa menuju terciptanya inovasi dan usaha yang berkelanjutan."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default EkrafPage;
