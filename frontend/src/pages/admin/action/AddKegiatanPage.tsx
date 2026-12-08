import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApi } from '../../../api/useApi';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import ActionPageLayout from '../../../components/admin/action/ActionPageLayout';
import FormContainer from '../../../components/admin/action/FormContainer';
import { modules, formats } from './constants';

interface FormData {
  title: string;
  description: string;
  type: string;
  image: string;
}

const AddKegiatanPage = () => {
  const navigate = useNavigate();
  const { createPost, uploadFile } = useApi();
  
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    type: 'KEGIATAN',
    image: ''
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [navigating, setNavigating] = useState<boolean>(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDescriptionChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      description: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      if (previewImage) URL.revokeObjectURL(previewImage);
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleRemoveFile = () => {
    if (previewImage) {
      URL.revokeObjectURL(previewImage);
    }
    setSelectedFile(null);
    setPreviewImage(null);
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      if (previewImage) URL.revokeObjectURL(previewImage);
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setError('Judul kegiatan tidak boleh kosong');
      return;
    }
    if (!formData.description.trim()) {
      setError('Deskripsi kegiatan tidak boleh kosong');
      return;
    }
    try {
      setUploading(true);
      setError(null);
      let uploadedImageFilename = '';
      if (selectedFile) {
        const uploadResponse = await uploadFile(selectedFile);
        if (uploadResponse.data && uploadResponse.data.filename) {
          uploadedImageFilename = uploadResponse.data.filename;
        }
      }
      const dataToSubmit = {
        ...formData,
        images: uploadedImageFilename ? [uploadedImageFilename] : []
      };
      await createPost(dataToSubmit);
      setSuccessMessage('Kegiatan baru berhasil ditambahkan');
      if (previewImage) URL.revokeObjectURL(previewImage);
      setSelectedFile(null);
      setPreviewImage(null);
      setNavigating(true);
      setTimeout(() => {
        navigate('/dashboard/jejak-aksi');
      }, 2000);
    } catch (error) {
      console.error('Error saving post:', error);
      setError('Gagal menyimpan data kegiatan');
    } finally {
      setUploading(false);
    }
  };

  const handleCancel = () => {
    if (previewImage) URL.revokeObjectURL(previewImage);
    setSelectedFile(null);
    setPreviewImage(null);
    setNavigating(true);
    navigate('/dashboard/jejak-aksi');
  };

  return (
    <ActionPageLayout
      pageTitle="Tambah Kegiatan Baru"
      pageDescription="Buat kegiatan baru untuk Jejak Aksi BEM KM"
      isLoading={uploading || navigating}
      loadingMessage={uploading ? 'Menyimpan...' : 'Navigasi...'}
      successMessage={successMessage}
      errorMessage={error}
    >
      <FormContainer
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isSubmitting={uploading}
        submitButtonText="Tambah Kegiatan"
      >
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Judul Kegiatan
          </label>
          <input
            type="text"
            name="title"
            id="title"
            value={formData.title}
            onChange={handleInputChange}
            required
            className="mt-1 p-2 font-serif font-bold focus:ring-gold-2 focus:border-gold-2 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Gambar
          </label>
          <div
            className={`mt-2 flex justify-center relative overflow-hidden px-6 pt-5 pb-6 border-2 border-dashed rounded-md ${
              isDragging ? 'border-gold-2 bg-gold-1/10' : 'border-gray-300'
            }`}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {previewImage ? (
              <div className="flex flex-col items-center gap-2 w-full">
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-full max-h-64 object-contain rounded-md mx-auto"
                />
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  className="mt-2 px-3 py-1 bg-red-500 text-white rounded text-xs"
                >
                  Hapus Gambar
                </button>
              </div>
            ) : (
              <div className="space-y-1 text-center w-full">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="flex text-sm text-gray-600 justify-center">
                  <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-gold-2 hover:text-gold-1 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-gold-2">
                    <span>Pilih file gambar</span>
                    <input id="file-upload" name="file-upload" type="file" accept="image/*" required className="sr-only" onChange={handleFileChange} />
                  </label>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, JPEG, atau GIF</p>
              </div>
            )}
          </div>
        </div>
        
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Deskripsi Kegiatan
          </label>
          <div className="mt-1">
            <ReactQuill
              theme="snow"
              value={formData.description}
              onChange={handleDescriptionChange}
              modules={modules}
              formats={formats}
              className="min-h-64 pb-12 rounded-lg"
            />
          </div>
        </div>
      </FormContainer>
    </ActionPageLayout>
  );
};

export default AddKegiatanPage; 