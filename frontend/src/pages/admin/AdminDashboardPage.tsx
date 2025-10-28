import DashboardLayout from '../../components/layouts/DashboardLayout';
import { useAuth } from '../../contexts/AuthContext';
import { useApi } from '../../api/useApi';
import { useEffect, useState } from 'react';
import { NewspaperIcon, CalendarIcon, UsersIcon, UsersGroupIcon, CheckIcon, ClockIcon, WarningIcon, PencilIcon, ArrowRightIcon, LightningIcon, LinkIcon } from '../../components/icons/Icons';
import { Link } from 'react-router-dom';
import type { StudyPost, StudyPosts } from '../../types/dto/StudyPost';
import type { DocumentationPost } from '../../types/dto/DocumentationPost';
import LoadingAnimation from '../../components/common/LoadingAnimation';

const AdminDashboardPage = () => {
  const { user } = useAuth();
  const { getKajianPosts, getJejakAksiPosts } = useApi();
  
  const [stats, setStats] = useState([
    { name: 'Total Artikel', stat: '0', icon: 'newspaper' },
    { name: 'Kegiatan Dilaporkan', stat: '0', icon: 'calendar' },
    // { name: 'Pengunjung Hari Ini', stat: '2,453', icon: 'users' },
  ]);
  
  const [kajianData, setKajianData] = useState<StudyPost[]>([]);
  const [kegiatanData, setKegiatanData] = useState<DocumentationPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const dataKajian = await getKajianPosts();
        const dataKegiatan = await getJejakAksiPosts();
        const allKajian = dataKajian.data as StudyPosts[];
        const allKegiatan = dataKegiatan.data as DocumentationPost[];

        const kajian = allKajian
        .flatMap((item) => item.posts)
        .filter((post) => post.Department?.id === user?.departmentId);
  
        const kegiatan = allKegiatan.filter(
          (post) => post.Department?.id === user?.departmentId
        );

        // console.log(kajian);
        // console.log(kegiatan);

        setKajianData(kajian);
        setKegiatanData(kegiatan);
        
        setStats(prevStats => [
          { ...prevStats[0], stat: kajian.length.toString() },
          { ...prevStats[1], stat: kegiatan.length.toString() },
          // { ...prevStats[2] },
        ]);
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching posts:', error);
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };

  const getEventStatus = (event: DocumentationPost): string => {
    const today = new Date();
    const eventDate = new Date(event.createdAt);
    
    if (eventDate < today) {
      return 'Selesai';
    } else if (eventDate.toDateString() === today.toDateString()) {
      return 'Berlangsung';
    } else {
      return 'Akan Datang';
    }
  };

  const renderIcon = (iconType: string) => {
    switch (iconType) {
      case 'newspaper':
        return <NewspaperIcon />;
      case 'calendar':
        return <CalendarIcon />;
      case 'users':
        return <UsersIcon />;
      case 'users-group':
        return <UsersGroupIcon />;
      default:
        return <NewspaperIcon />;
    }
  };

  return (
    <DashboardLayout>
      <div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard Department Admin</h1>
            <p className="mt-1 text-sm text-gray-600">
              Selamat datang, <span className="font-medium">{user?.fullname || user?.username || 'Admin'}</span>
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Departemen: <span className="font-medium">{user?.Department?.name || 'N/A'}</span>
            </p>
          </div>
        </div>
        
        {loading ? (
          <div className="mt-6 text-center flex justify-center items-center h-[60vh]">
            <LoadingAnimation />
          </div>
        ) : (
          <>
            <div className="mt-6">
              <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2">
                {stats.map((item) => (
                  <div key={item.name} className="px-4 py-5 bg-gold-1 shadow rounded-lg overflow-hidden sm:p-6 hover:shadow-md transition duration-150">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-12 w-12 rounded-md bg-black-1 text-gold-1 flex items-center justify-center">
                        {renderIcon(item.icon)}
                      </div>
                      <div className="ml-5">
                        <dt className="text-sm font-medium text-black-1 truncate">{item.name}</dt>
                        <dd className="mt-1 text-3xl font-semibold text-black-1">{item.stat}</dd>
                      </div>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
            
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="bg-gold-1 shadow rounded-lg overflow-hidden">
                <div className="flex items-center justify-between px-6 py-5 border-b border-black-1">
                  <h2 className="text-lg font-medium text-black-1 flex items-center">
                    <span className="mr-2 text-black-1"><CalendarIcon /></span>
                    Kegiatan Terbaru
                  </h2>
                  <Link to="/dashboard/jejak-aksi" className="text-sm text-black-1 hover:text-black-2 flex items-center">
                    Lihat semua
                    <ArrowRightIcon />
                  </Link>
                </div>
                <div className="px-6 pb-4">
                  <div className="overflow-hidden">
                    <div className="flow-root">
                      {kegiatanData.length === 0 ? (
                        <p className="text-center py-4">Tidak ada kegiatan tersedia</p>
                      ) : (
                        <ul className=" divide-y divide-black-2">
                          {kegiatanData.slice(0, 4).map((activity) => {
                            const status = getEventStatus(activity);
                            return (
                              <li key={activity.id} className="hover:bg-gold-2/65">
                                <Link to={`/dashboard/jejak-aksi/edit/${activity.id}`} className="inline-flex items-center w-full px-2.5 py-4 text-sm text-black-1 ">
                                <div className="flex items-center space-x-4 w-full">
                                  <div className="flex-shrink-0">
                                    <span className={`inline-flex items-center justify-center h-10 w-10 rounded-full ${
                                      status === 'Selesai' ? 'bg-green-100 text-green-700' :
                                      status === 'Berlangsung' ? 'bg-blue-100 text-blue-700' :
                                      'bg-yellow-100 text-yellow-700'
                                    }`}>
                                      {status === 'Selesai' ? (
                                        <CheckIcon />
                                      ) : status === 'Berlangsung' ? (
                                        <ClockIcon />
                                      ) : (
                                        <WarningIcon />
                                      )}
                                    </span>
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-semibold text-black-1">{activity.title}</p>
                                    <p className="truncate text-xs text-black-1">{formatDate(activity.createdAt)}</p>
                                  </div>
                                  <div>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                      status === 'Selesai' ? 'bg-green-100 text-green-800' :
                                      status === 'Berlangsung' ? 'bg-blue-100 text-blue-800' :
                                      'bg-yellow-100 text-yellow-800'
                                    }`}>
                                      {status}
                                    </span>
                                  </div>
                                </div>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gold-1 shadow rounded-lg overflow-hidden">
                <div className="flex items-center justify-between px-6 py-5 border-b border-black-1">
                  <h2 className="text-lg font-medium text-black-1 flex items-center">
                    <span className="mr-2 text-black-1"><NewspaperIcon /></span>
                    Kajian Terbaru
                  </h2>
                  <Link to="/dashboard/ruang-baca" className="text-sm text-black-1 hover:text-black-2 flex items-center">
                    Lihat semua
                    <ArrowRightIcon />
                  </Link>
                </div>
                <div className="px-6 pb-4">
                  <div className="overflow-hidden">
                    <div className="flow-root">
                      {kajianData.length === 0 ? (
                        <p className="text-center py-4">Tidak ada kajian tersedia</p>
                      ) : (
                        <ul className="divide-y divide-black-2">
                          {kajianData.slice(0, 4).map((article) => (
                            <li key={article.id} className="py-4">
                              <div className="flex items-center space-x-4">
                                <div className="flex-shrink-0">
                                  <div className="h-10 w-10 rounded-full bg-black-1 flex items-center justify-center text-gold-1">
                                    <PencilIcon />
                                  </div>
                                </div>
                                <div className="min-w-0 flex-1">
                                  <Link to={`/dashboard/ruang-baca/edit/${article.id}`} className="truncate text-sm font-semibold text-black-1">
                                    <p className="truncate text-sm font-semibold text-black-1 hover:underline">{article.title}</p>
                                  </Link>
                                  <div className="flex items-center text-xs text-black-1">
                                    {article.Department ? (
                                      <>
                                        <span>{article.Department.name || 'Admin'}</span>
                                        <span className="mx-1">&middot;</span>
                                        <span>{formatDate(article.createdAt)}</span>
                                      </>
                                    ) : (
                                      <>
                                        <span>Admin</span>
                                        <span className="mx-1">&middot;</span>
                                        <span>N/A</span>
                                      </>
                                    )}
                                  </div>
                                </div>
                                <div>
                                  <Link to={`/dashboard/ruang-baca/edit/${article.id}`} className="inline-flex items-center shadow-sm px-2.5 py-0.5 text-sm leading-5 font-medium rounded-full text-white bg-black-1 hover:bg-black-2">
                                    Edit
                                  </Link>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        
        <div className="mt-8">
          <div className="flex items-center mb-6">
            <span className="mr-2 text-black-1"><LightningIcon /></span>
            <h2 className="text-lg font-medium text-black-1">Aksi Cepat</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Link
              to="/dashboard/ruang-baca/add"
              className="relative block p-6 bg-gold-1 border border-black-1 rounded-lg shadow-sm hover:shadow-md hover:border-gold-2 transition duration-150"
            >
              <div className="flex items-center h-full">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-black-1 flex items-center justify-center text-gold-1">
                  <NewspaperIcon />
                </div>
                <div className="ml-4">
                  <p className="text-base font-semibold text-black-1">Tambah Artikel</p>
                  <p className="mt-1 text-xs text-black-1">Buat artikel baru</p>
                </div>
              </div>
            </Link>
            
            <Link
              to="/dashboard/jejak-aksi/add"
              className="relative block p-6 bg-gold-1 border border-black-1 rounded-lg shadow-sm hover:shadow-md hover:border-gold-2 transition duration-150"
            >
              <div className="flex items-center h-full">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-black-1 flex items-center justify-center text-gold-1">
                  <CalendarIcon />
                </div>
                <div className="ml-4">
                  <p className="text-base font-semibold text-black-1">Tambah Kegiatan</p>
                  <p className="mt-1 text-xs text-black-1">Jadwalkan kegiatan baru</p>
                </div>
              </div>
            </Link>
            
            <Link
              to="/dashboard/tautan-cepat/add"
              className="relative block p-6 bg-gold-1 border border-black-1 rounded-lg shadow-sm hover:shadow-md hover:border-gold-2 transition duration-150"
            >
              <div className="flex items-center h-full">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-black-1 flex items-center justify-center text-gold-1">
                  <LinkIcon />
                </div>
                <div className="ml-4">
                  <p className="text-base font-semibold text-black-1">Tambah Tautan Cepat</p>
                  <p className="mt-1 text-xs text-black-1">Buat tautan cepat baru</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboardPage;
