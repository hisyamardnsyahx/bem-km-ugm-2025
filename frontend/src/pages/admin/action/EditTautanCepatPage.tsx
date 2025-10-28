import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApi } from '../../../api/useApi';
import type { LinkPatch } from '../../../types/dto/Link';

import { IconPicker, IconRenderer, useIconPicker } from 'rc-fa-icon-picker';
import ActionPageLayout from '../../../components/admin/action/ActionPageLayout';
import FormContainer from '../../../components/admin/action/FormContainer';
import LoadingAnimation from '../../../components/common/LoadingAnimation';
import ErrorPage from '../../../components/common/ErrorPage';

const EditTautanCepatPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { updateLink, getLinkTypes, getLinkById } = useApi();
  
  const [linkTypes, setLinkTypes] = useState<{ data: string[] } | null>(null);
  const [linkData, setLinkData] = useState<any>(null);
  const [isLoadingLink, setIsLoadingLink] = useState(true);
    
  const [formData, setFormData] = useState<LinkPatch>({
    title: '',
    description: '',
    url: '',
    icon: '',
    LinkType: ''
  });
  
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [navigating, setNavigating] = useState<boolean>(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const [isNewLinkType, setIsNewLinkType] = useState(false);

  const [linkTypeInput, setLinkTypeInput] = useState('');
  const [filteredLinkTypes, setFilteredLinkTypes] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const TITLE_MAX_LENGTH = 45;

  const {
    selectedIcon,
    handleIconSelect,
    clearSelection,
    hasIcon,
    setSelectedIcon,
  } = useIconPicker();

  useEffect(() => {
    const fetchLinkTypes = async () => {
      try {
        const data = await getLinkTypes();
        setLinkTypes(data as { data: string[] });
      } catch (err) {
        console.error('Failed to fetch link types', err);
      }
    };
    const fetchLinkData = async () => {
      if (id) {
        try {
          setIsLoadingLink(true);
          const data = await getLinkById(id);
          setLinkData(data);
        } catch (err) {
          console.error('Failed to fetch link data', err);
        } finally {
          setIsLoadingLink(false);
        }
      }
    };

    fetchLinkTypes();
    fetchLinkData();
  }, [id]);

  useEffect(() => {
    if (linkData?.data && !isInitialized) {
      const link = linkData.data;
      
      setFormData({
        title: link.title || '',
        description: link.description || '',
        url: link.url || '',
        icon: link.icon || '',
        LinkType: link.LinkType?.name || ''
      });

      setLinkTypeInput(link.LinkType?.name || '');

      if (link.icon) {
        try {
          const iconData = JSON.parse(link.icon);
          setSelectedIcon({
            icon: iconData.name,
            type: iconData.type,
            color: iconData.color
          });
        } catch (e) {
          console.warn('Failed to parse icon data:', e);
        }
      }

      setIsInitialized(true);
    }
  }, [linkData, isInitialized, setSelectedIcon]);

  useEffect(() => {
    if (selectedIcon) {
      const iconString = JSON.stringify({
        name: selectedIcon.icon,
        type: selectedIcon.type,
        color: selectedIcon.color || '#ffffff'
      });
      setFormData(prev => ({ ...prev, icon: iconString }));
    } else if (isInitialized) {
      setFormData(prev => ({ ...prev, icon: '' }));
    }
  }, [selectedIcon, isInitialized]);

  useEffect(() => {
    if (linkTypes?.data && linkTypeInput) {
      const filtered = linkTypes.data.filter(type =>
        type.toLowerCase().includes(linkTypeInput.toLowerCase())
      );
      setFilteredLinkTypes(filtered);
    } else {
      setFilteredLinkTypes(linkTypes?.data || []);
    }
  }, [linkTypeInput, linkTypes]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        if (linkTypes?.data.includes(linkTypeInput.trim())) {
          setIsNewLinkType(false);
        }
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [linkTypeInput, linkTypes?.data]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLinkTypeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLinkTypeInput(value);
    setFormData(prev => ({ ...prev, LinkType: value }));
    setShowDropdown(true);
    setIsNewLinkType(false);
  };

  const handleLinkTypeSelect = (type: string) => {
    setLinkTypeInput(type);
    setFormData(prev => ({ ...prev, LinkType: type }));
    setShowDropdown(false);
    setIsNewLinkType(false);
  };

  const handleCreateNewLinkType = () => {
    if (linkTypeInput.trim()) {
      setFormData(prev => ({ ...prev, LinkType: linkTypeInput.trim() }));
      setShowDropdown(false);
      setIsNewLinkType(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!id) {
      setError('ID tautan tidak valid.');
      return;
    }

    if (!formData.title?.trim()) {
      setError('Judul tautan cepat tidak boleh kosong.');
      return;
    }

    if (formData.title && formData.title.length > TITLE_MAX_LENGTH) {
      setError(`Judul tautan cepat maksimal ${TITLE_MAX_LENGTH} karakter.`);
      return;
    }
    
    if (!formData.url?.trim()) {
      setError('URL tidak boleh kosong.');
      return;
    }
    if (!formData.description?.trim()) {
      setError('Deskripsi tautan cepat tidak boleh kosong.');
      return;
    }
    if (!formData.LinkType?.trim()) {
      setError('Tipe tautan tidak boleh kosong.');
      return;
    }

    try {
      setUploading(true);
      await updateLink(id, formData);
      setSuccessMessage('Tautan cepat berhasil diperbarui. Anda akan diarahkan...');
      setNavigating(true);
      setTimeout(() => {
        navigate('/dashboard/tautan-cepat');
      }, 2000);
    } catch (err) {
      console.error('Error updating link:', err);
      const errorMessage = (err instanceof Error) ? err.message : 'Gagal memperbarui data tautan cepat. Silakan coba lagi.';
      setError(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  const handleCancel = () => { 
    setNavigating(true);
    navigate('/dashboard/tautan-cepat', { replace: true });
  };

  const handleClearIcon = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    clearSelection();
  };

  if (!linkData?.data && !isLoadingLink) {
    return (
      <ErrorPage
        code={404}
        message="Tautan Tidak Ditemukan"
      />
    );
  }

  return (
    <ActionPageLayout
      pageTitle="Edit Tautan Cepat"
      pageDescription="Perbarui informasi tautan cepat yang ditampilkan di portal."
      isLoading={uploading || navigating}
      loadingMessage={uploading ? 'Memperbarui...' : 'Mengalihkan...'}
      successMessage={successMessage}
      errorMessage={error}
    >

      {isLoadingLink || !isInitialized ? (
        <div className="mt-6 text-center flex justify-center items-center h-[60vh]">
          <LoadingAnimation />
        </div>
      ) : (
      <FormContainer
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isSubmitting={uploading}
        submitButtonText="Perbarui Tautan Cepat"
      >
        <div>
          <div className="flex justify-between items-center">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Judul Tautan Cepat
            </label>
            <span className={`text-sm font-medium ${
                (formData.title?.length || 0) > TITLE_MAX_LENGTH ? 'text-red-600' : 'text-gray-500'
              }`}
            >
              {formData.title?.length || 0}/{TITLE_MAX_LENGTH}
            </span>
          </div>
          <input
            type="text"
            name="title"
            id="title"
            value={formData.title || ''}
            onChange={handleInputChange}
            required
            className="mt-1 p-2 focus:ring-gold-2 focus:border-gold-2 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
          />
        </div>

        <div className="relative" ref={dropdownRef}>
          <label htmlFor="LinkType" className="block text-sm font-medium text-gray-700">
            Tipe Tautan
          </label>
          <div className="relative">
            <input
              type="text"
              name="LinkType"
              id="LinkType"
              value={linkTypeInput}
              onChange={handleLinkTypeInputChange}
              onFocus={() => setShowDropdown(true)}
              required
              placeholder="Ketik untuk mencari tipe tautan..."
              className="mt-1 p-2 focus:ring-gold-2 focus:border-gold-2 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            />
            {isNewLinkType && linkTypeInput && (
              <span className="text-xs bg-gold-2 text-white px-2 py-1 rounded-full absolute right-2 top-1/2 -translate-y-1/2">
                Baru
              </span>
            )}
          </div>
          
          {showDropdown && (
            <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
              {filteredLinkTypes.length > 0 ? (
                filteredLinkTypes.map((type, index) => (
                  <div
                    key={index}
                    className="cursor-pointer select-none relative py-2 pl-3 pr-9 hover:bg-gold-2 hover:text-white"
                    onClick={() => handleLinkTypeSelect(type)}
                  >
                    {type}
                  </div>
                ))
              ) : (
                linkTypeInput.trim() && (
                  <div
                    className="cursor-pointer select-none relative py-2 pl-3 pr-9 text-gold-2 hover:bg-gold-2 hover:text-white"
                    onClick={handleCreateNewLinkType}
                  >
                    <span className="font-medium">Buat tipe baru: </span>
                    <span className="font-semibold">"{linkTypeInput.trim()}"</span>
                  </div>
                )
              )}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700">
            URL
          </label>
          <input
            type="url"
            name="url"
            id="url"
            value={formData.url || ''}
            onChange={handleInputChange}
            required
            placeholder="https://ugm.ac.id"
            className="mt-1 p-2 focus:ring-gold-2 focus:border-gold-2 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Icon
          </label>
          <div className="mt-1 flex items-center space-x-4">
            <IconPicker onSelect={handleIconSelect} colorscheme='bemUgm' colorPalettes={ { name: "BEM KM Pallete", colors: ['#DBBA7B', '#BC9A56', '#E6CCAF', '#9A4581', '#FDF8F3', '#1B1B1B', '#222222']} } />
            {hasIcon && selectedIcon && (
              <div className="flex-grow flex items-center justify-between p-2 border rounded-md bg-gray-50">
                <div className="flex items-center space-x-3 ml-2">
                  <IconRenderer
                    iconName={selectedIcon.icon}
                    iconType={selectedIcon.type}
                    size="lg"
                    color={selectedIcon.color || '#000'}
                  />
                    <span className="font-mono text-sm text-gray-600">{selectedIcon.icon}</span>
                </div>
                <button
                  type="button"
                  onClick={handleClearIcon}
                  className="p-1 w-8 h-8 rounded-full text-gray-500 hover:bg-red-100 hover:text-red-600 cursor-pointer"
                >
                  <IconRenderer iconName="faClose" iconType="fas" size="lg" color="#ff0000" />
                </button>
              </div>
            )}
          </div>
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Deskripsi Tautan Cepat
          </label>
          <div className="mt-1">
            <textarea
              name="description"
              id="description"
              rows={4}
              value={formData.description || ''}
              onChange={handleInputChange}
              required
              className="mt-1 p-2 focus:ring-gold-2 focus:border-gold-2 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            />
          </div>
        </div>
      </FormContainer>
      )}
    </ActionPageLayout>
  );
};

export default EditTautanCepatPage;