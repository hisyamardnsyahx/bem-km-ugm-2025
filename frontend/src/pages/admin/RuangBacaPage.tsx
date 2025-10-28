import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { useApi } from '../../api/useApi';
import { useAuth } from '../../contexts/AuthContext';
import type { StudyPost, StudyPosts } from '../../types/dto/StudyPost';
import { getImageURL } from '../../utils/imageConfig';
import { stripHtml } from '../../utils/htmlUtils';
import DataTable, { type Column } from '../../components/admin/DataTable';
import { Link } from 'react-router-dom';

const RuangBacaPage = () => {
  const { getKajianPosts, deletePost } = useApi();
  const { user } = useAuth();

  const [artikelData, setArtikelData] = useState<StudyPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchArtikel();
  }, []);

  const fetchArtikel = async () => {
    try {
      setLoading(true);
      const dataRuangBaca = await getKajianPosts();
      const allRuangBaca = dataRuangBaca.data as StudyPosts[];
      const ruangBaca = allRuangBaca.flatMap((item) => item.posts).filter((post) => post.Department?.id === user?.departmentId);

      setArtikelData(ruangBaca);
    } catch (error) {
      setError('Gagal memuat data artikel');
      setLoading(false);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 500);
    }
  };

  const handleDelete = async (postId: string) => {
    try {
      await deletePost(postId);
      fetchArtikel();
      setSuccessMessage('Artikel berhasil dihapus');

      setTimeout(() => {
        setSuccessMessage(null);
      }, 3000);
    } catch (error) {
      setError('Gagal menghapus artikel');

      setTimeout(() => {
        setError(null);
      }, 3000);
    }
  };

  const handleBulkDelete = async (ids: string[]) => {
    try {
      await Promise.all(ids.map(id => deletePost(id)));
      fetchArtikel();
      setSuccessMessage(`${ids.length} link berhasil dihapus`);

      setTimeout(() => {
        setSuccessMessage(null);
      }, 3000);
    } catch (error) {
      console.error('Error deleting links:', error);
      setError('Gagal menghapus beberapa link');

      setTimeout(() => {
        setError(null);
      }, 3000);
    }
  };

  const columns: Column<StudyPost>[] = [
    {
      header: 'Artikel',
      accessor: 'title',
      sortable: true,
      render: (_, item) => (
        <div>
          <div className="text-sm font-semibold text-gray-900 line-clamp-1 max-w-xs">
            <Link to={`/article/${item.id}`} className="hover:underline">
              <p className="truncate">{item.title}</p>
            </Link>
          </div>
          <div className="text-sm text-black-1 line-clamp-2 max-w-xs">
            <p className="truncate">{stripHtml(item.description)}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Tanggal',
      accessor: 'createdAt',
      sortable: true,
      render: (date) => new Date(date as string).toLocaleDateString()
    },
    {
      header: 'Gambar',
      accessor: 'image',
      render: (image, item) => (
        <>
          {typeof image === 'string' && image ? (
            <div className="flex -space-x-1 overflow-hidden">
              <div className="group w-full relative">
                <img
                  className="h-16 w-full rounded-lg object-cover cursor-pointer"
                  src={getImageURL(image)}
                  alt={`Gambar artikel ${item.title}`}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <div className="h-16 w-16 rounded-lg bg-black-1 flex items-center justify-center text-gold-1 text-xs border border-dashed border-black-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7M16 3H8a2 2 0 00-2 2v0a2 2 0 002 2h8a2 2 0 002-2v0a2 2 0 00-2-2z" />
                </svg>
              </div>
              <span className="text-xs text-black-1">Tidak ada gambar</span>
            </div>
          )}
        </>
      )
    }
  ];

  return (
    <DashboardLayout>
      {successMessage && (
        <div className="my-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{successMessage}</span>
        </div>
      )}

      {error && (
        <div className="my-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      <DataTable
        columns={columns}
        data={artikelData}
        loading={loading}
        onDelete={handleDelete}
        onBulkDelete={handleBulkDelete}
        entityName="Ruang Baca"
        addEntityLink="/dashboard/ruang-baca"
      />
    </DashboardLayout>
  );
};

export default RuangBacaPage; 