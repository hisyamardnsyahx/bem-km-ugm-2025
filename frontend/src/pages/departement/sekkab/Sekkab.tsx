import heroImage from '../../../assets/img/departemen/sekkab/image20.png';

// Import proker images
import pendampinganAdministrasiImg from '../../../assets/img/departemen/sekkab/proker/Pendampingan Administrasi setiap biro_departemen BEM KM UGM.png';
import pelatihanKesekbenanImg from '../../../assets/img/departemen/sekkab/proker/Pelatihan Kesekbenan.png';
import monitoringKepalaImg from '../../../assets/img/departemen/sekkab/proker/Monitoring Kepala Bagian Biro Sekretaris Kabinet.jpg';
import belajarBarengSekkabImg from '../../../assets/img/departemen/sekkab/proker/Belajar Bareng Sekkab.png';
import optimalisasiSekretariatImg from '../../../assets/img/departemen/sekkab/proker/Optimalisasi Sekretariat BEM KM UGM.png';
import kalenderKabinetImg from '../../../assets/img/departemen/sekkab/proker/Kalender Kabinet.png';
import bestAdministrationImg from '../../../assets/img/departemen/sekkab/proker/Best Administration.png';
import sopAdministrasiImg from '../../../assets/img/departemen/sekkab/proker/SOP Administrasi.png';
import ngobrolPersonaliaImg from '../../../assets/img/departemen/sekkab/proker/Ngobrol Personalia.png';
import upgradingImg from '../../../assets/img/departemen/sekkab/proker/Upgrading.png';
import forumKeluargaImg from '../../../assets/img/departemen/sekkab/proker/Forum Keluarga.png';
import sekkabVisitImg from '../../../assets/img/departemen/sekkab/proker/Sekkab Visit.png';
import sekkabSokkabImg from '../../../assets/img/departemen/sekkab/proker/Sekkab Sokkab.png';
import inventarisasiAsetImg from '../../../assets/img/departemen/sekkab/proker/Iventarisasi Aset BEM KM UGM.png';
import piketAkbarImg from '../../../assets/img/departemen/sekkab/proker/Piket Akbar.png';
import fridayPicketImg from '../../../assets/img/departemen/sekkab/proker/Friday Picket.png';
import bestFripickSquadImg from '../../../assets/img/departemen/sekkab/proker/Best Fripick Squad.png';
import bingkaiMemoriImg from '../../../assets/img/departemen/sekkab/proker/Bingkai Memori.png';
import kanalLinktreeImg from '../../../assets/img/departemen/sekkab/proker/Kanal Linktree.png';
import pengarsipanDokumenImg from '../../../assets/img/departemen/sekkab/proker/Pengarsipan Dokumen.png';
import rekapitulasiDokumenImg from '../../../assets/img/departemen/sekkab/proker/Rekapitulasi Dokumen.png';
import DepartmentHero from '../../../components/departement/DepartementHero';
import GallerySection from '../../../components/departement/GaleriSection';
import WorkProgramSection from '../../../components/departement/WorkProgram';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';

// Import gallery images
import galeri1 from '../../../assets/img/departemen/sekkab/galeri/photo_1_2025-06-22_23-10-32.jpg';
import galeri2 from '../../../assets/img/departemen/sekkab/galeri/photo_2_2025-06-22_23-10-32.jpg';
import galeri3 from '../../../assets/img/departemen/sekkab/galeri/photo_3_2025-06-22_23-10-32.jpg';
import galeri4 from '../../../assets/img/departemen/sekkab/galeri/photo_4_2025-06-22_23-10-32.jpg';
import galeri5 from '../../../assets/img/departemen/sekkab/galeri/photo_5_2025-06-22_23-10-32.jpg';
import galeri6 from '../../../assets/img/departemen/sekkab/galeri/photo_6_2025-06-22_23-10-32.jpg';
import galeri7 from '../../../assets/img/departemen/sekkab/galeri/photo_7_2025-06-22_23-10-32.jpg';
import galeri8 from '../../../assets/img/departemen/sekkab/galeri/photo_8_2025-06-22_23-10-32.jpg';
import galeri9 from '../../../assets/img/departemen/sekkab/galeri/photo_9_2025-06-22_23-10-32.jpg';
import galeri10 from '../../../assets/img/departemen/sekkab/galeri/photo_10_2025-06-22_23-10-32.jpg';

const SekkabPage = () => {

  const galleryImages: Article[] = [
    {
      id: "1",
      title: 'Kegiatan Sekretaris Kabinet',
      date: '22 Juni 2025',
      department: 'Sekretaris Kabinet',
      imageUrl: galeri1,
      description: 'Dokumentasi kegiatan Biro Sekretaris Kabinet BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "2",
      title: 'Kegiatan Sekretaris Kabinet',
      date: '22 Juni 2025',
      department: 'Sekretaris Kabinet',
      imageUrl: galeri2,
      description: 'Dokumentasi kegiatan Biro Sekretaris Kabinet BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "3",
      title: 'Kegiatan Sekretaris Kabinet',
      date: '22 Juni 2025',
      department: 'Sekretaris Kabinet',
      imageUrl: galeri3,
      description: 'Dokumentasi kegiatan Biro Sekretaris Kabinet BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "4",
      title: 'Kegiatan Sekretaris Kabinet',
      date: '22 Juni 2025',
      department: 'Sekretaris Kabinet',
      imageUrl: galeri4,
      description: 'Dokumentasi kegiatan Biro Sekretaris Kabinet BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "5",
      title: 'Kegiatan Sekretaris Kabinet',
      date: '22 Juni 2025',
      department: 'Sekretaris Kabinet',
      imageUrl: galeri5,
      description: 'Dokumentasi kegiatan Biro Sekretaris Kabinet BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "6",
      title: 'Kegiatan Sekretaris Kabinet',
      date: '22 Juni 2025',
      department: 'Sekretaris Kabinet',
      imageUrl: galeri6,
      description: 'Dokumentasi kegiatan Biro Sekretaris Kabinet BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "7",
      title: 'Kegiatan Sekretaris Kabinet',
      date: '22 Juni 2025',
      department: 'Sekretaris Kabinet',
      imageUrl: galeri7,
      description: 'Dokumentasi kegiatan Biro Sekretaris Kabinet BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "8",
      title: 'Kegiatan Sekretaris Kabinet',
      date: '22 Juni 2025',
      department: 'Sekretaris Kabinet',
      imageUrl: galeri8,
      description: 'Dokumentasi kegiatan Biro Sekretaris Kabinet BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "9",
      title: 'Kegiatan Sekretaris Kabinet',
      date: '22 Juni 2025',
      department: 'Sekretaris Kabinet',
      imageUrl: galeri9,
      description: 'Dokumentasi kegiatan Biro Sekretaris Kabinet BEM KM UGM',
      type: "KEGIATAN",
    },
    {
      id: "10",
      title: 'Kegiatan Sekretaris Kabinet',
      date: '22 Juni 2025',
      department: 'Sekretaris Kabinet',
      imageUrl: galeri10,
      description: 'Dokumentasi kegiatan Biro Sekretaris Kabinet BEM KM UGM',
      type: "KEGIATAN",
    },
  ];

  const workPrograms = [
    {
      title: 'Pendampingan Administrasi',
      imageUrl: pendampinganAdministrasiImg,
      description: 'Biro Sekretaris Kabinet mendampingi biro/departemen dalam proses administrasi yaitu, surat, proposal, LPJ, dan sertifikat. Pembuatan dokumen dilakukan oleh sekretaris masing-masing biro/departemen. Sekretaris Kabinet melakukan pemeriksaan dan/ revisi.',
      date: '',
    },
    {
      title: 'Pelatihan Kesekbenan',
      imageUrl: pelatihanKesekbenanImg,
      description: 'Kegiatan pelatihan dan transfer materi kesekbenan dari Biro Sekretaris Kabinet dan Biro Keuangan kepada sekretaris dan bendahara departemen dan kebiroan. Dilakukan 2 kali dalam periode kepengurusan.',
      date: '',
    },
    {
      title: 'Monitoring Kepala Bagian Biro Sekretaris Kabinet',
      imageUrl: monitoringKepalaImg,
      description: 'Monitoring seluruh program kerja dan kinerja anggota Biro Sekretaris Kabinet oleh Kabiro dan Wakabiro serta Kepala Bagian agar setiap program kerja dapat terlaksana dengan baik.Dilakukan 1 kali dalam sebulan.',
      date: '',
    },
    {
      title: 'Belajar Bareng Sekkab (BBS)',
      imageUrl: belajarBarengSekkabImg,
      description: 'Kegiatan pemberian materi administrasi dan penjelasan SOP administrasi oleh Kepala Biro dan Wakil Kepala Biro Sekretaris Kabinet kepada internal Sekretaris Kabinet sebagai bekal untuk melakukan pendampingan kepada setiap biro/departemen. Dilakukan 2 kali dalam periode kepengurusan.',
      date: '',
    },
    {
      title: 'Optimalisasi Sekretariat BEM KM UGM',
      imageUrl: optimalisasiSekretariatImg,
      description: 'Upaya strategis untuk meningkatkan fungsi, kenyamanan, dan efisiensi ruang sekretariat sebagai pusat aktivitas administratif dan koordinatif organisasi. Kegiatan ini mencakup penataan ruang, pemutakhiran perlengkapan sekretariat dan digitalisasi arsip.',
      date: '',
    },
    {
      title: 'Kalender Kabinet',
      imageUrl: kalenderKabinetImg,
      description: 'Rekap rencana kegiatan/program kerja bulanan BEM KM yang dipublikasi melalui laman postingan instagram setiap awal bulan untuk memudahkan pemantauan aktivitas, meningkatkan keterlibatan warga kampus, serta memperkuat koordinasi internal antar unit di lingkungan BEM KM UGM.',
      date: '',
    },
    {
      title: 'Best Administration',
      imageUrl: bestAdministrationImg,
      description: 'Bentuk penghargaan yang diberikan oleh Biro Sekretaris Kabinet kepada departemen atau biro di lingkungan BEM KM UGM yang menunjukkan kinerja unggul dalam hal pengelolaan administrasi. Dilakukan 2 kali dalam periode kepengurusan.',
      date: '',
    },
    {
      title: 'Standar Operasional Prosedur (SOP) Administrasi',
      imageUrl: sopAdministrasiImg,
      description: 'Pedoman baku yang disusun untuk mengatur alur, tata cara, serta standar pelaksanaan kegiatan administrasi di lingkungan BEM KM UGM. Tujuannya untuk menciptakan sistem administrasi yang tertib, efisien, akuntabel, serta dapat dijadikan acuan bersama oleh seluruh biro dan departemen.',
      date: '',
    },
    {
      title: 'Ngobrol Personalia',
      imageUrl: ngobrolPersonaliaImg,
      description: 'Obrolan yang dilakukan oleh bagian personalia dan internal Sekretaris Kabinet yang bersifat terbuka, informal dan mendalam. Setiap anggota diberikan pertanyaan oleh bagian personalia dengan tujuan mengenal lebih dekat setiap anggota Sekretaris Kabinet. Tujuannya untuk mengenal secara mendalam dari segi latar belakang, pengalaman, maupun cara pandang sehingga memperkuat ikatan dalam menjalankan peran dan tanggung jawab. Dilakukan 2 kali dalam periode kepengurusan.',
      date: '',
    },
    {
      title: 'Upgrading',
      imageUrl: upgradingImg,
      description: 'Kegiatan yang dilakukan untuk menjaga stabilitas personal anggota Biro Sekretaris Kabinet. Terdapat sesi interaktif seperti diskusi dan sharing session bersama pemateri profesional, peserta diajak untuk mengenali tanda-tanda stres, burnout, dan tekanan mental lainnya. Serta, dibekali strategi dan keterampilan untuk menjaga keseimbangan emosi, membangun resiliensi, dan menciptakan lingkungan organisasi yang suportif dan sehat secara mental. Dilakukan 2 kali dalam periode kepengurusan.',
      date: '',
    },
    {
      title: 'Forum Keluarga',
      imageUrl: forumKeluargaImg,
      description: 'Rapat internal Sekretaris Kabinet sebagai sarana penyampaian laporan administrasi dari setiap pendamping departemen/biro, sekaligus menjadi forum evaluasi rutin untuk memantau perkembangan tertib administrasi, mengidentifikasi kendala yang dihadapi di masing-masing unit, serta merumuskan solusi dan strategi peningkatan kualitas pengelolaan administrasi kelembagaan secara menyeluruh. Dilakukan 2 kali dalam 1 bulan.',
      date: '',
    },
    {
      title: 'Sekkab Visit',
      imageUrl: sekkabVisitImg,
      description: 'Kegiatan kunjungan anggota Biro Sekretaris Kabinet ke instansi terkait kesekretariatan merupakan salah satu bentuk pembelajaran langsung (studi banding) yang bertujuan untuk meningkatkan pengetahuan dan wawasan anggota terkait tata kelola administrasi yang profesional, efektif, dan efisien. Melalui kunjungan ini, peserta diharapkan dapat memahami praktik administrasi yang baik, mulai dari sistem pengarsipan, alur surat-menyurat, manajemen data kelembagaan, hingga strategi digitalisasi administrasi.Dilakukan 1 kali dalam periode kepengurusan.',
      date: '',
    },
    {
      title: 'Sekkab Sokkab',
      imageUrl: sekkabSokkabImg,
      description: 'Kegiatan untuk meningkatkan keakraban, kekompakan, dan hubungan interpersonal antaranggota Biro Sekretaris Kabinet BEM KM UGM. Bentuk kegiatan yang dilakukan antara lain makrab (malam keakraban) sebagai wadah refleksi dan pengenalan lebih dalam antaranggota dan sesi foto kabinet untuk mempererat identitas dan dokumentasi kebersamaan. Dilakukan 1 kali dalam periode kepengurusan.',
      date: '',
    },
    {
      title: 'Iventarisasi Aset BEM KM UGM',
      imageUrl: inventarisasiAsetImg,
      description: 'Kegiatan pendataan, pencatatan, dan pengelompokan seluruh barang milik BEM KM UGM secara menyeluruh dan terstruktur. Dilakukan 2 kali dalam periode kepengurusan.',
      date: '',
    },
    {
      title: 'Piket Akbar',
      imageUrl: piketAkbarImg,
      description: 'Agenda kolektif yang melibatkan seluruh anggota BEM KM UGM dengan tujuan menciptakan ruang sekretariat yang bersih, rapi, dan nyaman sebagai pusat aktivitas. Melalui kegiatan ini, seluruh anggota diajak untuk merapikan dan menata barang-barang, dan membersihkan ruangan. Dilakukan 4 kali dalam periode kepengurusan.',
      date: '',
    },
    {
      title: 'Friday Picket',
      imageUrl: fridayPicketImg,
      description: 'Piket rutin mingguan dengan jadwal terjadwal yang dilaksanakan oleh setiap biro dan departemen di lingkungan BEM KM UGM untuk menjaga keteraturan, kebersihan, dan kerapihan ruang sekretariat serta memastikan fungsi sekretariat berjalan optimal. Dilakukan setiap minggu pada hari Jumat oleh 1 biro/departemen.',
      date: '',
    },
    {
      title: 'Best Fripick Squad',
      imageUrl: bestFripickSquadImg,
      description: 'Bentuk apresiasi kepada biro/departemen dengan piket terbaik di sekretariat BEM KM UGM yang telah menunjukkan kinerja optimal dalam menjaga kebersihan, kerapian, dan kenyamanan sekretariat. Dilakukan 1 kali dalam periode kepengurusan.',
      date: '',
    },
    {
      title: 'Bingkai Memori',
      imageUrl: bingkaiMemoriImg,
      description: 'Memajang foto-foto anggota BEM KM UGM di ruang sekretariat. Kegiatan ini bertujuan menjadi pengingat visual atas kebersamaan dan perjalanan organisasi selama satu periode kepengurusan.',
      date: '',
    },
    {
      title: 'Kanal Linktree',
      imageUrl: kanalLinktreeImg,
      description: 'Pusat akses digital yang memuat berbagai tautan penting terkait layanan administrasi, informasi kelembagaan, serta dokumentasi kegiatan yang dikelola oleh Biro Sekretaris Kabinet dan Biro Keuangan.',
      date: '',
    },
    {
      title: 'Pengarsipan Dokumen',
      imageUrl: pengarsipanDokumenImg,
      description: 'Proses sistematis dalam menyimpan, menata, dan mengelola seluruh dokumen BEM KM UGM agar mudah diakses, aman, dan terdokumentasi dengan baik.',
      date: '',
    },
    {
      title: 'Rekapitulasi Dokumen',
      imageUrl: rekapitulasiDokumenImg,
      description: 'Proses pencatatan dan penyusunan nomor surat dari seluruh dokumen administrasi yang masuk maupun keluar dalam lingkungan BEM KM UGM.',
      date: '',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Sekretaris Kabinet"
        description="Menyelenggarakan administrasi dan koordinasi internal Kabinet BEM KM UGM untuk memastikan kelancaran operasional dan integrasi program kerja melalui pelayanan administrasi. Biro Sekretaris Kabinet menjadi mitra pendamping seluruh unsur BEM KM UGM dalam menyelenggarakan program yang terarah dan progresif secara administratif."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={galleryImages} />
    </MainLayout>
  );
};

export default SekkabPage;
