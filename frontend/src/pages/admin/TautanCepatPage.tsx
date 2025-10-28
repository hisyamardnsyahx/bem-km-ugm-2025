import { useState, useEffect } from 'react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { useApi } from '../../api/useApi';
import type { LinkGet } from '../../types/dto/Link';
import { IconRenderer } from 'rc-fa-icon-picker';
import DataTable, { type Column } from '../../components/admin/DataTable';
import { CopyIcon } from '../../components/icons/Icons';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const TautanCepatPage = () => {
  const { getLinks, deleteLink } = useApi();
  const { user } = useAuth();

  const [linkData, setLinkData] = useState<LinkGet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [copyMessage, setCopyMessage] = useState(false);

  useEffect(() => {
    fetchLinks();
  }, []);

const fetchLinks = async () => {
  try {
    setLoading(true);
    const dataLinks = await getLinks();
    const allLinks = dataLinks.data as LinkGet[];

    const links = allLinks.filter(
      (link) => link.departmentId === user?.departmentId
    );

    setLinkData(links);
  } catch (error) {
    setError("Gagal memuat data links");
    setLoading(false);
  } finally {
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }
};


  const handleDelete = async (postId: string) => {
    try {
      await deleteLink(postId);
      fetchLinks();
      setSuccessMessage('Link berhasil dihapus');

      setTimeout(() => {
        setSuccessMessage(null);
      }, 3000);
    } catch (error) {
      console.error('Error deleting post:', error);
      setError('Gagal menghapus link');

      setTimeout(() => {
        setError(null);
      }, 3000);
    }
  };

  const handleBulkDelete = async (ids: string[]) => {

    try {
      await Promise.all(ids.map(id => deleteLink(id)));
      fetchLinks();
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

  const columns: Column<LinkGet>[] = [
    {
      header: 'Icon',
      accessor: 'icon',
      render: (icon) => (
        <div className="flex items-center justify-center">
          {typeof icon === 'string' && icon ? (
            <IconRenderer iconName={JSON.parse(icon).name} iconType={JSON.parse(icon).type} size="2x" color={JSON.parse(icon).color} />
          ) : (
            <div className="h-10 w-10 rounded-lg bg-black-1 flex items-center justify-center text-gold-1 text-xs border border-dashed border-black-1">
              <IconRenderer iconName="faLink" iconType="fas" size="lg" color="#dbba7b" />
            </div>
          )}
        </div>
      )
    },
    {
      header: 'Tautan',
      accessor: 'title',
      sortable: true,
      render: (_, item) => (
        <div>
          <div className="text-sm font-semibold text-gray-900 line-clamp-1 max-w-xs">
            <Link to={`/tautan-cepat`} className="hover:underline">
              <p className="truncate">{item.title}</p>
            </Link>
          </div>
          <div className="text-sm text-black-1 line-clamp-2 max-w-xs">
            <p className="truncate">{item.description}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Tipe',
      accessor: 'LinkType',
      sortable: true,
      render: (linkType) => (linkType as { name: string })?.name
    },
    {
      header: 'Url',
      accessor: 'url',
      render: (url) => (
        <div className="relative group flex items-center justify-start">
          <a href={url as string} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {url as string}
          </a>
          <div
            className="hidden group-hover:block hover:bg-black-1 hover:text-gold-1 rounded-md p-1 text-xs text-black-1 cursor-pointer"
            onClick={() => {
              navigator.clipboard.writeText(url as string);
              setCopyMessage(true);
              setTimeout(() => setCopyMessage(false), 2000);
            }}
          >
            <div className="flex items-center">
              <span className={`text-xs group-hover:text-gold-1 text-black-1 mx-2 ${copyMessage ? 'block' : 'hidden'}`}>{copyMessage ? 'Berhasil disalin' : 'Salin'}</span>
              <CopyIcon />
            </div>
          </div>
        </div>
      )
    },
    {
      header: 'Tanggal',
      accessor: 'createdAt',
      sortable: true,
      render: (date) => new Date(date as string).toLocaleDateString()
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
        data={linkData}
        loading={loading}
        onDelete={handleDelete}
        entityName="Tautan Cepat"
        onBulkDelete={handleBulkDelete}
        addEntityLink="/dashboard/tautan-cepat"
      />
    </DashboardLayout>
  );
};

export default TautanCepatPage;