import heroImage from '../../../assets/img/departemen/sosmas/galeri/WEDAY_2.jpg';
import DepartmentHero from '../../../components/departement/DepartementHero';
import GallerySection from '../../../components/departement/GaleriSection';
import WorkProgramSection from '../../../components/departement/WorkProgram';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';

// Import proker images
import sosmascampImg from '../../../assets/img/departemen/sosmas/proker/Sosmascamp.jpg';
import worldEnvironmentDayImg from '../../../assets/img/departemen/sosmas/proker/World Environment Day.png';
import pekanAnakBergembiraImg from '../../../assets/img/departemen/sosmas/proker/Pekan Anak Bergembira_.jpg';
import gadjahMadaPeduliBencanaImg from '../../../assets/img/departemen/sosmas/proker/Gadjah Mada Peduli Bencana.jpg';
import gadjahMadaMenginspirasiImg from '../../../assets/img/departemen/sosmas/proker/Gadjah Mada Menginspirasi.jpg';
import sekolahAlamImg from '../../../assets/img/departemen/sosmas/proker/Sekolah Alam.jpg';
import rumahMengajarImg from '../../../assets/img/departemen/sosmas/proker/Rumah Mengajar.jpg';

// Import gallery images
import galeri1 from '../../../assets/img/departemen/sosmas/galeri/GM_2.jpg';
import galeri2 from '../../../assets/img/departemen/sosmas/galeri/GM_3.JPG?url';
import galeri3 from '../../../assets/img/departemen/sosmas/galeri/GPB_1.jpeg';
import galeri4 from '../../../assets/img/departemen/sosmas/galeri/PAB_1.jpg';
import galeri5 from '../../../assets/img/departemen/sosmas/galeri/PAB_2.jpg';
import galeri6 from '../../../assets/img/departemen/sosmas/galeri/PAB_3.jpg';
import galeri7 from '../../../assets/img/departemen/sosmas/galeri/Rumjar_1.jpeg';
import galeri8 from '../../../assets/img/departemen/sosmas/galeri/Rumjar_2.jpeg';
import galeri9 from '../../../assets/img/departemen/sosmas/galeri/SekolahAlam_1.jpg';
import galeri10 from '../../../assets/img/departemen/sosmas/galeri/SekolahAlam_2.jpg';
import galeri11 from '../../../assets/img/departemen/sosmas/galeri/SekolahAlam_3.jpg';
import galeri12 from '../../../assets/img/departemen/sosmas/galeri/sosmascamp_1.JPG?url';
import galeri13 from '../../../assets/img/departemen/sosmas/galeri/sosmascamp_2.JPG?url';
import galeri14 from '../../../assets/img/departemen/sosmas/galeri/sosmascamp_3.jpg';
import galeri15 from '../../../assets/img/departemen/sosmas/galeri/WEDAY_1.JPG?url';
import galeri16 from '../../../assets/img/departemen/sosmas/galeri/WEDAY_2.jpg';
import galeri17 from '../../../assets/img/departemen/sosmas/galeri/WEDAY_3.png';

const SosmasPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Gadjah Mada Menginspirasi',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri1,
      description: 'Gerakan mengajar untuk membangun karakter dan kreativitas anak-anak melalui pembelajaran formal di Sekolah Dasar',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Gadjah Mada Menginspirasi',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri2,
      description: 'Program pengajaran dan pembangunan karakter untuk anak-anak SD melalui kurikulum yang dirancang khusus',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Gadjah Mada Peduli Bencana',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri3,
      description: 'Program kolaboratif penggalangan dana kebencanaan yang melibatkan berbagai lembaga kemahasiswaan UGM',
      type: "KEGIATAN",
    },
    {
      id: "4",
      title: 'Pekan Anak Bergembira',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri4,
      description: 'Program untuk memberikan paket pemenuhan gizi dan pemeriksaan kesehatan gratis untuk anak-anak',
      type: "KEGIATAN",
    },
    {
      id: "5",
      title: 'Pekan Anak Bergembira',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri5,
      description: 'Kegiatan edukasi kesehatan dan pemeriksaan gigi gratis untuk anak-anak daerah terluar Yogyakarta',
      type: "KEGIATAN",
    },
    {
      id: "6",
      title: 'Pekan Anak Bergembira',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri6,
      description: 'Program akhir pekan yang menyenangkan dengan kegiatan edukatif dan bantuan untuk yatim piatu',
      type: "KEGIATAN",
    },
    {
      id: "7",
      title: 'Rumah Mengajar',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri7,
      description: 'Forum komunikasi dan kolaborasi antar gerakan mengajar di UGM untuk sinergi pembelajaran',
      type: "KEGIATAN",
    },
    {
      id: "8",
      title: 'Rumah Mengajar',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri8,
      description: 'Program upgrading dan teacher training dengan fokus pembelajaran poin SDGs',
      type: "KEGIATAN",
    },
    {
      id: "9",
      title: 'Sekolah Alam',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri9,
      description: 'Pembelajaran luar sekolah untuk anak-anak TK dan SD dari empat dusun terpilih',
      type: "KEGIATAN",
    },
    {
      id: "10",
      title: 'Sekolah Alam',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri10,
      description: 'Program 16 agenda berkurikulum untuk meringankan beban akademik anak-anak melalui konsep alam',
      type: "KEGIATAN",
    },
    {
      id: "11",
      title: 'Sekolah Alam',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri11,
      description: 'Kegiatan pembelajaran informal dengan pengajar mahasiswa UGM yang telah terlatih',
      type: "KEGIATAN",
    },
    {
      id: "12",
      title: 'Sosmascamp',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri12,
      description: 'Program sosial berkemah dua hari satu malam untuk menumbuhkan jiwa kerelawanan dan kepedulian sosial',
      type: "KEGIATAN",
    },
    {
      id: "13",
      title: 'Sosmascamp',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri13,
      description: 'Kegiatan kolaboratif dan pembelajaran langsung bersama masyarakat desa sasaran',
      type: "KEGIATAN",
    },
    {
      id: "14",
      title: 'Sosmascamp',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri14,
      description: 'Program untuk mempromosikan desa sasaran melalui interaksi dan pembelajaran bersama masyarakat',
      type: "KEGIATAN",
    },
    {
      id: "15",
      title: 'World Environment Day',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri15,
      description: 'Perayaan Hari Lingkungan Hidup Sedunia dengan Kelas Iklim dan Workshop lingkungan',
      type: "KEGIATAN",
    },
    {
      id: "16",
      title: 'World Environment Day',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri16,
      description: 'Action of Climate dan Project Competition dengan mitra profesional bidang lingkungan',
      type: "KEGIATAN",
    },
    {
      id: "17",
      title: 'World Environment Day',
      date: '2025',
      department: 'Sosial Masyarakat',
      imageUrl: galeri17,
      description: 'Program edukasi konservasi dan inovasi lingkungan untuk meningkatkan kesadaran masyarakat',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Sosmascamp',
      imageUrl: sosmascampImg,
      description: 'Merupakan program sosial yang dikemas dalam agenda berkemah dua hari satu malam yang penuh kolaborasi serta padat materi. Program ini bertujuan menumbuhkan jiwa kerelawanan dan kepedulian sosial peserta, sekaligus mempromosikan desa sasaran melalui interaksi dan pembelajaran langsung bersama masyarakat.',
      date: '',
    },
    {
      title: 'World Environment Day',
      imageUrl: worldEnvironmentDayImg,
      description: 'Diselenggarakan untuk merayakan Hari Lingkungan Hidup Sedunia dengan memberi ruang aksi bagi masyarakat dalam mempelajari berbagai isu, konservasi, dan inovasi lingkungan yang tengah berkembang melalui agenda Kelas Iklim, Workshop, Action of Climate, dan Project Competition pada momentum yang dibersamai dengan beragam mitra profesional di bidangnya.',
      date: '',
    },
    {
      title: 'Pekan Anak Bergembira',
      imageUrl: pekanAnakBergembiraImg,
      description: 'Bertujuan memberi kesempatan anak-anak daerah terluar di Yogyakarta untuk mendapat paket pemenuhan gizi, pemeriksaan gigi dan kesehatan gratis, serta donasi kepada yatim piatu, disertai edukasi kesehatan. Program ini bekerja sama dengan yayasan dan rumah sakit demi menyelenggarakan program akhir pekan (selama dua hari) yang menyenangkan dan bermanfaat.',
      date: '',
    },
    {
      title: 'Gadjah Mada Peduli Bencana',
      imageUrl: gadjahMadaPeduliBencanaImg,
      description: 'Gadjah Mada Peduli Bencana merupakan program kolaboratif penggalangan dana kebencanaan yang diinisiasi oleh lembaga-lembaga kemahasiswaan Universitas Gadjah Mada (saat ini 10 BEM Fakultas telah bekerja sama). Program ini bertujuan membangun sistem donasi yang sinergis dan transparan, serta menciptakan mekanisme yang tertata dan berkelanjutan guna memaksimalkan dampak bantuan bagi penerima manfaat.',
      date: '',
    },
    {
      title: 'Gadjah Mada Menginspirasi',
      imageUrl: gadjahMadaMenginspirasiImg,
      description: 'Merupakan gerakan mengajar yang berfokus pada pembangunan karakter, kreativitas, dan nilai-nilai positif kepada anak-anak melalui gerakan mengajar formal di Sekolah Dasar yang bekerja sama mulai dari kelas 1 hingga 6 sebanyak 16 agenda berkurikulum dalam satu tahun. Para pengajar berasal dari hasil seleksi mahasiswa UGM yang melalui proses training dan upgrading.',
      date: '',
    },
    {
      title: 'Sekolah Alam',
      imageUrl: sekolahAlamImg,
      description: 'Pengajaran dalam Sekolah Alam bertujuan membantu anak-anak usia Taman Kanak-kanak dan Sekolah Dasar melalui pembelajaran luar sekolah (informal) dari empat dusun terpilih untuk difasilitasi sebanyak 16 agenda berkurikulum guna meringankan beban akademik anak-anak. Sekolah alam dikonsep sesuai namanya bersama pengajar hasil seleksi mahasiswa UGM yang telah terlatih.',
      date: '',
    },
    {
      title: 'Rumah Mengajar',
      imageUrl: rumahMengajarImg,
      description: 'Merupakan forum komunikasi dan kolaborasi antar gerakan mengajar di UGM untuk bersinergi bersama sehingga tercapai peningkatan kualitas volunteer setelah pelaksanaan upgrading, teacher training, dan sharing session dalam fokus pembelajaran poin SDGs untuk diaplikasikan.',
      date: '',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Sosial Masyarakat"
        description="Sosial Masyarakat adalah departemen di bawah Bidang Kemasyarakatan yang berfokus pada gerakan penyejahteraan dengan tujuan membantu menjawab kebutuhan masyarakat melalui kolaborasi dalam berbagai aspek kehidupan sosial."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default SosmasPage;
