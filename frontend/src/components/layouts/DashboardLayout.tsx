import type { ReactNode } from 'react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getIcon, LogoutIcon, PlusIcon } from '../icons/Icons';
import bemkm25Logo from '../../assets/img/bemkm25-logo.svg';

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [currentYear] = useState(new Date().getFullYear());
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  const navigation = user?.role === "DEPARTMENT_ADMIN" ? [
    { name: 'Dashboard', href: '/dashboard/department', icon: 'HomeIcon' },
    { name: 'Jejak Aksi', href: '/dashboard/jejak-aksi', icon: 'CalendarIcon' },
    { name: 'Ruang Baca', href: '/dashboard/ruang-baca', icon: 'PhotographIcon' },
    { name: 'Tautan Cepat', href: '/dashboard/tautan-cepat', icon: 'LinkIcon' },
  ] : [
    { name: 'Dashboard', href: '/dashboard/super-admin', icon: 'HomeIcon' },
    { name: 'Kelola User', href: '/dashboard/users', icon: 'UsersGroupIcon' },
    { name: 'Kelola Departemen', href: '/dashboard/departement', icon: 'BuildingOfficeIcon' },
  ];
  
  const addMenuItems = [
    { name: 'Tambah Jejak Aksi', href: '/dashboard/jejak-aksi/add', icon: 'CalendarIcon' },
    { name: 'Tambah Ruang Baca', href: '/dashboard/ruang-baca/add', icon: 'PhotographIcon' },
    { name: 'Tambah Tautan Cepat', href: '/dashboard/tautan-cepat/add', icon: 'LinkIcon' },
  ];
  
  const isActive = (path: string) => location.pathname.includes(path);
  
  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  return (
    <div className="min-h-screen bg-gray-100 font-poppins">
      {/* Desktop sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
        <div className="flex flex-col flex-1 min-h-0 bg-gradient-to-b from-black-1 to-black-2">
          <div className="flex items-center h-16 flex-shrink-0 px-4 bg-black-1">
            <div className="text-xl font-bold text-white flex items-center">
              <Link to="/" className="flex items-center">
                <img src={bemkm25Logo} alt="BEMKM25 Logo" className="h-[40px] w-auto mr-2" />
                <span className="text-md font-cromlin-bold">
                  ADMIN
                </span>
              </Link>
              <span className="ml-2 text-sm font-normal text-black-1 bg-gold-1 px-2 py-1 rounded">
                Portal
              </span>
            </div>
          </div>
          <div className="flex-1 flex flex-col overflow-y-auto">
            <div className="px-4 py-4">
              <div className="bg-gold-2 rounded-lg p-4 mb-6 shadow-lg">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-gold-1">
                      <span className="text-lg font-medium leading-none text-black-1">
                        {user?.username ? user.username.charAt(0).toUpperCase() : '?'}
                      </span>
                    </span>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-semibold text-black-1 max-w-32 overflow-hidden text-ellipsis">
                      {user?.fullname || user?.username || 'Pengguna'}
                    </p>
                    <p className="text-xs text-black-1 max-w-32 overflow-hidden text-ellipsis">
                      {user?.email || 'Tidak ada email'}
                    </p>
                    {user?.departmentId && (
                      <p className="text-xs text-black-1 mt-1">
                        <span className="px-2 py-0.5 bg-gold-1 rounded-full text-xs">
                          {user?.departmentId.slice(0, 10)}
                        </span>
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  <button
                    onClick={handleLogout}
                    className="w-full cursor-pointer flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-black-1 hover:bg-black-2 transition duration-150"
                  >
                    <span className="mr-2"><LogoutIcon /></span>
                    Logout
                  </button>
                </div>
              </div>
            </div>
            
            <nav className="flex-1 px-4 py-4 space-y-8">
              <div>
                <h3 className="text-xs font-semibold text-gold-1 uppercase tracking-wider">
                  Menu Admin
                </h3>
                <div className="mt-2 space-y-1">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`${
                        isActive(item.href)
                          ? 'bg-gold-1 text-black-1'
                          : 'text-gold-1 hover:bg-gold-2 hover:text-black-1'
                      } group flex items-center px-3 py-2 text-sm font-medium rounded-md transition duration-150`}
                    >
                      <span className="mr-3">{getIcon(item.icon)}</span>
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
            
            <div className="px-4 py-4 text-center text-xs text-gold-1">
              © {currentYear} BEM KM UGM Portal<br/>
              <span className="opacity-50">Version 1.0.1</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Sidebar */}
      <div className="md:hidden bg-black-1 shadow-md">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img src={bemkm25Logo} alt="BEMKM25 Logo" className="h-8 w-auto mr-2" />
              <span className="text-white font-cromlin-bold text-lg">ADMIN</span>
            </Link>
            <span className="ml-2 text-xs font-normal text-black-1 bg-gold-1 px-2 py-1 rounded">
              Portal
            </span>
          </div>
          
          <div className="relative">
            <button
              onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              className="flex items-center justify-center h-8 w-8 rounded-full bg-gold-1 focus:outline-none focus:ring-2 focus:ring-gold-2"
            >
              <span className="text-sm font-medium text-black-1">
                {user?.username ? user.username.charAt(0).toUpperCase() : '?'}
              </span>
            </button>
            
            {profileDropdownOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-gold-2 rounded-lg shadow-lg border border-gold-1 z-50">
                <div className="p-4">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-gold-1">
                        <span className="text-lg font-medium leading-none text-black-1">
                          {user?.username ? user.username.charAt(0).toUpperCase() : '?'}
                        </span>
                      </span>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-semibold text-black-1">
                        {user?.fullname || user?.username || 'Pengguna'}
                      </p>
                      <p className="text-xs text-black-1">
                        {user?.email || 'Tidak ada email'}
                      </p>
                      {user?.departmentId && (
                        <p className="text-xs text-black-1 mt-1">
                          <span className="px-2 py-0.5 bg-gold-1 rounded-full text-xs">
                            {user?.departmentId.slice(0, 10)}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-black-1 hover:bg-black-2 transition duration-150"
                  >
                    <span className="mr-2"><LogoutIcon /></span>
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {profileDropdownOpen && (
        <div 
          className="fixed inset-0 z-40 md:hidden" 
          onClick={() => setProfileDropdownOpen(false)}
        />
      )}

      {addMenuOpen && (
          <div
            className="fixed inset-0 z-30 md:hidden"
            onClick={() => setAddMenuOpen(false)}
          />
      )}
      
      <div className="md:pl-64 flex flex-col flex-1">
        <main className="flex-1 bg-gold-2 min-h-screen pb-20 md:pb-0">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
      
      {/* Bottom Navigation Mobile */}
      {user?.role === "DEPARTMENT_ADMIN" ? (
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-black-1 border-t border-gold-1 z-30">
        <div className="grid grid-cols-5 h-16">
          <Link
            to={navigation[0].href}
            className={`${
              isActive(navigation[0].href)
                ? 'text-gold-1 bg-black-2'
                : 'text-gold-2 hover:text-gold-1'
            } flex flex-col items-center justify-center py-2 transition duration-150`}
          >
            <span className="text-2xl mb-1">
              {getIcon(navigation[0].icon)}
            </span>
            <span className="text-xs font-semibold text-center">
              Home
            </span>
          </Link>

          <Link
            to={navigation[1].href}
            className={`${
              isActive(navigation[1].href)
                ? 'text-gold-1 bg-black-2'
                : 'text-gold-2 hover:text-gold-1'
            } flex flex-col items-center justify-center py-2 transition duration-150`}
          >
            <span className="text-lg mb-1">
              {getIcon(navigation[1].icon)}
            </span>
            <span className="text-xs text-center">
              Jejak
            </span>
          </Link>

          <div className="relative flex flex-col items-center justify-center">
             <button 
               onClick={() => setAddMenuOpen(!addMenuOpen)}
               className="flex flex-col cursor-pointer items-center justify-center py-2 transition duration-150 text-gold-2 hover:text-gold-1 focus:outline-none"
             >
               <span className="h-12 w-12 mb-1 flex items-center justify-center bg-gold-1 rounded-lg">
                 <PlusIcon className="h-12 w-12 text-black-1" />
               </span>
             </button>

            {addMenuOpen && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-black-2 border border-gold-1 rounded-lg shadow-lg z-40 p-2">
                <div className="space-y-1">
                  {addMenuItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setAddMenuOpen(false)}
                      className="group flex items-center w-full text-left px-3 py-2 text-sm font-medium rounded-md text-gold-1 hover:bg-gold-1 hover:text-black-1 transition duration-150"
                    >
                      <span className="mr-3">{getIcon(item.icon)}</span>
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to={navigation[2].href}
            className={`${
              isActive(navigation[2].href)
                ? 'text-gold-1 bg-black-2'
                : 'text-gold-2 hover:text-gold-1'
            } flex flex-col items-center justify-center py-2 transition duration-150`}
          >
            <span className="text-lg mb-1">
              {getIcon(navigation[2].icon)}
            </span>
            <span className="text-xs text-center">
              Ruang
            </span>
          </Link>

          <Link
            to={navigation[3].href}
            className={`${
              isActive(navigation[3].href)
                ? 'text-gold-1 bg-black-2'
                : 'text-gold-2 hover:text-gold-1'
            } flex flex-col items-center justify-center py-2 transition duration-150`}
          >
            <span className="text-lg mb-1">
              {getIcon(navigation[3].icon)}
            </span>
            <span className="text-xs text-center">
              Tautan
            </span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-black-1 border-t border-gold-1 z-30">
          <div className="grid grid-cols-3 h-16">
            <Link 
              to={navigation[0].href} 
              className={`${
                isActive(navigation[0].href)
                  ? 'text-gold-1 bg-black-2'
                  : 'text-gold-2 hover:text-gold-1'
              } flex flex-col items-center justify-center py-2 transition duration-150`}>
              <span className="text-2xl mb-1">{getIcon(navigation[0].icon)}</span>
              <span className="text-xs font-semibold text-center">Home</span>
            </Link>
            <Link 
              to={navigation[1].href} 
              className={`${
                isActive(navigation[1].href)
                  ? 'text-gold-1 bg-black-2'
                  : 'text-gold-2 hover:text-gold-1'
              } flex flex-col items-center justify-center py-2 transition duration-150`}>
              <span className="text-2xl mb-1">{getIcon(navigation[1].icon)}</span>
              <span className="text-xs font-semibold text-center">Kelola User</span>
            </Link>

            {/* <div className="relative flex flex-col items-center justify-center">
             <button 
               onClick={() => setAddMenuOpen(!addMenuOpen)}
               className="flex flex-col cursor-pointer items-center justify-center py-2 transition duration-150 text-gold-2 hover:text-gold-1 focus:outline-none"
             >
               <span className="h-12 w-12 mb-1 flex items-center justify-center bg-gold-1 rounded-lg">
                 <PlusIcon className="h-12 w-12 text-black-1" />
               </span>
             </button>

            {addMenuOpen && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-black-2 border border-gold-1 rounded-lg shadow-lg z-40 p-2">
                <div className="space-y-1">
                  {addMenuItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setAddMenuOpen(false)}
                      className="group flex items-center w-full text-left px-3 py-2 text-sm font-medium rounded-md text-gold-1 hover:bg-gold-1 hover:text-black-1 transition duration-150"
                    >
                      <span className="mr-3">{getIcon(item.icon)}</span>
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div> */}
            <Link 
              to={navigation[2].href} 
              className={`${
                isActive(navigation[2].href)
                  ? 'text-gold-1 bg-black-2'
                  : 'text-gold-2 hover:text-gold-1'
              } flex flex-col items-center justify-center py-2 transition duration-150`}
              >
              <span className="text-2xl mb-1">{getIcon(navigation[2].icon)}</span>
              <span className="text-xs font-semibold text-center">Kelola Department</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;