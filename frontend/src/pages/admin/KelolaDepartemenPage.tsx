import React, { useEffect, useState } from 'react';
import { useApi } from '../../api/useApi';
import { useAuth } from '../../contexts/AuthContext';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import toast from "react-hot-toast";
import LoadingAnimation from '../../components/common/LoadingAnimation';
import { PlusIcon } from '@heroicons/react/24/outline';
import { PencilIcon, TrashIcon } from '../../components/icons/Icons';

interface DepartmentModalProps {
  mode: 'create' | 'edit';
  department?: any;
  units: any[];
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const DepartmentModal = ({ mode, department, units, onClose, onSubmit }: DepartmentModalProps) => {
  const isEdit = mode === 'edit';
  const [formData, setFormData] = useState({
    name: department?.name || '',
    unit: department?.unit || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/60 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md mx-auto shadow-lg rounded-lg bg-gold-1">
        <div className="p-5">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-bold font-poppins text-black-1">
              {isEdit ? 'Edit Departemen' : 'Tambah Departemen Baru'}
            </h3>
            <button onClick={onClose} className="cursor-pointer text-black/50 hover:text-black">✖</button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-black-1">Unit</label>
              <select
                name="unit"
                value={formData.unit}
                onChange={(e) => setFormData(prev => ({ ...prev, unit: e.target.value }))}
                className="mt-1 block w-full px-3 py-2 border border-black-2 rounded-md shadow-sm focus:outline-none focus:ring-black-1 focus:border-black-1"
                required
              >
                <option value="">Pilih Unit</option>
                {units.map((unit) => (
                  <option key={unit.id} value={unit.id}>{unit.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-black-1">Nama Departemen</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="mt-1 block w-full px-3 py-2 border border-black-2 rounded-md shadow-sm focus:outline-none focus:ring-black-1 focus:border-black-1"
                required
              />
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer px-4 py-2 text-sm font-medium text-black-1 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                className="cursor-pointer px-4 py-2 text-sm font-medium text-white bg-black-1 rounded-md hover:bg-black-2 transition-colors"
              >
                Simpan
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const KelolaDepartemenPage = () => {
  const { user } = useAuth();
  const { getDepartments, addDepartment, updateDepartment, deleteDepartment, getUnits } = useApi();

  const [departments, setDepartments] = useState<any[]>([]);
  const [units, setUnits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<any>(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [departmentsResponse, unitsResponse] = await Promise.all([
        getDepartments(),
        getUnits(),
      ]);
      setDepartments(departmentsResponse.data);
      setUnits(unitsResponse.data);
    } catch (error) {
      console.error("Error fetching initial data:", error);
      toast.error("Gagal memuat data departemen");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDepartment = async (data: any) => {
    try {
      await addDepartment(data);
      await fetchInitialData();
      setShowCreateModal(false);
      toast.success("Departemen berhasil ditambahkan ✅");
    } catch (error: any) {
      toast.error(error?.message || "Gagal menambahkan departemen ❌");
    }
  };

  const handleUpdateDepartment = async (id: string, data: any) => {
    try {
      await updateDepartment(id, data);
      await fetchInitialData();
      setEditingDepartment(null);
      toast.success("Departemen berhasil diperbarui ✅");
    } catch (error: any) {
      toast.error(error?.message || "Gagal memperbarui departemen ❌");
    }
  };

  const handleDeleteDepartment = async (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus departemen ini?")) {
      try {
        await deleteDepartment(id);
        await fetchInitialData();
        toast.success("Departemen berhasil dihapus ✅");
      } catch (error: any) {
        toast.error(error?.message || "Gagal menghapus departemen ❌");
      }
    }
  };

  return (
    <DashboardLayout>
      <div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-gray-900">Kelola Departemen</h1>
            <p className="mt-1 text-sm text-gray-600">
              Hai, <span className="font-medium">{user?.fullname || user?.username || "Super Admin"}</span>
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex cursor-pointer items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-black-1 hover:bg-black-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black-1"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              <span>Tambah Departemen</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="mt-6 text-center flex justify-center items-center h-[60vh]">
            <LoadingAnimation />
          </div>
        ) : (
          <div className="mt-6">
            <div className="bg-gold-1 shadow rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-black-1 flex justify-center">
                <h2 className="text-lg text-center font-bold font-poppins text-black-1 flex items-center">
                  Manajemen Departemen
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-black-2">
                  <thead className="bg-black-1">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Nama Departemen</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Unit</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="bg-gold-1 divide-y divide-black-2">
                    {departments.map((dept: any) => (
                      <tr key={dept.id}>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black-1">
                          {dept.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-black-1">
                          {dept.Unit?.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button
                            onClick={() => setEditingDepartment(dept)}
                            className="cursor-pointer text-black-2 hover:text-black-2/70 mr-3"
                          >
                            <PencilIcon />
                          </button>
                          <button
                            onClick={() => handleDeleteDepartment(dept.id)}
                            className="cursor-pointer text-red-600 hover:text-red-900"
                          >
                            <TrashIcon />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {showCreateModal && (
          <DepartmentModal
            mode="create"
            units={units}
            onClose={() => setShowCreateModal(false)}
            onSubmit={handleCreateDepartment}
          />
        )}

        {editingDepartment && (
          <DepartmentModal
            mode="edit"
            department={editingDepartment}
            units={units}
            onClose={() => setEditingDepartment(null)}
            onSubmit={(data) => handleUpdateDepartment(editingDepartment.id, data)}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

export default KelolaDepartemenPage;