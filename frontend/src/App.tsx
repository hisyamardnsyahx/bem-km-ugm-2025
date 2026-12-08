import { Routes, Route, useLocation } from 'react-router-dom';
import ScrollToTop from './components/navigation/ScrollToTop';
import ProtectedRoute from './components/auth/ProtectedRoute';
import RoleBasedDashboard from './components/auth/RoleBasedDashboard';

import HomePage from './pages/HomePage';
import Article from './pages/ArticleDetail';
import RuangBacaPage from './pages/RuangBacaPage';
import JejakAksiPage from './pages/JejakAksiPage';
import TautanCepatPage from './pages/TautanCepatPage';
import ErrorPage from './components/common/ErrorPage';
import Struktur from './pages/profil/Struktur';
import Kabinet from './pages/profil/Kabinet';

import LoginPage from './pages/auth/LoginPage';

import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import SuperAdminDashboardPage from './pages/admin/SuperAdminDashboardPage';
import AdminJejakAksiPage from './pages/admin/JejakAksiPage';
import AdminRuangBacaPage from './pages/admin/RuangBacaPage';
import AddArticlePage from './pages/admin/action/AddArticlePage';
import KelolaDepartemenPage from './pages/admin/KelolaDepartemenPage';
import EditArticlePage from './pages/admin/action/EditArticlePage';
import AddKegiatanPage from './pages/admin/action/AddKegiatanPage';
import EditKegiatanPage from './pages/admin/action/EditKegiatanPage';
import AdminTautanCepatPage from './pages/admin/TautanCepatPage';
import AddTautanCepatPage from './pages/admin/action/AddTautanCepatPage';
import EditTautanCepatPage from './pages/admin/action/EditTautanCepatPage';


import AksproPage from './pages/departement/akspro/Akspro';
import AnstratPage from './pages/departement/anstrat/Anstrat';
import EkrafPage from './pages/departement/ekraf/Ekraf';
import HubluPage from './pages/departement/hublu/Hublu';
import KesmenPage from './pages/departement/kesmen/Kesmen';
import KeuanganPage from './pages/departement/keuangan/Keuangan';
import KolabinPage from './pages/departement/kolabin/Kolabin';
import KreasiPage from './pages/departement/kreasi/Kreasi';
import LitbangPage from './pages/departement/litbang/Litbang';
import MedinfoPage from './pages/departement/medinfo/Medinfo';
import PmdPage from './pages/departement/pmd/Pmd';
import PpmPage from './pages/departement/ppm/Ppm';
import PSDMPage from './pages/departement/psdm/PSDM';
import SekkabPage from './pages/departement/sekkab/Sekkab';
import SosmasPage from './pages/departement/sosmas/Sosmas';
import AjarmasPage from './pages/departement/ajarmas/Ajarmas';

import { FloatingButtonDemo } from './components/chatbot/FloatingButtonDemo';
import ScrollUpButton from './components/navigation/ScrollUpButton';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import KelolaUserPage from './pages/admin/KelolaUser';

function App() {
  const location = useLocation();
  const path = location.pathname;

  const hideFloatingButton = path === '/login' || path === '/dashboard' || path.startsWith('/dashboard/');

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 50,
      easing: 'ease-in-out',
    });
  }, []);

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/article/:id" element={<Article />} />
        <Route path="/ruang-baca" element={<RuangBacaPage />} />
        <Route path="/jejak-aksi" element={<JejakAksiPage />} />
        <Route path="/struktur" element={<Struktur />} />
        <Route path="/kabinet" element={<Kabinet />} />
        <Route path="/tautan-cepat" element={<TautanCepatPage />} />


        <Route path="/departemen/akspro" element={<AksproPage />} />
        <Route path="/departemen/anstrat" element={<AnstratPage />} />
        <Route path="/departemen/ekraf" element={<EkrafPage />} />
        <Route path="/departemen/hublu" element={<HubluPage />} />
        <Route path="/departemen/kesmen" element={<KesmenPage />} />
        <Route path="/departemen/keuangan" element={<KeuanganPage />} />
        <Route path="/departemen/kolabin" element={<KolabinPage />} />
        <Route path="/departemen/kreasi" element={<KreasiPage />} />
        <Route path="/departemen/litbang" element={<LitbangPage />} />
        <Route path="/departemen/medinfo" element={<MedinfoPage />} />
        <Route path="/departemen/pmd" element={<PmdPage />} />
        <Route path="/departemen/ppm" element={<PpmPage />} />
        <Route path="/departemen/psdm" element={<PSDMPage />} />
        <Route path="/departemen/sekkab" element={<SekkabPage />} />
        <Route path="/departemen/sosmas" element={<SosmasPage />} />
        <Route path="/departemen/ajarmas" element={<AjarmasPage />} />

        {/* Admin Routes */}

        <Route path="/login" element={<LoginPage />} />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <RoleBasedDashboard />
          </ProtectedRoute>
        } />

        {/* Super Admin Dashboard */}
        <Route path="/dashboard/super-admin" element={
          <ProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
            <SuperAdminDashboardPage />
          </ProtectedRoute>
        } />

        <Route path="/dashboard/users" element={
          <ProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
            <KelolaUserPage />
          </ProtectedRoute>
        } />

        <Route path="/dashboard/departement" element={
          <ProtectedRoute allowedRoles={["SUPER_ADMIN"]}>
            <KelolaDepartemenPage />
          </ProtectedRoute>
        } />

        {/* Department Admin Dashboard */}
        <Route path="/dashboard/department" element={
          <ProtectedRoute allowedRoles={["DEPARTMENT_ADMIN"]}>
            <AdminDashboardPage />
          </ProtectedRoute>
        } />

        <Route path="/dashboard/jejak-aksi" element={
          <ProtectedRoute allowedRoles={["DEPARTMENT_ADMIN"]}>
            <AdminJejakAksiPage />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/ruang-baca" element={
          <ProtectedRoute allowedRoles={["DEPARTMENT_ADMIN"]}>
            <AdminRuangBacaPage />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/ruang-baca/add" element={
          <ProtectedRoute allowedRoles={["DEPARTMENT_ADMIN"]}>
            <AddArticlePage />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/ruang-baca/edit/:id" element={
          <ProtectedRoute allowedRoles={["DEPARTMENT_ADMIN"]}>
            <EditArticlePage />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/jejak-aksi/add" element={
          <ProtectedRoute allowedRoles={["DEPARTMENT_ADMIN"]}>
            <AddKegiatanPage />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/jejak-aksi/edit/:id" element={
          <ProtectedRoute allowedRoles={["DEPARTMENT_ADMIN"]}>
            <EditKegiatanPage />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/tautan-cepat" element={
          <ProtectedRoute allowedRoles={["DEPARTMENT_ADMIN"]}>
            <AdminTautanCepatPage />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/tautan-cepat/add" element={
          <ProtectedRoute allowedRoles={["DEPARTMENT_ADMIN"]}>
            <AddTautanCepatPage />
          </ProtectedRoute>
        } />
        <Route path="/dashboard/tautan-cepat/edit/:id" element={
          <ProtectedRoute allowedRoles={["DEPARTMENT_ADMIN"]}>
            <EditTautanCepatPage />
          </ProtectedRoute>
        } />
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      {!hideFloatingButton && 
        <>
          <FloatingButtonDemo />
          <ScrollUpButton />
        </>
      }
    </>
  );
}

export default App;
