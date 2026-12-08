import bemkmLogo from '../../../assets/img/bemkm25-logo.svg';
import heroImage from '../../../assets/img/departemen/keuangan/galeri/IMG_2907.JPG?url';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';
import DepartmentHero from '../../../components/departement/DepartementHero';
import WorkProgramSection from '../../../components/departement/WorkProgram';
import GallerySection from '../../../components/departement/GaleriSection';

// Import proker images
import pelatihanSekolahKesekbenanImg from '../../../assets/img/departemen/keuangan/proker/pelatihan_sekolah_kesekbenan.jpeg';
import pendampinganTrelloImg from '../../../assets/img/departemen/keuangan/proker/pendampingan_melalui_trello.png';
import penarikanKasImg from '../../../assets/img/departemen/keuangan/proker/penarikan_kas.PNG?url';
import pencerdasanInternalImg from '../../../assets/img/departemen/keuangan/proker/pencerdasan_internal.jpeg';
import pertemuanBulananImg from '../../../assets/img/departemen/keuangan/proker/pertemuan_bulanan.jpg';
import arsipProposalLpjImg from '../../../assets/img/departemen/keuangan/proker/arsip_porposal_lpj.PNG?url';
import upgradingKeuanganImg from '../../../assets/img/departemen/keuangan/proker/upgrading.PNG?url';
import akunMedsosImg from '../../../assets/img/departemen/keuangan/proker/akun_medsos.PNG?url';

// Import gallery images
import galeri1 from '../../../assets/img/departemen/keuangan/galeri/9bd198aa-4466-4191-8868-7eaeb486902b.jpg';
import galeri2 from '../../../assets/img/departemen/keuangan/galeri/a7736db9-4059-4b28-b06a-a025d3298bbf.jpg';
import galeri3 from '../../../assets/img/departemen/keuangan/galeri/DSC08298.jpeg';
import galeri4 from '../../../assets/img/departemen/keuangan/galeri/FullSizeRender_1.jpg';
import galeri5 from '../../../assets/img/departemen/keuangan/galeri/FullSizeRender_2.jpg';
import galeri6 from '../../../assets/img/departemen/keuangan/galeri/IMG_2907.JPG?url';
import galeri7 from '../../../assets/img/departemen/keuangan/galeri/IMG_6233.jpeg';
import galeri8 from '../../../assets/img/departemen/keuangan/galeri/IMG_6558.JPG?url';
import galeri9 from '../../../assets/img/departemen/keuangan/galeri/IMG_8170.jpeg';
import galeri10 from '../../../assets/img/departemen/keuangan/galeri/IMG_8999.jpeg';

const KeuanganPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Kegiatan Biro Keuangan',
      date: '2025',
      department: 'Biro Keuangan',
      imageUrl: galeri1,
      description: 'Dokumentasi kegiatan dan program kerja Biro Keuangan BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Kegiatan Biro Keuangan',
      date: '2025',
      department: 'Biro Keuangan',
      imageUrl: galeri2,
      description: 'Dokumentasi kegiatan dan program kerja Biro Keuangan BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Kegiatan Biro Keuangan',
      date: '2025',
      department: 'Biro Keuangan',
      imageUrl: galeri3,
      description: 'Dokumentasi kegiatan dan program kerja Biro Keuangan BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "4",
      title: 'Kegiatan Biro Keuangan',
      date: '2025',
      department: 'Biro Keuangan',
      imageUrl: galeri4,
      description: 'Dokumentasi kegiatan dan program kerja Biro Keuangan BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "5",
      title: 'Kegiatan Biro Keuangan',
      date: '2025',
      department: 'Biro Keuangan',
      imageUrl: galeri5,
      description: 'Dokumentasi kegiatan dan program kerja Biro Keuangan BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "6",
      title: 'Kegiatan Biro Keuangan',
      date: '2025',
      department: 'Biro Keuangan',
      imageUrl: galeri6,
      description: 'Dokumentasi kegiatan dan program kerja Biro Keuangan BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "7",
      title: 'Kegiatan Biro Keuangan',
      date: '2025',
      department: 'Biro Keuangan',
      imageUrl: galeri7,
      description: 'Dokumentasi kegiatan dan program kerja Biro Keuangan BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "8",
      title: 'Kegiatan Biro Keuangan',
      date: '2025',
      department: 'Biro Keuangan',
      imageUrl: galeri8,
      description: 'Dokumentasi kegiatan dan program kerja Biro Keuangan BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "9",
      title: 'Kegiatan Biro Keuangan',
      date: '2025',
      department: 'Biro Keuangan',
      imageUrl: galeri9,
      description: 'Dokumentasi kegiatan dan program kerja Biro Keuangan BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "10",
      title: 'Kegiatan Biro Keuangan',
      date: '2025',
      department: 'Biro Keuangan',
      imageUrl: galeri10,
      description: 'Dokumentasi kegiatan dan program kerja Biro Keuangan BEM KM UGM',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Pelatihan Sekolah Kesekbenan',
      imageUrl: pelatihanSekolahKesekbenanImg,
      description: 'Kegiatan pelatihan yang bertujuan untuk meningkatkan kompetensi, keterampilan, dan pengetahuan para staf sekretaris dan bendahara setiap biro/departemen yang ada di BEM KM UGM dalam menjalankan tugas dan fungsi kesekretariatan. Pelatihan ini dilakukan sebanyak 2 kali, mencakup materi yang relevan dengan administrasi, pengelolaan dokumen, protokol, komunikasi, serta pemaparan SOP Keuangan dan SOP Sekretaris.',
      date: '',
    },
    {
      title: 'Pengadaan Dana Pengembangan BEM KM UGM',
      imageUrl: bemkmLogo,
      description: 'Dana Pengembangan adalah alokasi dana yang disediakan untuk mendukung pengembangan unit kegiatan mahasiswa (UKM) BEM KM UGM. Dana ini diperuntukkan bagi seluruh biro/departemen untuk memperkuat aktivitas dan kapasitas dalam melaksanakan kegiatan-kegiatan yang bermanfaat bagi mahasiswa, baik dalam bidang akademik, non-akademik, maupun pengembangan minat dan bakat.',
      date: '',
    },
    {
      title: 'Pendamping bendahara',
      imageUrl: pendampinganTrelloImg,
      description: 'Biro Keuangan berperan sebagai pendamping untuk membantu dan komunikasi dengan Bendahara tiap Biro/Departemen (Sebagai bendahara 2) dalam rangka penyusunan Proposal dan LPJ, termasuk kepatuhan bayar kas',
      date: '',
    },
    {
      title: 'Penarikan Kas Anggota BEM KM UGM',
      imageUrl: penarikanKasImg,
      description: 'Kegiatan pengumpulan dana berupa penarikan kas dari anggota BEM KM UGM yang dilaksanakan secara berkala. Program ini berlangsung mulai Periode 1 pada bulan Mei hingga Periode 8 pada bulan Desember. Tujuan utama kegiatan ini adalah untuk mendukung pendanaan internal organisasi BEM KM UGM, sehingga dapat memperkuat kapasitas finansial dalam menjalankan berbagai program, kegiatan operasional, dan kebutuhan lainnya yang menunjang keberlanjutan organisasi.',
      date: '',
    },
    {
      title: 'Pencerdasan Internal',
      imageUrl: pencerdasanInternalImg,
      description: 'Pembekalan materi terkait SOP keuangan kepada seluruh anggota keuangan agar memahami betul sistem pengelolaan keuangan dengan baik, termasuk di dalamnya tugas dan alur administrasi BEM KM UGM. Dilakukan dua kali dalam kepengurusan bersamaan dengan first gathering.',
      date: '',
    },
    {
      title: 'Forum Bulanan (KOiN)',
      imageUrl: pertemuanBulananImg,
      description: 'Forum bulanan Biro Keuangan BEM KM UGM yang berfokus pada pencatatan keuangan termasuk pemasukan dan pengeluaran (Cashflow) seluruh dana dari tiap biro/departemen, pembahasan progress dan masalah tiap biro/departemen. Pertemuan ini bertujuan untuk mendiskusikan, mengevaluasi, dan menyelaraskan berbagai aspek terkait pengelolaan keuangan untuk memastikan pencapaian tujuan keuangan organisasi sesuai dengan rencana kerja yang telah ditetapkan.',
      date: '',
    },
    {
      title: 'Laporan Keuangan Periode',
      imageUrl: bemkmLogo,
      description: 'Pencatatan keluar-masuk seluruh dana BEM KM UGM berdasarkan seluruh dana yang masuk dan breakdown LPJ tiap biro/departemen sesuai Standar Akuntansi Keuangan. Khalayak umum, termasuk di dalamnya pengguna informasi dan laporan keuangan, dapat memiliki pengetahuan terkait informasi serta transparansi keuangan BEM KM UGM',
      date: '',
    },
    {
      title: 'Pendataan dan Pengelolaan Proposal LPJ',
      imageUrl: arsipProposalLpjImg,
      description: 'Database terintegrasi Proposal dan LPJ selama satu periode sehingga tercatat dengan baik, termasuk pemantauan proposal dan LPJ dapat dilakukan dengan mudah',
      date: '',
    },
    {
      title: 'Standard Operating Procedure (SOP) Keuangan',
      imageUrl: bemkmLogo,
      description: 'Penyediaan SOP Keuangan dalam rangka mempermudah bendahara biro/departemen dalam administrasi pengajuan dana Direkrtorat Kemahasiswaan maupun Kas BEM KM',
      date: '',
    },
    {
      title: 'Pengelolaan Dana Kas',
      imageUrl: bemkmLogo,
      description: 'Database tagihan dan arus masuk-keluar kas BEM KM UGM agar pengelolaan kas terlaksana dengan tertib dan teratur',
      date: '',
    },
    {
      title: 'Upgrading Keuangan',
      imageUrl: upgradingKeuanganImg,
      description: 'Upgrading berfokus untuk memperbarui pengetahuan peserta terkait sistem pencatatan jurnal, teknik analisis keuangan, serta implementasi praktik terbaik dalam pengelolaan keuangan organisasi. Kegiatan ini diharapkan dapat membantu tim keuangan dan akuntansi untuk lebih siap dalam menghadapi tantangan operasional dan meningkatkan kualitas laporan keuangan organisasi.',
      date: '',
    },
    {
      title: 'Ruang Digital Keuangan',
      imageUrl: akunMedsosImg,
      description: 'Publikasi kepengurusan dan seluruh kegiatan Biro Keuangan di media sosial sehingga diketahui oleh publik',
      date: '',
    },
    {
      title: 'Bendahara Terbaik Periode',
      imageUrl: bemkmLogo,
      description: 'Sebuah kegiatan apresiasi yang dirancang untuk memberikan penghargaan kepada para bendahara dengan kinerja terbaik dalam pengelolaan keuangan, Kegiatan ini bertujuan untuk meningkatkan motivasi, dan integritas para bendahara dalam melaksanakan tugas mereka.',
      date: '',
    },
    {
      title: 'Keu-Maen',
      imageUrl: bemkmLogo,
      description: 'Keu-Maen adalah kegiatan pertemuan bonding yang diadakan oleh bagian personalia keuangan sebanyak 2 kali dalam periode dalam rangka mempererat tali kekerabatan dan keharmonisan anggota Biro Keuangan, juga sebagai apresiasi atas kinerja anggota Biro Keuangan',
      date: '',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Biro Keuangan"
        description="Biro keuangan berfungsi untuk mengelola keuangan dan anggaran BEM KM UGM secara transparan, akuntabel, dan efisien untuk mendukung pelaksanaan program kerja melalui fungsi budgeting, managing, controlling, dan reporting. Biro keuangan menjadi mitra pendukung dalam hal administrasi keuangan bagi seluruh unsur dalam BEM KM UGM dan mewujudkan pelaporan keuangan dengan nilai utama transparan dan akuntabel."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default KeuanganPage;