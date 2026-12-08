import type { ReactNode } from 'react';
import Navbar from '../navigation/Navbar';
import Footer from '../navigation/Footer';
import Pattern from '../pattern';
import Galeri3DSection from '../profile/Galeri3DSection';
import { ModalProvider } from '../../contexts/GaleriModelContext';
import GalleryModal from '../departement/GalleryModal';

interface MainLayoutProps {
  children: ReactNode;
  isKabinet?: boolean;
}

const MainLayout = ({ children, isKabinet = false }: MainLayoutProps) => {
  return (
    <ModalProvider>
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow bg-black-1">
        <Pattern>
          {children}
        </Pattern>
        {isKabinet && <Galeri3DSection />}
      </main>
      <Footer />
      <GalleryModal />
    </div>
    </ModalProvider>
  );
};

export default MainLayout;
