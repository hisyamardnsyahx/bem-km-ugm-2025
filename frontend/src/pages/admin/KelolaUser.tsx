import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useAuth } from "../../contexts/AuthContext";
import { useApi } from "../../api/useApi";
import { useEffect, useState } from "react";
import { PlusIcon, PencilIcon, TrashIcon } from "../../components/icons/Icons";
import LoadingAnimation from "../../components/common/LoadingAnimation";
import type { UserGet } from "../../types/dto/User";
import type { UnitGet } from "../../types/dto/UnitsGet";
import DepartmentSelector from "../../components/admin/action/DepartmentSelector";

const KelolaUserPage = () => {
  const { user } = useAuth();
  const { getUsers, createUser, updateUser, deleteUser, getUnits } = useApi();
  
  const [users, setUsers] = useState<UserGet[]>([]);
  const [units, setUnits] = useState<UnitGet[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingUser, setEditingUser] = useState<UserGet | null>(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [usersResponse, unitsResponse] = await Promise.all([
        getUsers(),
        getUnits(),
      ]);
      setUsers(usersResponse.data);
      setUnits(unitsResponse.data);
    } catch (error) {
      console.error("Error fetching initial data:", error);
      // Tampilkan notifikasi error kepada user jika perlu
    } finally {
      setLoading(false);
    }
  };

  const refreshUsers = async () => {
     try {
      const response = await getUsers();
      setUsers(response.data);
    } catch (error) {
      console.error("Error refreshing users:", error);
    }
  }

  const handleCreateUser = async (userData: any) => {
    try {
      await createUser(userData);
      await refreshUsers();
      setShowCreateModal(false);
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  const handleUpdateUser = async (id: string, userData: any) => {
    try {
      await updateUser(id, userData);
      await refreshUsers();
      setEditingUser(null);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus user ini?")) {
      try {
        await deleteUser(id);
        await refreshUsers();
      } catch (error) {
        console.error("Error deleting user:", error);
      }
    }
  };

  return (
    <DashboardLayout>
      <div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-gray-900">Kelola User</h1>
            <p className="mt-1 text-sm text-gray-600">
              Hai, <span className="font-medium">{user?.fullname || user?.username || "Super Admin"}</span>
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex cursor-pointer items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-black-1 hover:bg-black-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black-1"
            >
              <PlusIcon />
              <span className="ml-2">Tambah User</span>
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
                  Manajemen User
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-black-2">
                  <thead className="bg-black-1">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Nama</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Username</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Role</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Departemen</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="bg-gold-1 divide-y divide-black-2">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-gold-2/65">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-black-1">{user.fullname}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-black-1">{user.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-black-1">{user.username}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-black-1">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === "SUPER_ADMIN" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}>
                            {user.role === "SUPER_ADMIN" ? "Super Admin" : "Department Admin"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-black-1">{user.Department?.name || "N/A"}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button onClick={() => setEditingUser(user)} className="cursor-pointer text-black-1 hover:text-black-2"><PencilIcon /></button>
                            <button onClick={() => handleDeleteUser(user.id)} className="cursor-pointer text-red-600 hover:text-red-900"><TrashIcon /></button>
                          </div>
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
          <UserModal
            mode="create"
            units={units}
            onClose={() => setShowCreateModal(false)}
            onSubmit={handleCreateUser}
          />
        )}

        {editingUser && (
          <UserModal
            mode="edit"
            user={editingUser}
            units={units}
            onClose={() => setEditingUser(null)}
            onSubmit={(data) => handleUpdateUser(editingUser.id, data)}
          />
        )}
      </div>
    </DashboardLayout>
  );
};

interface UserModalProps {
    mode: 'create' | 'edit';
    user?: UserGet;
    units: UnitGet[];
    onClose: () => void;
    onSubmit: (data: any) => void;
}

const UserModal = ({ mode, user, units, onClose, onSubmit }: UserModalProps) => {
    const isEdit = mode === 'edit';
    const [formData, setFormData] = useState({
        fullname: user?.fullname || "",
        email: user?.email || "",
        username: user?.username || "",
        password: "",
        departmentId: user?.Department?.id || ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const dataToSubmit = { ...formData };
        if (isEdit && !dataToSubmit.password) {
            delete (dataToSubmit as any).password;
        }
        onSubmit(dataToSubmit);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="fixed inset-0 bg-black/60 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
            <div className="relative w-full max-w-md mx-auto shadow-lg rounded-lg bg-gold-1">
                <div className="p-5">
                    <div className="flex justify-between items-start mb-4">
                         <h3 className="text-lg font-bold font-poppins text-black-1">
                            {isEdit ? 'Edit User' : 'Tambah User Baru'}
                         </h3>
                         <button onClick={onClose} className="cursor-pointer text-black/50 hover:text-black">✖</button>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-black-1">Departemen</label>
                            {
                                !isEdit ?
                                    <DepartmentSelector
                                    units={units}
                                    selectedDepartmentId={formData.departmentId}
                                    onSelect={(id) => setFormData(prev => ({...prev, departmentId: id}))}
                                    />
                                :
                                <div className="mt-1 block w-full px-3 py-2 border border-black-2 rounded-md shadow-sm focus:outline-none bg-black-1/20">
                                    {user?.Department?.name}
                                </div>
                            }
                        </div>
                        <FormInput label="Nama Lengkap" name="fullname" value={formData.fullname} onChange={handleInputChange} required />
                        <FormInput label="Email" name="email" type="email" value={formData.email} onChange={handleInputChange} required />
                        <FormInput label="Username" name="username" value={formData.username} onChange={handleInputChange} required disabled={isEdit} />
                        <FormInput label={isEdit ? "Password Baru (opsional)" : "Password"} name="password" type="password" value={formData.password} onChange={handleInputChange} required={!isEdit} />
                        <div className="flex justify-end space-x-3 pt-4">
                            <button type="button" onClick={onClose} className="cursor-pointer px-4 py-2 text-sm font-medium text-black-1 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors">Batal</button>
                            <button type="submit" className="cursor-pointer px-4 py-2 text-sm font-medium text-white bg-black-1 rounded-md hover:bg-black-2 transition-colors">Simpan</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

const FormInput: React.FC<FormInputProps> = ({ label, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-black-1">{label}</label>
        <input
            {...props}
            className="mt-1 block w-full px-3 py-2 border border-black-2 rounded-md shadow-sm focus:outline-none focus:ring-black-1 focus:border-black-1 disabled:bg-black-1/20"
        />
    </div>
);


export default KelolaUserPage;
