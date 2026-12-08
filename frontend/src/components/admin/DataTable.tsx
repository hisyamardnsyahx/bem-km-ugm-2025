import { type ReactNode, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDataTable } from '../../hooks/useDataTable';
import Pagination from '../common/Pagination';
import { PencilIcon, TrashIcon, PlusIcon, UndoIcon } from '../icons/Icons';
import EmptyState from '../common/EmptyState';
import LoadingAnimation from '../common/LoadingAnimation';
import ConfirmationModal from '../common/ConfirmationModal';
import DropdownFilter from './DropdownFilter';

export interface Column<T> {
  header: string;
  accessor: keyof T;
  render?: (value: T[keyof T], item: T) => ReactNode;
  sortable?: boolean;
}

interface DataTableProps<T extends { id: string }> {
  columns: Column<T>[];
  data: T[];
  loading: boolean;
  onDelete: (id: string) => void;
  onBulkDelete?: (ids: string[]) => void;
  entityName: string;
  addEntityLink: string;
}

const DataTable = <T extends { id: string }>({
  columns,
  data,
  loading,
  onDelete,
  onBulkDelete,
  entityName,
  addEntityLink,
}: DataTableProps<T>) => {
  const {
    paginatedData,
    requestSort,
    sortConfig,
    searchTerm,
    setSearchTerm,
    currentPage,
    totalPages,
    goToPage,
    currentData,
    selectedFilters,
    setSelectedFilters,
    itemsPerPage,
    setItemsPerPage,
  } = useDataTable<T>({ initialData: data });

  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [showBulkDeleteModal, setShowBulkDeleteModal] = useState(false);

  useEffect(() => {
    const validIds = new Set(data.map(d => d.id));
    setSelectedRows(prev => new Set([...prev].filter(id => validIds.has(id))));
  }, [data]);

  const handleSelectAll = () => {
    const newSelected = new Set(selectedRows);
    const allOnPageSelected = paginatedData.length > 0 && paginatedData.every(item => newSelected.has(item.id));
    if (allOnPageSelected) {
      paginatedData.forEach(item => newSelected.delete(item.id));
    } else {
      paginatedData.forEach(item => newSelected.add(item.id));
    }
    setSelectedRows(newSelected);
  };

  const handleSelectRow = (id: string) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const handleDeleteClick = (id: string) => {
    setItemToDelete(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      onDelete(itemToDelete);
      setItemToDelete(null);
      setShowDeleteModal(false);

      setSelectedRows(prev => {
        const next = new Set(prev);
        next.delete(itemToDelete);
        return next;
      });
    }
  };

  const handleBulkDelete = () => {
    if (onBulkDelete && selectedRows.size > 0) {
      setShowBulkDeleteModal(true);
    }
  };

  const handleConfirmBulkDelete = () => {
    if (onBulkDelete && selectedRows.size > 0) {
      onBulkDelete(Array.from(selectedRows));
      setSelectedRows(new Set());
    }
    setShowBulkDeleteModal(false);
  };

  const getSortIndicator = (key: keyof T) => {
    if (!sortConfig || sortConfig.key !== key) {
      return (
        <svg className="w-4 h-4 text-black-1 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }
    return sortConfig.direction === 'asc' ? (
      <svg className="w-4 h-4 text-black-1 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    ) : (
      <svg className="w-4 h-4 text-black-1 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    );
  };

  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="sm:flex sm:items-center justify-between">
          <div className="sm:flex-auto">
            <h1 className="text-2xl font-semibold text-gray-900">{entityName}</h1>
            <p className="mt-2 text-sm text-gray-700">Kelola semua {entityName.toLowerCase()}</p>
          </div>
          <div className="mt-4 sm:mt-0 flex items-center gap-3">
            <Link
              to={`${addEntityLink}/add`}
              className="inline-flex items-center w-full max-h-20 justify-center rounded-md bg-gradient-to-r from-black-1 to-gray-800 px-4 py-2 text-sm font-medium text-gold-1 shadow-lg hover:from-black-2 hover:to-gray-900 transform hover:scale-105 transition-all duration-200"
            >
              <PlusIcon className="max-h-20 mr-2" />
              Tambah {entityName}
            </Link>
          </div>
        </div>

        {/* Filter Section */}
        <div className="mt-6 flex flex-wrap gap-3 justify-between">
          <div className="flex items-center space-x-2">
            <DropdownFilter
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedFilters={selectedFilters}
              onFilterChange={setSelectedFilters}
              columns={columns}
            />
            <select
              id="per-page"
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
              className="rounded-md border bg-black-2 text-gold-1 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-gold-2"
              aria-label="Jumlah item per halaman"
            >
              <option value={1}>1</option>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
            </select>
          </div>
          {selectedRows.size > 0 && (
            <div className="flex items-center gap-2 animate-slideIn">
              <span className="text-sm text-gray-600">{selectedRows.size} item dipilih</span>
              <button
                className="inline-flex items-center px-3 py-1.5 border border-yellow-300 text-sm font-medium rounded-md text-yellow-700 bg-yellow-50 hover:bg-yellow-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
                aria-label="Batalkan pilihan"
                onClick={() => setSelectedRows(new Set())}
              >
                <UndoIcon />
              </button>
              <button
                onClick={handleBulkDelete}
                className="inline-flex items-center px-3 py-1.5 border border-red-300 text-sm font-medium rounded-md text-red-700 bg-red-50 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                aria-label="Hapus terpilih"
              >
                <TrashIcon />
                Hapus
              </button>
            </div>
          )}
        </div>

        {/* Table Section */}
        {loading ? (
          <div className="mt-6 text-center py-8 flex justify-center items-center h-[60vh]">
            <LoadingAnimation />
          </div>
        ) : (
          <div className="mt-8 bg-gradient-to-r from-gold-1 to-gold-2 shadow-xl rounded-xl border-black-1 border-2 overflow-hidden">
            {currentData.length === 0 ? (
              <EmptyState name={entityName} type="no-data" />
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="min-w-full  table-auto">
                    <thead className="">
                      <tr>
                        <th scope="col" className="w-12 px-6 py-4">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              aria-label="Pilih semua di halaman ini"
                              className="h-4 w-4 text-gold-1 focus:ring-gold-2 border-gray-300 rounded cursor-pointer"
                              checked={paginatedData.length > 0 && paginatedData.every(item => selectedRows.has(item.id))}
                              onChange={handleSelectAll}
                            />
                          </div>
                        </th>

                        {columns.map(column => (
                          <th
                            key={String(column.accessor)}
                            scope="col"
                            className="px-6 py-4 text-left text-xs font-medium text-gray-700 uppercase tracking-wider"
                          >
                            <div
                              className={`flex items-center ${column.sortable ? 'cursor-pointer hover:text-black-1' : ''}`}
                              onClick={() => column.sortable && requestSort(column.accessor)}
                              role={column.sortable ? 'button' : undefined}
                              tabIndex={column.sortable ? 0 : undefined}
                              onKeyDown={e => {
                                if (column.sortable && (e.key === 'Enter' || e.key === ' ')) {
                                  requestSort(column.accessor);
                                }
                              }}
                            >
                              {column.header}
                              {column.sortable && getSortIndicator(column.accessor)}
                            </div>
                          </th>
                        ))}

                        {/* Sticky action column on the right */}
                        <th scope="col" className="sticky right-0 z-30 px-6 py-4">
                          <span className="sr-only">Aksi</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="">
                      {paginatedData.map((item, index) => (
                        <tr
                          key={item.id}
                          className={`relative hover:bg-gray-50 transition-colors duration-150 ${selectedRows.has(item.id) ? 'bg-gold-1/5' : ''
                            } bg-gradient-to-r from-gold-1 to-gold-2/80 `}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <input
                                type="checkbox"
                                aria-label={`Pilih baris ${index + 1}`}
                                className="h-4 w-4 text-gold-1 focus:ring-gold-2 border-gray-300 rounded cursor-pointer"
                                checked={selectedRows.has(item.id)}
                                onChange={() => handleSelectRow(item.id)}
                              />
                            </div>
                          </td>

                          {columns.map(column => (
                            <td key={String(column.accessor)} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {column.render ? column.render(item[column.accessor], item) : String(item[column.accessor])}
                            </td>
                          ))}

                          {/* Sticky action cell */}
                          <td className="sticky right-0 px-6 py-4 whitespace-nowrap text-right text-sm font-medium bg-gradient-to-l from-gold-2 via-gold-2/95 to-transparent z-20">
                            <div className="flex items-center max-w-18 space-x-2 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-lg shadow-md">
                              <Link
                                to={`${addEntityLink}/edit/${item.id}`}
                                className="text-blue-600 hover:text-blue-900 transition-colors duration-200"
                                title="Edit"
                                aria-label={`Edit ${entityName} ${item.id}`}
                              >
                                <PencilIcon />
                              </Link>
                              <button
                                onClick={() => handleDeleteClick(item.id)}
                                className="cursor-pointer text-red-600 hover:text-red-900 transition-colors duration-200"
                                title="Hapus"
                                aria-label={`Hapus ${entityName} ${item.id}`}
                              >
                                <TrashIcon />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />
              </>
            )}
          </div>
        )}
      </div>

      <ConfirmationModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Item"
        message={`Apakah Anda yakin ingin menghapus ${entityName.toLowerCase()} ini? Tindakan ini tidak dapat dibatalkan.`}
      />

      <ConfirmationModal
        isOpen={showBulkDeleteModal}
        onCancel={() => setShowBulkDeleteModal(false)}
        onConfirm={handleConfirmBulkDelete}
        title={`Hapus ${selectedRows.size} item`}
        message={`Apakah Anda yakin ingin menghapus ${selectedRows.size} ${entityName.toLowerCase()}? Tindakan ini tidak dapat dibatalkan.`}
      />
    </>
  );
};

export default DataTable;
