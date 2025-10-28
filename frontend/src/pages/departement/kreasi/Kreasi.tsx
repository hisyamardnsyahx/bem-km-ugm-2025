import bemkmLogo from '../../../assets/img/bemkm25-logo.svg';
import heroImage from '../../../assets/img/departemen/psdm/galeri/Action .jpg';
import DepartmentHero from '../../../components/departement/DepartementHero';
import GallerySection from '../../../components/departement/GaleriSection';
import WorkProgramSection from '../../../components/departement/WorkProgram';

import MainLayout from '../../../components/layouts/MainLayout';
import type { Article } from '../../../types/Article';

const KreasiPage = () => {

  const articles: Article[] = [
    {
      id: "1",
      title: 'Title Goes Here',
      date: '24 Oktober 2025',
      department: 'Nama Departemen',
      imageUrl: bemkmLogo,
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      type: "PROFIL",
    },
    {
      id: "2",
      title: 'Title Goes Here',
      date: '24 Oktober 2025',
      department: 'Nama Departemen',
      imageUrl: bemkmLogo,
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      type: "PROFIL",
    },
    {
      id: "3",
      title: 'Title Goes Here',
      date: '24 Oktober 2025',
      department: 'Nama Departemen',
      imageUrl: bemkmLogo,
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      type: "PROFIL",
    },
    {
      id: "4",
      title: 'Title Goes Here',
      date: '24 Oktober 2025',
      department: 'Nama Departemen',
      imageUrl: bemkmLogo,
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      type: "PROFIL",
    },
  ];

  const workPrograms = [
    {
      title: 'Gamaring : Gadjah Mada Mentoring',
      imageUrl: bemkmLogo,
      description: 'Gamaring : Gadjah Mada Mentoring merupakan program pembinaan yang dirancang untuk mengembangkan potensi mahasiswa melalui rangkaian kegiatan edukatif dan inspiratif. Program ini terdiri dari dua sub-event utama, yakni Growth “Gadjah Mada’s Road to Opportunities, Work, and Talent Harvesting” dan Masterclass. Growth merupakan program yang mempertemukan mahasiswa dengan tokoh-tokoh inspiratif untuk membuka wawasan dan motivasi lintas bidang, serta Masterclass merupakan program peningkatan kapabilitas mahasiswa melalui mentoring inspiratif. Dengan semangat bertumbuh dan berdampak, Gamaring hadir sebagai wadah yang mendorong mahasiswa untuk berkembang secara personal dan profesional.',
      date: '',
    },
    {
      title: 'Literaksi',
      imageUrl: bemkmLogo,
      description: 'Literaksi merupakan Program kerja kolaboratif yang diusung oleh Departemen Kreasi yang berbasis pada perlombaan literatur atau karya tulis ilmiah atau artikel sebagai wadah untuk pengembangan diri mahasiswa dalam bidang penulisan.',
      date: '',
    },
    {
      title: 'Careertalk',
      imageUrl: bemkmLogo,
      description: 'Career Talk merupakan program kerja berupa talkshow interaktif yang dirancang untuk membekali mahasiswa dengan wawasan dan pemahaman mendalam mengenai dunia kerja. Kegiatan ini menghadirkan praktisi profesional, alumni sukses, dan pakar industri dari berbagai bidang untuk membahas berbagai aspek kesiapan karier, seperti perencanaan karier, pengembangan soft skill, adaptasi di dunia profesional, serta peluang dan tantangan di industri masa kini. Melalui sesi diskusi yang inspiratif dan komunikatif, Career Talk diharapkan mampu memperluas perspektif mahasiswa serta memotivasi mereka dalam merancang masa depan karier yang terarah dan berdampak.',
      date: '',
    },
    {
      title: 'Pameran',
      imageUrl: bemkmLogo,
      description: 'Pameran merupakan program kerja yang berfokus pada penyelenggaraan ruang apresiasi bagi karya seni dan budaya melalui pendekatan kolaboratif lintas bidang. Program ini dirancang sebagai wadah yang mempertemukan para seniman muda, pegiat budaya, serta komunitas kreatif untuk menampilkan hasil karya mereka dalam suasana yang inklusif dan inspiratif. Tidak hanya menjadi tempat untuk mengekspresikan kreativitas, program ini juga mendorong terciptanya dialog budaya dan pertukaran gagasan yang memperkaya wawasan pengunjung.',
      date: '',
    },
  ];

  return (
    <MainLayout>
      <DepartmentHero
        title="Karier, Karya, dan Inovasi"
        description="Departemen Karier, Karya, dan Inovasi (KREASI) adalah kementerian di bawah naungan Bidang Kemahasiswaan BEM KM UGM yang berfokus terhadap upaya pengembangan karier dan penyaluran potensi, kreativitas, serta inovasi mahasiswa melalui program-program yang ada di dalamnya. Melalui program-program tersebut, diharapkan departemen ini dapat membantu menggali potensi yang dimiliki mahasiswa, memberikan apresiasi dan exposure terhadap karya dan inovasi mahasiswa, serta dapat membantu mahasiswa dalam mempersiapkan diri untuk karir pasca kampus."
        heroImage={heroImage}
      />
      <WorkProgramSection programs={workPrograms} />
      <GallerySection articles={articles} />
    </MainLayout>
  );
};

export default KreasiPage;
