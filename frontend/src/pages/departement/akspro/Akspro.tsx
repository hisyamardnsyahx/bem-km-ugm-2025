import bemkmLogo from '../../../assets/img/bemkm25-logo.svg';
import heroImage from '../../../assets/img/departemen/akspro/galeri/9e0b862b-3160-4ebc-85e1-2d0fc5a61c0c.jpg';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import GallerySection from '../../../components/departement/GaleriSection';

// Import gallery images
import galeri1 from '../../../assets/img/departemen/akspro/galeri/9e0b862b-3160-4ebc-85e1-2d0fc5a61c0c.jpg';
import galeri2 from '../../../assets/img/departemen/akspro/galeri/47a1e5e8-d38f-490e-a340-4ff700ed18a9.jpg';
import galeri3 from '../../../assets/img/departemen/akspro/galeri/866904ee-97ce-47d3-a4e5-1e49da4125cd.jpg';
import galeri4 from '../../../assets/img/departemen/akspro/galeri/a1337f79-7b82-49c0-979f-9a033f153744.jpg';

const AksproPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Sekolah Pergerakan Nasional',
      date: '2025',
      department: 'Aksi dan Propaganda',
      imageUrl: galeri1,
      description: 'Program pendidikan politik alternatif untuk membentuk kader mahasiswa dengan kesadaran kritis',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Safari May Day - Aksi Solidaritas Buruh',
      date: '2025',
      department: 'Aksi dan Propaganda',
      imageUrl: galeri2,
      description: 'Gerakan inklusif memperjuangkan keadilan sosial dan hak-hak buruh serta kelompok marginal',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Aksi Mahasiswa - Artikulasi Politik',
      date: '2025',
      department: 'Aksi dan Propaganda',
      imageUrl: galeri3,
      description: 'Manifestasi keberpihakan dan keberanian moral mahasiswa dalam menyuarakan kebenaran',
      type: "KEGIATAN",
    },
    {
      id: "4",
      title: 'Propaganda dan Mobilisasi Opini',
      date: '2025',
      department: 'Aksi dan Propaganda',
      imageUrl: galeri4,
      description: 'Komunikasi strategis untuk membentuk kesadaran kolektif dan memobilisasi opini publik',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Sekolah Pergerakan',
      imageUrl: bemkmLogo,
      description: 'Sekolah Pergerakan Nasional bertujuan untuk membentuk kader mahasiswa yang memiliki kesadaran kritis, keberanian moral, serta kemampuan taktis dalam membaca dan merespons dinamika sosial-politik nasional. Program ini dirancang sebagai ruang pendidikan politik alternatif, guna memperkuat basis intelektual dan praksis gerakan mahasiswa lintas kampus di Indonesia.',
      date: 'September-Oktober 2025',
    },
    {
      title: 'Safari May Day',
      imageUrl: bemkmLogo,
      description: 'Safari Mayday berusaha menciptakan gerakan yang inklusif, memperjuangkan keadilan sosial, dan memastikan bahwa hak-hak buruh serta kelompok marginal mendapatkan perhatian yang layak dalam konteks sosial dan ekonomi.',
      date: '24 Mei 2025',
    },
    {
      title: 'Madilog',
      imageUrl: bemkmLogo,
      description: 'Memberikan edukasi terkait kondisi generasi muda dan keterlibatan mereka dalam dunia politik saat ini. Berdiskusi dengan seorang yang relevan dengan kondisi ini, rasanya dapat memberikan pemaknaan dan solusi yang baik, demi kehidupan generasi muda nantinya.',
      date: 'September 2025',
    },
    {
      title: 'Iris Tipis - Tipis',
      imageUrl: bemkmLogo,
      description: 'Mewujudkan gerakan advokasi mahasiswa yang tajam dan sistematis melalui pendekatan analitis dan komunikatif dalam menyikapi berbagai isu sosial, politik, dan kebijakan publik. Bertujuan untuk mengedepankan intelektualitas dalam kritik dan membentuk opini publik yang berbasis data serta kajian mendalam.',
      date: 'insidental',
    },
    {
      title: 'Aksi',
      imageUrl: bemkmLogo,
      description: 'Aksi sebagai bentuk artikulasi politik mahasiswa dalam menyuarakan kebenaran, menolak ketidakadilan, dan mendesak perubahan kebijakan. Aksi tidak hanya sebagai bentuk keramaian, melainkan sebagai manifestasi keberpihakan, keberanian moral, dan konsistensi perjuangan mahasiswa terhadap isu-isu publik maupun kampus. Dengan target Membangun kesadaran, partisipasi aktif, serta solidaritas kolektif antar mahasiswa dalam memperjuangkan isu bersama. Dalam bentuk turun ke jalan dengan tekanan langsung terhadap pembuat kebijakan. Menyuarakan tuntutan secara terbuka, disertai orasi, spanduk, poster, dan simbol-simbol perlawanan.',
      date: 'insidental',
    },
    {
      title: 'Popaganda',
      imageUrl: bemkmLogo,
      description: 'Menggunakan propaganda sebagai sarana komunikasi strategis untuk membentuk kesadaran kolektif, memobilisasi opini publik, dan mengarahkan sikap massa terhadap isu-isu penting yang mempengaruhi kepentingan rakyat dan mahasiswa. Propaganda sebagai alat perjuangan ideologis yang memadukan narasi, simbol, dan emosi secara terukur. Dalam bentuk poster dan video pendek yang menyederhanakan isu agar mudah dicerna dan tersebar luas. Memanfaatkan media sosial untuk membangun persepsi secara cepat dan masif.',
      date: 'insidental',
    },
    {
      title: 'Film Dokumenter',
      imageUrl: bemkmLogo,
      description: 'Dapat menjadi cermin bagi mahasiswa masa kini untuk memahami dampak peristiwa masa lalu, mengambil pelajaran berharga, serta menumbuhkan sikap kritis dan empati agar mereka dapat berkontribusi dalam mencegah kejadian serupa di masa depan.',
      date: 'Oktober 2025',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Aksi dan Propaganda"
        description="Departemen Aksi dan Propaganda berfungsi sebagai eksekutor pergerakan dan propaganda dengan basis pengawalan atas eskalasi isu secara sistematis dan masif, baik isu internal kampus, regional, atau isu nasional"
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default AksproPage;
