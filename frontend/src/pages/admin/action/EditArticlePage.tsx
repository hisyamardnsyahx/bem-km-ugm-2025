import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApi } from '../../../api/useApi';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import ConfirmationModal from '../../../components/common/ConfirmationModal';
import ActionPageLayout from '../../../components/admin/action/ActionPageLayout';
import FormContainer from '../../../components/admin/action/FormContainer';
import { modules, formats } from './constants';
import ErrorPage from '../../../components/common/ErrorPage';
import LoadingAnimation from '../../../components/common/LoadingAnimation';
import { getImageURL } from '../../../utils/imageConfig';

interface FormData {
  title: string;
  description: string;
  type: string;
  images: string[];
}

interface PostMedia {
  id: string;
  path: string;
}

interface ArtikelPost {
  id: string;
  title: string;
  description: string;
  type: string;
  PostMedia: PostMedia[];
  createdAt: string;
  updatedAt: string;
}

enum ConfirmType {
  Save = 'save',
}

const EditArticlePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPostById, updatePost, uploadFile, deleteUploadedFile } = useApi();

  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    type: 'KAJIAN',
    images: []
  });
  const [originalPost, setOriginalPost] = useState<ArtikelPost | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [navigating, setNavigating] = useState<boolean>(false);
  const [confirmState, setConfirmState] = useState<ConfirmType | null>(null);
  const [pendingSubmit, setPendingSubmit] = useState<() => void>(() => () => {});

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const response = await getPostById(id);
        const post = response.data as ArtikelPost;
        if (post.type !== 'KAJIAN') {
          setError('Artikel tidak ditemukan');
          navigate('/dashboard/ruang-baca');
          return;
        }
        setOriginalPost(post);
        setFormData({
          title: post.title,
          description: post.description,
          type: 'KAJIAN',
          images: post.PostMedia.map((media: PostMedia) => media.path) || []
        });
        setLoading(false);
      } catch (error) {
        setError('Gagal memuat data artikel');
        setLoading(false);
      }
    };
    fetchPost();
  }, [id, navigate]);

  useEffect(() => {
    return () => {
      if (previewImage?.startsWith('blob:')) {
        URL.revokeObjectURL(previewImage);
      }
    };
  }, [previewImage]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDescriptionChange = (value: string) => {
    setFormData(prev => ({ ...prev, description: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      setError('File harus berupa gambar');
      return;
    }
    if (previewImage?.startsWith('blob:')) {
      URL.revokeObjectURL(previewImage);
    }
    setSelectedFile(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handleRemoveFile = () => {
    if (previewImage?.startsWith('blob:')) {
      URL.revokeObjectURL(previewImage);
    }
    setSelectedFile(null);
    setPreviewImage(null);
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      setError('File harus berupa gambar');
      return;
    }
    if (previewImage?.startsWith('blob:')) {
      URL.revokeObjectURL(previewImage);
    }
    setSelectedFile(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handleRemoveImage = async (filename: string) => {
    try {
      if (filename) {
        await deleteUploadedFile(filename);
        setFormData(prev => ({
          ...prev,
          images: prev.images.filter(img => img !== filename)
        }));
      }
    } catch (error) {
      setError('Gagal menghapus gambar');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPendingSubmit(() => confirmedSubmit);
    setConfirmState(ConfirmType.Save);
  };

  const confirmedSubmit = async () => {
    setConfirmState(null);
    if (!formData.title.trim()) {
      setError('Judul artikel tidak boleh kosong');
      setUploading(false);
      return;
    }
    if (!formData.description.trim()) {
      setError('Deskripsi artikel tidak boleh kosong');
      setUploading(false);
      return;
    }
    try {
      setUploading(true);
      setError(null);
      let uploadedImageFilenames: string[] = [...formData.images];
      if (selectedFile) {
        if (originalPost && originalPost.PostMedia.length > 0) {
          const oldImagePath = originalPost.PostMedia[0].path;
          await handleRemoveImage(oldImagePath);
          const uploadResponse = await uploadFile(selectedFile);
          const newFilename = uploadResponse.data?.filename;
          if (newFilename) {
            uploadedImageFilenames = [newFilename];
          }
        } else {
          const uploadResponse = await uploadFile(selectedFile);
          const newFilename = uploadResponse.data?.filename;
          if (newFilename) {
            uploadedImageFilenames.push(newFilename);
          }
        }
      }

      const postData = {
        ...formData,
        images: uploadedImageFilenames
      };

      if (id) {
        await updatePost(id, postData);
        setSuccessMessage('Artikel berhasil diperbarui!');
        if (previewImage?.startsWith('blob:')) {
          URL.revokeObjectURL(previewImage);
        }
        setSelectedFile(null);
        setPreviewImage(null);
      }

      setUploading(false);
      setPendingSubmit(() => () => {});
      setNavigating(true);
      setTimeout(() => {
        navigate('/dashboard/ruang-baca');
      }, 1000);

    } catch (error) {
      setError('Gagal menyimpan artikel');
      setUploading(false);
      setPendingSubmit(() => () => {});
    }
  };

  const handleCancel = () => {
    if (previewImage?.startsWith('blob:')) {
      URL.revokeObjectURL(previewImage);
    }
    setSelectedFile(null);
    setPreviewImage(null);
    setNavigating(true);
    navigate('/dashboard/ruang-baca');
  };

  if (!originalPost && !loading) {
    return <ErrorPage
      code={404}
      message="Artikel tidak ditemukan"
    />;
  }

  return (
    <>
      <ActionPageLayout
        pageTitle="Edit Artikel"
        pageDescription="Edit artikel di Ruang Baca BEM KM"
        isLoading={uploading || navigating}
        loadingMessage={uploading ? "Menyimpan..." : "Navigasi..."}
        successMessage={successMessage}
        errorMessage={error}
      >
        <FormContainer
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isSubmitting={uploading}
          submitButtonText="Simpan Perubahan"
        >
          {loading ? (
            <div className="mt-6 text-center flex justify-center items-center h-[60vh]">
              <LoadingAnimation />
            </div>
          ) : (
            <>
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
              Judul Artikel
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
            
            {formData.images && formData.images.length > 0 && (
              <div className="mt-2">
                <div className="mt-2 relative">
                  <img
                    src={getImageURL(formData.images[0])}
                    alt="Gambar artikel"
                    className="w-full object-cover max-h-64 rounded-md mx-auto"
                  />
                </div>
              </div>
            )}

            <label className="block text-sm mt-4 font-medium text-gray-700">
              Gambar Baru (opsional)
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
                <div className="relative w-full">
                  <img
                    src={previewImage}
                    alt="Preview"
                    className="w-full max-h-64 object-cover rounded-md mx-auto"
                  />
                  <div className="mt-2 text-sm text-center flex justify-center items-center gap-2">
                    <button
                      type="button"
                      className="bg-gold-2 text-white rounded-md px-2 py-1 cursor-pointer flex items-center justify-center"
                      onClick={handleRemoveFile}
                    >
                      Hapus Gambar
                    </button>
                    <span className="text-sm text-gray-500">untuk membatalkan perubahan, atau</span>
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-gold-1 hover:text-gold-2 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-gold-2"
                    >
                      <span>ganti gambar</span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        accept="image/*"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>
                </div>
              ) : (
                <div className="space-y-1 text-center">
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
                  <div className="flex flex-col sm:flex-row text-sm text-gray-600 justify-center">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-gold-1 hover:text-gold-2 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-gold-2"
                    >
                      <span>{formData.images.length > 0 ? 'Ganti gambar' : 'Upload gambar'}</span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        accept="image/*"
                        onChange={handleFileChange}
                      />
                    </label>
                    <p className="pl-1">atau drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    PNG, JPG, GIF up to 10MB
                  </p>
                </div>
              )}
            </div>
            {selectedFile && (
              <div className="mt-2">
                <h4 className="text-sm font-medium text-gray-700">File terpilih:</h4>
                <div className="mt-2 py-2 flex justify-between items-center">
                  <span className="text-sm truncate max-w-xs">{selectedFile.name}</span>
                  <span className="text-sm text-gray-500">
                    {(selectedFile.size / 1024).toFixed(2)} KB
                  </span>
                </div>
              </div>
            )}
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Artikel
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
          </>
          )}
        </FormContainer>
      </ActionPageLayout>
      <ConfirmationModal
        isOpen={confirmState !== null}
        title={'Simpan Perubahan'}
        message={'Apakah kamu yakin ingin menyimpan perubahan pada artikel ini?'}
        onCancel={() => {
          setConfirmState(null);
          setUploading(false);
        }}
        onConfirm={pendingSubmit}
      />
    </>
  );
};

export default EditArticlePage;