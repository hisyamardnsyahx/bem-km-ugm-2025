import heroImage from '../../../assets/img/departemen/kolabin/galeri/FirstGath.jpg';
import DepartmentHero from '../../../components/departement/DepartementHero';
import GallerySection from '../../../components/departement/GaleriSection';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';

// Import proker images
import lepasLandasImg from '../../../assets/img/departemen/kolabin/proker/Lepas Landas BEM KM UGM 2025.jpg';
import indonesiaGamadaImg from '../../../assets/img/departemen/kolabin/proker/Menemukan Indonesia di Gadjah Mada.jpg';

// Import gallery images
import galeri1 from '../../../assets/img/departemen/kolabin/galeri/FirstGath.jpg';
import galeri2 from '../../../assets/img/departemen/kolabin/galeri/Lepas Landas.jpg';

const KolabinPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'First Gathering Kolaborasi Internal',
      date: '2025',
      department: 'Kolaborasi Internal',
      imageUrl: galeri1,
      description: 'Pertemuan pertama dan pengenalan anggota Departemen Kolaborasi Internal BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Lepas Landas BEM KM UGM 2025',
      date: '2025',
      department: 'Kolaborasi Internal',
      imageUrl: galeri2,
      description: 'Momentum awal BEM KM UGM 2025 untuk mengabdi dan berinovasi bagi mahasiswa dan bangsa',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Lepas Landas BEM KM UGM 2025',
      imageUrl: lepasLandasImg,
      description: 'Lepas Landas BEM KM UGM merupakan langkah awal bagi BEM KM UGM menjalankan tugasnya. Momentum ini adalah semangat baru untuk mengabdi dan berinovasi bagi mahasiswa dan bangsa.',
      date: '',
    },
    {
      title: 'Menemukan Indonesia di Gadjah Mada',
      imageUrl: indonesiaGamadaImg,
      description: 'Menemukan Indonesia di Gadjah Mada adalah program kepenulisan yang terbuka bagi seluruh mahasiswa/i di Universitas Gadjah Mada. Program kerja ini akan menampilkan perjalanan setiap mahasiswa/i dalam masuk dan berkecimpung di Universitas Gadjah Mada dengan latar belakang yang berbeda-beda. Hasil Akhir program kerja ini adalah sebuah buku yang berisi cerita setiap mahasiswa/i Universitas Gadjah Mada dengan nuansa nusantara.',
      date: '',
    },
  ];

  
  
  return (
    <MainLayout>
      <DepartmentHero
        title="Kolaborasi Internal"
        description="Departemen Kolaborasi Internal memiliki tugas dan fungsi untuk merancang dan mengoordinasikan serta memberdayakan hubungan BEM KM UGM dengan seluruh organisasi kemahasiswaan di lingkungan UGM, guna memperkuat sinergi antar lembaga serta menciptakan ekosistem kolaboratif yang mendukung aspirasi dan kepentingan mahasiswa."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default KolabinPage;
