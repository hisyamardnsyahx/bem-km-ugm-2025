import bemkmLogo from '../../../assets/img/bemkm25-logo.svg';
import heroImage from '../../../assets/img/departemen/psdm/galeri/open house.jpg';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import GallerySection from '../../../components/departement/GaleriSection';

// Import proker images
import asthanaSakalaImg from '../../../assets/img/departemen/psdm/proker/Asthana Sakala.jpg';
import astanaKusalaImg from '../../../assets/img/departemen/psdm/proker/Astana Kusala.jpg';
import openHouseBemImg from '../../../assets/img/departemen/psdm/proker/Open House BEM KM UGM.jpg';
import ligaBemImg from '../../../assets/img/departemen/psdm/proker/Liga BEM.jpg';
import bincangPsdmImg from '../../../assets/img/departemen/psdm/proker/Bincang PSDM.jpg';
import psdmGoesToImg from '../../../assets/img/departemen/psdm/proker/PSDM Goes to.jpg';
import farewellPartyImg from '../../../assets/img/departemen/psdm/proker/Farewell Party.jpg';

// Import gallery images
import galeri1 from '../../../assets/img/departemen/psdm/galeri/Action .jpg';
import galeri2 from '../../../assets/img/departemen/psdm/galeri/Finall ceremony.jpg';
import galeri3 from '../../../assets/img/departemen/psdm/galeri/open house.jpg';

const PSDMPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Liga BEM - Action League',
      date: '2025',
      department: 'Pengembangan Sumber Daya Manusia',
      imageUrl: galeri1,
      description: 'Dokumentasi kegiatan Liga BEM yang bertujuan untuk bonding antar anggota dan antar departemen',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Final Ceremony',
      date: '2025',
      department: 'Pengembangan Sumber Daya Manusia',
      imageUrl: galeri2,
      description: 'Dokumentasi acara penutup dan apresiasi atas pencapaian selama periode kepengurusan',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Open House BEM KM UGM',
      date: '2025',
      department: 'Pengembangan Sumber Daya Manusia',
      imageUrl: galeri3,
      description: 'Dokumentasi kegiatan Open House untuk mengenalkan BEM KM UGM kepada khalayak dan menjaring anggota baru',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Open Recruitment',
      imageUrl: bemkmLogo,
      description: 'Merupakan gerbang utama bagi seluruh mahasiswa UGM untuk bergabung dan berkontribusi secara aktif dalam kepengurusan BEM KM UGM. Tujuan utama dari Open Recruitment ini adalah untuk menjaring bibit-bibit unggul yang akan menjadi kader dan meneruskan tongkat estafet kepengurusan BEM KM UGM. Pada Open Recruitment ini kami menekankan pada sifat proses yang terbuka, transparan, dan inklusif. Berlangsung sebanyak 2 kali dalam satu periode kepengurusan yaitu pada awal tahun dan tengah tahun. Untuk informasi Open Recruitmen dapat dilihat dari Instagram resmi BEM KM UGM.',
      date: '',
    },
    {
      title: 'Asthana Sakala',
      imageUrl: asthanaSakalaImg,
      description: 'Asthana Sakala adalah program kerja yang diselenggarakan sebagai kegiatan First Gathering (Pertemuan Perdana) resmi untuk seluruh pengurus baru BEM KM UGM yang telah dinyatakan lulus dari proses seleksi Open Recruitment. Tujuan dari kegiatan ini untuk orientasi organisasi, penyelarasan visi misi pengurus, meningkatkan keakraban, mengenalkan BEM KM UGM dan dinamika di dalamnya.',
      date: '',
    },
    {
      title: 'Astana Kusala',
      imageUrl: astanaKusalaImg,
      description: 'Asthana Kusala merupakan kegiatan bonding internal anggota baru PSDM untuk mengenal lebih dekat dinamika dan kepengurusan PSDM.',
      date: '',
    },
    {
      title: 'Open House BEM KM UGM',
      imageUrl: openHouseBemImg,
      description: 'Seperti namanya kegiatan ini bertujuan untuk mengenalkan lebih dalam BEM KM UGM kepada khalayak serta untuk menjaring anggota baru.',
      date: '',
    },
    {
      title: 'Liga BEM',
      imageUrl: ligaBemImg,
      description: 'Liga BEM merupakan kegiatan yang bertujuan untuk bonding antar anggota dan antar departemen, dengan skema perlombaan antar depertemen dan biro. kegiatan ini juga bertujuan untuk melepas penat dari sibuknya proker serta kegiatan akademik. Kegiatan ini sebelumnya bernama Action League dan diselenggarakan bertepatan dengan hari kemerdekaan.',
      date: '',
    },
    {
      title: 'BEM Berdedikasi',
      imageUrl: bemkmLogo,
      description: 'Bentuk apresiasi untuk para pengurus terbaik setiap bulannya. Dimana dari kami PSDM akan merekap dan menyaring penggurus terbaik setiap 2 bulan sekali di tiap deperteman dan akan ditampilkan di Instagram BEM KM UGM. Sebelumnya bernama Wall of Fame',
      date: '',
    },
    {
      title: 'BEM Berprestasi',
      imageUrl: bemkmLogo,
      description: 'Apresiasi untuk raihan prestasi yang telah diberikan para penggurus untuk UGM, prestasi ini merupakan prestasi diluar kegiatan BEM, dapat berupa prestasi akademik maupun non akademik. Proker ini berlangsung 2 kali dalam 1 periode.',
      date: '',
    },
    {
      title: 'Birthday',
      imageUrl: bemkmLogo,
      description: 'Ucapan selamat ulang tahun kepada seluruh pengurus BEM KM UGM. Dimana akan ditampilkan melalui instagram PSDM BEM KM UGM.',
      date: '',
    },
    {
      title: 'Bincang PSDM',
      imageUrl: bincangPsdmImg,
      description: 'Proker upgrading bagi seluruh anggota PSDM di semua BEM Fakultas UGM, bertujuan untuk mengembangkan potensi dan kapabilitas anggota dalam bidang manajemen SDM dan kepemimpinan',
      date: '',
    },
    {
      title: 'PSDM Goes to',
      imageUrl: psdmGoesToImg,
      description: 'Menciptakan relasi dengan PSDM BEM KM DARI Universitas lain. Melalui kegiatan ini, diharapkan adanya pembelajaran dan pertukaran pengetahuan tentang proses manajemen SDM di universitas tujuan guna meningkatkan kualitas pengelolaan SDM di BEM KM UGM.',
      date: '',
    },
    {
      title: 'PSDM Pedulli',
      imageUrl: bemkmLogo,
      description: 'Merangkul seluruh anggota BEM dalam menyelesaikan masalah. Berperan sebagai penerima laporan dan memberikan solusi, memastikan setiap permasalahan ditangani dengan efektif dan kolaboratif.',
      date: '',
    },
    {
      title: 'Farewell Party',
      imageUrl: farewellPartyImg,
      description: 'Event penutup di akhir masa jabatan kabinet yang bertujuan untuk mengakhiri periode kepengurusan dengan refleksi, apresiasi, dan evaluasi atas seluruh pencapaian yang telah diraih selama satu periode.',
      date: '',
    },
    {
      title: 'Media Edukasi',
      imageUrl: bemkmLogo,
      description: 'Menyajikan postingan instagram mengenai ilmu dan informasi mengenai ke-PSDM-an.',
      date: '',
    },
    {
      title: 'Grand Launching PSDM',
      imageUrl: bemkmLogo,
      description: 'Pembuka yang menandai dimulainya periode kepengurusan baru. Berupa postingan Instagram yang memperkenalkan keanggotaan baru.',
      date: '',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Pengembangan Sumber Daya Manusia"
        description="Biro PSDM merupakan biro yang berperan dalam mengelola dan mengembangkan potensi anggota organisasi BEM KM UGM. PSDM sendiri bertugas melaksanakan proses rekrutmen anggota baru untuk memastikan adanya regenerasi yang berkelanjutan. Bertanggung jawab untuk melakukan peningkatan kapasitas (upgrading) melalui berbagai program pelatihan, workshop, dan pendampingan yang bertujuan untuk memperbaiki keterampilan, pengetahuan, serta kinerja seluruh anggota BEM KM UGM. Serta berupaya untuk mengoptimalkan sumber daya manusia yang dimiliki oleh BEM KM UGM agar dapat berkontribusi secara maksimal dalam mencapai visi dan misi organisasi."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default PSDMPage;
