import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../../../api/useApi';
import type { LinkPost } from '../../../types/dto/Link';

import { IconPicker, IconRenderer, useIconPicker } from 'rc-fa-icon-picker';
import ActionPageLayout from '../../../components/admin/action/ActionPageLayout';
import FormContainer from '../../../components/admin/action/FormContainer';

const AddTautanCepatPage = () => {
  const navigate = useNavigate();
  const { createLink, getLinkTypes } = useApi();
  const [linkTypes, setLinkTypes] = useState<{ data: string[] } | null>(null);
  const [isNewLinkType, setIsNewLinkType] = useState(false);
    
  const [formData, setFormData] = useState<LinkPost>({
    title: '',
    description: '',
    url: '',
    icon: '',
    LinkType: 'Dokumen Umum'
  });
  
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [navigating, setNavigating] = useState<boolean>(false);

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
    fetchLinkTypes();
  }, []);

  useEffect(() => {
    if (selectedIcon) {
      const iconString = JSON.stringify({
        name: selectedIcon.icon,
        type: selectedIcon.type,
        color: selectedIcon.color || '#ffffff'
      });
      setFormData(prev => ({ ...prev, icon: iconString }));
    } else {
      setFormData(prev => ({ ...prev, icon: '' }));
    }
  }, [selectedIcon]);

  useEffect(() => {
    setIsNewLinkType(false);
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
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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
  };

  const handleLinkTypeSelect = (type: string) => {
    setLinkTypeInput(type);
    setFormData(prev => ({ ...prev, LinkType: type }));
    setShowDropdown(false);
  };

  const handleCreateNewLinkType = () => {
    if (linkTypeInput.trim()) {
      setIsNewLinkType(true);
      setFormData(prev => ({ ...prev, LinkType: linkTypeInput.trim() }));
      setShowDropdown(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.title.trim()) {
      setError('Judul tautan cepat tidak boleh kosong.');
      return;
    }
    if(formData.title.length > TITLE_MAX_LENGTH) {
      setError(`Judul tautan cepat maksimal ${TITLE_MAX_LENGTH} karakter.`);
      return;
    }
    if (!formData.url.trim()) {
        setError('URL tidak boleh kosong.');
        return;
    }
    if (!formData.description.trim()) {
      setError('Deskripsi tautan cepat tidak boleh kosong.');
      return;
    }
    if (!formData.LinkType.trim()) {
      setError('Tipe tautan tidak boleh kosong.');
      return;
    }

    try {
      setUploading(true);
      await createLink(formData);
      setSuccessMessage('Tautan cepat baru berhasil ditambahkan. Anda akan diarahkan...');
      setNavigating(true);
      setTimeout(() => {
        navigate('/dashboard/tautan-cepat');
      }, 2000);
    } catch (err) {
      console.error('Error saving link:', err);
      const errorMessage = (err instanceof Error) ? err.message : 'Gagal menyimpan data tautan cepat. Silakan coba lagi.';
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

  return (
    <ActionPageLayout
      pageTitle="Tambah Tautan Cepat Baru"
      pageDescription="Buat tautan cepat baru untuk ditampilkan di portal."
      isLoading={uploading || navigating}
      loadingMessage={uploading ? 'Menyimpan...' : 'Mengalihkan...'}
      successMessage={successMessage}
      errorMessage={error}
    >
      <FormContainer
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isSubmitting={uploading}
        submitButtonText="Tambah Tautan Cepat"
      >
        <div>
          <div className="flex justify-between items-center">
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Judul Tautan Cepat
            </label>
            <span className={`text-sm font-medium ${
                formData.title.length > TITLE_MAX_LENGTH ? 'text-red-600' : 'text-gray-500'
              }`}
            >
              {formData.title.length}/{TITLE_MAX_LENGTH}
            </span>
          </div>
          <input
            type="text"
            name="title"
            id="title"
            value={formData.title}
            onChange={handleInputChange}
            maxLength={TITLE_MAX_LENGTH}
            required
            className="mt-1 p-2 focus:ring-gold-2 focus:border-gold-2 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
          />
        </div>

        <div className="relative" ref={dropdownRef}>
          <label htmlFor="LinkType" className="block text-sm font-medium text-gray-700">
            Tipe Tautan
          </label>
          <div className="flex items-center relative">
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
            {isNewLinkType && linkTypeInput === formData.LinkType && (
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs bg-gold-2 text-white px-2 py-1 rounded-full">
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
            value={formData.url}
            onChange={handleInputChange}
            required
            placeholder="https://..."
            className="mt-1 p-2 focus:ring-gold-2 focus:border-gold-2 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Icon
          </label>
          <div className="mt-1 flex items-center space-x-4">
            <IconPicker onSelect={handleIconSelect} colorscheme='bemUgm' defaultColor='#DBBA7B' colorPalettes={ { name: "BEM KM Pallete", colors: ['#DBBA7B', '#BC9A56', '#E6CCAF', '#9A4581', '#FDF8F3', '#1B1B1B', '#222222']} } />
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
              value={formData.description}
              onChange={handleInputChange}
              required
              className="mt-1 p-2 focus:ring-gold-2 focus:border-gold-2 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
            />
          </div>
        </div>
      </FormContainer>
    </ActionPageLayout>
  );
};

export default AddTautanCepatPage;