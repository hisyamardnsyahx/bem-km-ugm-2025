import { useNavigate } from 'react-router-dom';
import bemkm25Logo from '../../assets/img/bemkm25-logo.svg';
import MainLayout from '../layouts/MainLayout';

const ErrorPage = ({ code = 404, message = 'Halaman Tidak Ditemukan' }) => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleBackToPrevious = () => {
    navigate(-1);
  };

  return (
    <MainLayout>
      <section className="flex justify-center items-center text-white h-screen">
        <div className="max-w-7xl mx-4 bg-black-1/70 rounded-2xl border-2 border-gold-1 py-16 w-full sm:w-auto sm:p-24 flex flex-col items-center justify-center text-center">
          <img
            src={bemkm25Logo}
            alt="BEM KM Logo"
            className="w-36 h-auto mb-8"
          />
          <h1 className="font-poppins text-5xl font-extrabold tracking-tight sm:text-7xl mb-4">
            {code}
          </h1>
          <p className="font-poppins text-base sm:text-xl mb-8">
            {message}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleBackToPrevious}
              className="font-poppins bg-black-1 hover:bg-black-2 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 cursor-pointer"
            >
              Sebelumnya
            </button>
            <button
              onClick={handleBackToHome}
              className="font-poppins bg-gold-1 hover:bg-gold-2 text-black font-semibold py-3 px-6 rounded-lg transition duration-300 cursor-pointer"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default ErrorPage;