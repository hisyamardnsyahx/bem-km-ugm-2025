import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import bemkm25Logo from '../../assets/img/bemkm25-logo-text-dark.svg';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isArticleDropdownOpen, setIsArticleDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };
  
  const isArticleActive = () => {
    return location.pathname === '/jejak-aksi' || location.pathname === '/ruang-baca';
  };
  
  const isProfileActive = () => {
    return location.pathname === '/struktur' || location.pathname === '/kabinet';
  };

  return (
    <header className="bg-gradient-to-r from-[#DBBA7B] to-[#BC9A56] shadow-sm sticky font-poppins top-0 left-0 py-2  right-0 z-50 transition-all duration-500 ease-in-out">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between transition-all duration-500 ease-in-out ${
          isScrolled ? 'h-12' : 'h-16'
        }`}>
          <div className="flex items-center justify-between w-full">
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center">
                <img 
                  src={bemkm25Logo} 
                  alt="BEMKM25 Logo" 
                  className={`w-auto mr-2 transition-all duration-500 ease-in-out ${
                    isScrolled ? 'h-[32px]' : 'h-[40px]'
                  }`} 
                />
              </Link>
            </div>
            
            <nav className="hidden md:ml-10 md:flex md:space-x-8">
              <Link 
                to="/" 
                className={`inline-flex items-center rounded-[25px] px-[16px] py-2 text-sm font-medium text-black transition-all duration-300 ${
                  isScrolled ? 'text-xs' : 'text-sm'
                } ${isActive('/') ? 'bg-gold-1' : 'hover:bg-gold-1'}`}
              >
                Beranda
              </Link>

              <div 
                className="relative w-24"
                onMouseEnter={() => setIsProfileDropdownOpen(true)}
                onMouseLeave={() => setIsProfileDropdownOpen(false)}
              >       
                <div className={`absolute top-0 group rounded-[15px] overflow-hidden transition-all ease-in-out duration-300 ${isProfileDropdownOpen && 'z-10 w-44 shadow-lg bg-[#DBBA7B]'}`}>
                  <div 
                    className={`inline-flex items-center justify-between cursor-pointer rounded-[25px] px-[16px] py-2 font-medium text-black transition-all duration-300 ${
                      isScrolled ? 'text-xs' : 'text-sm'
                    } ${isProfileDropdownOpen ? 'w-44' : 'w-24'} ${isProfileActive() ? 'bg-gold-1' : 'hover:bg-gold-1'}`}
                  >
                    Profil
                    <svg className={`ml-1 h-4 w-4 transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                  {isProfileDropdownOpen && (
                    <div className="py-2">
                      <Link 
                        to="/struktur" 
                        className={`block px-4 py-3 text-sm text-black rounded-[15px] mx-2 mb-1 ${isActive('/struktur') ? 'bg-[#BE9C58] hover:border' : 'hover:bg-gold-2'}`}
                      >
                        Struktur
                      </Link>
                      <Link 
                        to="/kabinet" 
                        className={`block px-4 py-3 text-sm text-black rounded-[15px] mx-2 ${isActive('/kabinet') ? 'bg-[#BE9C58] hover:border' : 'hover:bg-gold-2'}`}
                      >
                        Kabinet
                      </Link>
                    </div>
                  )}
                </div>
              </div>

              <div 
                className="relative w-24"
                onMouseEnter={() => setIsArticleDropdownOpen(true)}
                onMouseLeave={() => setIsArticleDropdownOpen(false)}
              >
                <div className={`absolute top-0 group rounded-[15px] overflow-hidden transition-all ease-in-out duration-300 ${isArticleDropdownOpen && 'z-10 w-44 shadow-lg bg-[#DBBA7B]'}`}>
                  <div 
                    className={`inline-flex items-center justify-between cursor-pointer rounded-[25px] px-[16px] py-2 font-medium text-black transition-all duration-300 ${
                      isScrolled ? 'text-xs' : 'text-sm'
                    } ${isArticleDropdownOpen ? 'w-44' : 'w-24'} ${isArticleActive() ? 'bg-gold-1' : 'hover:bg-gold-1'}`}
                  >
                    Artikel
                    <svg className={`ml-1 h-4 w-4 transform ${isArticleDropdownOpen ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                  {isArticleDropdownOpen && (
                    <div className="py-2">
                      <Link 
                        to="/jejak-aksi" 
                        className={`block px-4 py-3 text-sm text-black rounded-[15px] mx-2 mb-1 ${isActive('/jejak-aksi') ? 'bg-[#BE9C58] hover:border' : 'hover:bg-gold-2'}`}
                      >
                        Jejak Aksi
                      </Link>
                      <Link 
                        to="/ruang-baca" 
                        className={`block px-4 py-3 text-sm text-black rounded-[15px] mx-2 ${isActive('/ruang-baca') ? 'bg-[#BE9C58] hover:border' : 'hover:bg-gold-2'}`}
                      >
                        Ruang Baca
                      </Link>
                    </div>
                  )}
                </div>
              </div>

              <Link 
                to="/tautan-cepat" 
                className={`inline-flex items-center rounded-[25px] px-[16px] py-2 font-medium text-black transition-all duration-300 ${
                  isScrolled ? 'text-xs' : 'text-sm'
                } ${isActive('/tautan-cepat') ? 'bg-gold-1' : 'hover:bg-gold-1'}`}
              >
                Tautan Cepat
              </Link>
            </nav>
          </div>
          
          <div className="hidden md:flex md:items-center">
            {isAuthenticated && (
              <div className="flex items-center space-x-4 ml-8">
                <Link
                  to={'/dashboard'}
                  className={`inline-flex items-center px-3 py-2 border border-transparent leading-4 font-medium rounded-md text-white bg-black-1 hover:bg-black-2 transition-all duration-300 ${
                    isScrolled ? 'text-xs' : 'text-sm'
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={isScrolled ? "20" : "24"}
                    height={isScrolled ? "20" : "24"}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-all duration-300"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="2" />
                    <rect x="14" y="3" width="7" height="7" rx="2" />
                    <rect x="14" y="14" width="7" height="7" rx="2" />
                    <rect x="3" y="14" width="7" height="7" rx="2" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
          
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex cursor-pointer items-center justify-center p-2 rounded-md text-black hover:text-black hover:bg-gold-1 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-800"
            >
              <span className="sr-only">Buka menu</span>
              {isMenuOpen ? (
                <svg className={`transition-all duration-300 ${isScrolled ? 'h-6 w-6' : 'h-8 w-8'}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className={`transition-all duration-300 ${isScrolled ? 'h-6 w-6' : 'h-8 w-8'}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <>
          <div className="md:hidden fixed inset-0 top-[80px] bg-black-1 opacity-80" onClick={() => setIsMenuOpen(false)}></div>
          <div className={`md:hidden fixed right-0 border-t-2 border-[#8F6E31] bg-gradient-to-r from-[#DBBA7B] to-[#BC9A56] shadow-xl w-2/3 h-screen z-50 transition-all duration-300 ease-in-out ${
            isScrolled ? 'top-[64px]' : 'top-[80px]'
          }`}>
            <div className="pt-2 pb-3 space-y-1">
              <Link 
                to="/" 
                className={`block px-4 py-2 mx-4 rounded-4xl text-base font-medium ${isActive('/') ? 'border-gold-3 bg-gold-1 text-black' : 'border-transparent hover:bg-gold-1 hover:border-gray-300 text-black'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Beranda
              </Link>
              <div className="mx-4">
                <button 
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className={`w-full cursor-pointer text-left flex items-center justify-between px-4 py-2 rounded-4xl text-base font-medium ${isProfileActive() ? 'border-gold-3 bg-gold-1 text-black' : 'border-transparent hover:bg-gold-1 hover:border-gray-300 text-black'}`}
                >
                  Profil
                  <svg className={`h-4 w-4 transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              {isProfileDropdownOpen && (
                <div className="pl-6 flex flex-col gap-1">
                  <Link 
                    to="/struktur" 
                    className={`block px-4 py-2 rounded-4xl mx-4 text-base font-medium ${isActive('/struktur') ? 'border-gold-3 bg-gold-1 text-black' : 'border-transparent hover:bg-gold-1 hover:border-gray-300 text-black'}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Struktur
                  </Link>
                  <Link 
                    to="/kabinet" 
                    className={`block px-4 py-2 rounded-4xl mx-4 text-base font-medium ${isActive('/kabinet') ? 'border-gold-3 bg-gold-1 text-black' : 'border-transparent hover:bg-gold-1 hover:border-gray-300 text-black'}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Kabinet
                  </Link>
                </div>
              )}

              <div className="mx-4">
                <button 
                  onClick={() => setIsArticleDropdownOpen(!isArticleDropdownOpen)}
                  className={`w-full cursor-pointer text-left flex items-center justify-between px-4 py-2 rounded-4xl text-base font-medium ${isArticleActive() ? 'border-gold-3 bg-gold-1 text-black' : 'border-transparent hover:bg-gold-1 hover:border-gray-300 text-black'}`}
                >
                  Artikel
                  <svg className={`h-4 w-4 transform ${isArticleDropdownOpen ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
              {isArticleDropdownOpen && (
                <div className="pl-6 flex flex-col gap-1">
                  <Link 
                    to="/jejak-aksi" 
                    className={`block px-4 py-2 rounded-4xl mx-4 text-base font-medium ${isActive('/jejak-aksi') ? 'border-gold-3 bg-gold-1 text-black' : 'border-transparent hover:bg-gold-1 hover:border-gray-300 text-black'}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Jejak Aksi
                  </Link>
                  <Link 
                    to="/ruang-baca" 
                    className={`block px-4 py-2 rounded-4xl mx-4 text-base font-medium ${isActive('/ruang-baca') ? 'border-gold-3 bg-gold-1 text-black' : 'border-transparent hover:bg-gold-1 hover:border-gray-300 text-black'}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Ruang Baca
                  </Link>
                </div>
              )}
              <Link 
                to="/tautan-cepat" 
                className={`block px-4 py-2 rounded-4xl mx-4 text-base font-medium ${isActive('/tautan-cepat') ? 'border-gold-3 bg-gold-1 text-black' : 'border-transparent hover:bg-gold-1 hover:border-gray-300 text-black'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Tautan Cepat
              </Link>
            </div>
            
            {isAuthenticated && (
              <div className="p-4 m-5 rounded-2xl bg-gold-2 flex items-center">
                <div className="flex flex-col">
                  <span className="text-base font-medium text-gray-800">
                    Halo, {user?.username}
                  </span>
                  <Link
                    to={'/dashboard'}
                    className="mt-2 cursor-pointer block text-center px-4 py-2 border border-transparent text-base font-medium rounded-md text-white bg-black-1 hover:bg-gold-1"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
};

export default Navbar;