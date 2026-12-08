import heroImage from '../../../assets/img/departemen/kesmen/galeri/Kesmen_1.jpg';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import GallerySection from '../../../components/departement/GaleriSection';

// Import proker images
import groupKonselingImg from '../../../assets/img/departemen/kesmen/proker/group_konseling.jpg';
import kantinKesmenImg from '../../../assets/img/departemen/kesmen/proker/KANTIN_KESMEN.jpg';
import img0292 from '../../../assets/img/departemen/kesmen/proker/IMG_0292.JPG?url';
import img2085 from '../../../assets/img/departemen/kesmen/proker/IMG_2085.JPG?url';
import img3039 from '../../../assets/img/departemen/kesmen/proker/IMG_3039.HEIC?url';
import screenshot313 from '../../../assets/img/departemen/kesmen/proker/Screenshot_313.png';
import screenshot314 from '../../../assets/img/departemen/kesmen/proker/Screenshot_314.png';
import screenshot320 from '../../../assets/img/departemen/kesmen/proker/Screenshot_320.png';
import whatsapp1 from '../../../assets/img/departemen/kesmen/proker/WhatsAppImage2025-06-21at16.08.12_fbca4553.jpg';
import whatsapp2 from '../../../assets/img/departemen/kesmen/proker/WhatsAppImage2025-06-22at16.50.35_038c12a6.jpg';

// Import gallery images
import galeri1 from '../../../assets/img/departemen/kesmen/galeri/Kesmen_1.jpg';
import galeri2 from '../../../assets/img/departemen/kesmen/galeri/Kesmen_2.jpg';
import galeri3 from '../../../assets/img/departemen/kesmen/galeri/Kesmen_4.jpg';
import galeri4 from '../../../assets/img/departemen/kesmen/galeri/Kesmen_5.jpg';
import galeri5 from '../../../assets/img/departemen/kesmen/galeri/Kesmen_6.jpg';
import galeri6 from '../../../assets/img/departemen/kesmen/galeri/Kesmen_7.jpg';
import galeri7 from '../../../assets/img/departemen/kesmen/galeri/Kesmen_8.jpg';

const KesmenPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Berbagi Rasa - Perayaan Hari Kesehatan Mental Sedunia',
      date: '2025',
      department: 'Kesehatan Mental',
      imageUrl: galeri1,
      description: 'Program edukatif kesehatan mental dengan berbagai mekanisme koping untuk mahasiswa UGM',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Sesama Bercerita - Peer Counseling',
      date: '2025',
      department: 'Kesehatan Mental',
      imageUrl: galeri2,
      description: 'Program untuk mewadahi cerita mahasiswa yang dilayani oleh teman sebaya terlatih',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Duta Kesehatan Mental 2025',
      date: '2025',
      department: 'Kesehatan Mental',
      imageUrl: galeri3,
      description: 'Pemilihan Duta Kesehatan Mental sebagai mental health ambassador untuk meningkatkan awareness',
      type: "KEGIATAN",
    },
    {
      id: "4",
      title: 'Kanal Aduan - Layanan Psikologis Online',
      date: '2025',
      department: 'Kesehatan Mental',
      imageUrl: galeri4,
      description: 'Jembatan antara mahasiswa dan universitas melalui layanan psikologis online profesional',
      type: "KEGIATAN",
    },
    {
      id: "5",
      title: 'Upgrading Internal Kesehatan Mental',
      date: '2025',
      department: 'Kesehatan Mental',
      imageUrl: galeri5,
      description: 'Pelatihan anggota sebagai first aider dan menumbuhkan awareness kesehatan mental',
      type: "KEGIATAN",
    },
    {
      id: "6",
      title: 'Sinergi Jiwa - Komunitas Kesehatan Mental',
      date: '2025',
      department: 'Kesehatan Mental',
      imageUrl: galeri6,
      description: 'Inklusifitas dalam mengawal isu kesehatan mental melalui komunitas organ kesehatan mental UGM',
      type: "KEGIATAN",
    },
    {
      id: "7",
      title: 'Kajian Rutin (KANTIN) Kesmen',
      date: '2025',
      department: 'Kesehatan Mental',
      imageUrl: galeri7,
      description: 'Program psikoedukasi melalui kajian rutin dan konten sosial media tentang kesehatan mental',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Berbagi Rasa',
      imageUrl: img0292,
      description: 'Menjadi sebuah program edukatif kesehatan mental terkait berbagai macam mekanisme koping yang dapat diterapkan oleh mahasiswa UGM untuk menghadapi kesehariannya dan sekaligus merayakan hari kesehatan mental sedunia.',
      date: '',
    },
    {
      title: 'Sesama Bercerita',
      imageUrl: groupKonselingImg,
      description: 'Menjadi sebuah program baru untuk mewadahi cerita dari mahasiswa yang akan dilayani oleh teman sebayanya. Teman sebaya (peer counselor) telah dilatih beberapa kali untuk memastikan ruang aman dan nyaman bagi mahasiswa UGM.',
      date: '',
    },
    {
      title: 'Duta Kesehatan Mental',
      imageUrl: img2085,
      description: 'Pemilihan Duta Kesehatan Mental 2025 menjadi awal dari lahirnya para mentalhealth ambassador yang mengedukasikan, menerapkan, serta menjadikan awareness terhadap kesehatan mental ruang lingkup Universitas Gadjah Mada meningkat.',
      date: '',
    },
    {
      title: 'Kanal Aduan',
      imageUrl: screenshot313,
      description: 'Kanal Aduan menjadi jembatan antara mahasiswa dan pihak universitas dalam bentuk layanan psikologis secara online oleh para admin yang telah terlatih sebelumnya sehingga menjamin profesionalitasnya. Pelayanan yang dihadirkan pada Kanal Aduan Departemen Kesehatan Mental 2025 telah disesuaikan oleh konsepsi penggolongan kasus mulai dari ringan, sedang, hingga berat.',
      date: '',
    },
    {
      title: 'Upgrading Internal',
      imageUrl: img3039,
      description: 'Upgrading internal menjadi pondasi dasar yang kuat dan menumbuhkan awareness anggota terhadap kesehatan mental untuk mendukung visi-misi Departemen Kesehatan Mental 2025. Upgrading internal dirancang berjumlah tiga kali untuk menunjang setiap unsur dalam Departemen Kesehatan Mental 2025 sebagai penolong pertama(first aider) yang mengenali dirinya sendiri sebagai manusia utuh dan seorang pemimpin bagi sekitarnya.',
      date: '',
    },
    {
      title: 'Jaring Aspirasi',
      imageUrl: screenshot314,
      description: 'Jaring Aspirasi menjadi wadah untuk menampung kondisi pelayanan kesehatan mental di UGM dengan cara wawancara secara objektif, berbasis data, dan tetap memerhatikan consent dari narasumber baik pihak HPU fakultas maupun mahasiswa di salah satu fakultas tersebut.',
      date: '',
    },
    {
      title: 'Sinergi Jiwa',
      imageUrl: whatsapp1,
      description: 'Sinergi Jiwa menjadi bentuk inklusifitas dalam mengawal isu kesehatan mental bagi mahasiswa/i UGM. Sebagai sebuah komunitas yang di dalamnya terdapat berbagai organ kesehatan mental di tingkat fakultas/sekolah hingga universitas menjadikan gerakan kepedulian terhadap permasalahan ini teradvokasikan kepada stakeholder yang bertanggungjawab di lingkup UGM dengan baik dan konkret.',
      date: '',
    },
    {
      title: 'Kajian Rutin(KANTIN) Kesmen',
      imageUrl: kantinKesmenImg,
      description: 'Kajian Rutin Kesehatan Mental menjadi program yang menggali suatu permasalahan relevan berdasarkan riset objektif dan cara pandang psikologis untuk di share dalam bentuk feeds, instagram story, maupun video reels sebagai bentuk psikoedukasi melalui sosial media Departemen Kesehatan Mental 2025.',
      date: '',
    },
    {
      title: 'Layar Kesmen',
      imageUrl: screenshot320,
      description: 'Layar Kesehatan Mental sebagai sebuah program kerja yang menjadi bentuk transparansi beberapa hal seperti penilaian antar sesama anggota dan pelaporan keuangan dalam internal Departemen Kesehatan Mental 2025 di setiap bulannya. Layar Kesmen menjadi bentuk penerapan nilai-nilai dasar departemen yang menjunjung transparansi dari anggota, oleh anggota, dan untuk anggota.',
      date: '',
    },
    {
      title: 'Jeki+Surat Cinta',
      imageUrl: whatsapp2,
      description: 'Jeki+Surat Cinta menjadi sebuah program kerja yang mengapresiasi hasil kinerja setiap anggota Departemen Kesehatan Mental 2025 dalam rapor penilaian dengan desain kreatif.',
      date: '',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Kesehatan Mental"
        description="Departemen Kesehatan Mental merupakan departemen yang menjadikan awareness terhadap kesehatan mental tumbuh subur dalam lingkup Universitas Gadjah Mada. Kesehatan mental selayaknya diusahakan sebagai ruang inklusif dalam sinergi jiwa dengan dampak yang luas, mengadvokasikan isu ini untuk menyuarakan pentingnya kesehatan mental di UGM, serta sebagai jembatan untuk teman-teman mahasiswa/i agar dapat keluar dari titik terendahnya."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default KesmenPage;
