import { Fragment, useState } from 'react';
import { Menu, MenuButton, MenuItems, Transition } from '@headlessui/react';
import { ChevronDownIcon, FunnelIcon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface DropdownFilterProps<T> {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedFilters: Record<string, string>;
  onFilterChange: (filters: Record<string, string>) => void;
  columns: Array<{
    header: string;
    accessor: keyof T;
    sortable?: boolean;
  }>;
}

const DropdownFilter = <T extends object>({
  searchTerm,
  onSearchChange,
  selectedFilters,
  onFilterChange,
  columns
}: DropdownFilterProps<T>) => {
  const [localSearch, setLocalSearch] = useState(searchTerm);

  const handleSearchSubmit = () => {
    onSearchChange(localSearch);
  };

  const clearSearch = () => {
    setLocalSearch('');
    onSearchChange('');
  };

  const activeFiltersCount = Object.keys(selectedFilters).length + (searchTerm ? 1 : 0);

  return (
    <div className="flex items-center gap-3">
      <Menu as="div" className="relative inline-block text-left">
        <div>
          <MenuButton className="inline-flex items-center justify-center gap-x-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
            <FunnelIcon className="h-4 w-4" />
            Filter
            {activeFiltersCount > 0 && (
              <span className="ml-1.5 inline-flex items-center rounded-full bg-gold-1 px-2 py-0.5 text-xs font-medium text-black-1">
                {activeFiltersCount}
              </span>
            )}
            <ChevronDownIcon className="h-4 w-4" />
          </MenuButton>
        </div>

        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <MenuItems className="absolute z-100 left-0 mt-2 w-60 origin-top-left rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
            <div className="p-4">
              {/* Search Section */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pencarian
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit()}
                    className="block w-full rounded-md border-gray-300 pl-10 pr-3 py-2 text-sm focus:border-gold-2 focus:ring-gold-2"
                    placeholder="Cari..."
                  />
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  {localSearch && (
                    <button
                      onClick={clearSearch}
                      className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                      <XMarkIcon className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                    </button>
                  )}
                </div>
              </div>

              {/* Column Filters */}
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Filter Kolom
                </label>
                {columns.filter(col => col.sortable).map((column) => (
                  <div key={String(column.accessor)} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{column.header}</span>
                    <select
                      className="text-sm border-gray-300 rounded-md focus:border-gold-2 focus:ring-gold-2"
                      value={selectedFilters[String(column.accessor)] || ''}
                      onChange={(e) => {
                        const newFilters = { ...selectedFilters };
                        if (e.target.value) {
                          newFilters[String(column.accessor)] = e.target.value;
                        } else {
                          delete newFilters[String(column.accessor)];
                        }
                        onFilterChange(newFilters);
                      }}
                    >
                      <option value="">Semua</option>
                      <option value="asc">A-Z</option>
                      <option value="desc">Z-A</option>
                    </select>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-4 flex justify-between">
                <button
                  onClick={() => {
                    onFilterChange({});
                    clearSearch();
                  }}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Reset Filter
                </button>
                <button
                  onClick={handleSearchSubmit}
                  className="rounded-md bg-black-1 px-3 py-1.5 text-sm font-medium text-gold-1 hover:bg-black-2"
                >
                  Cari
                </button>
              </div>
            </div>
          </MenuItems>
        </Transition>
      </Menu>

      {/* Active Filters Display */}
      {(searchTerm || Object.keys(selectedFilters).length > 0) && (
        <div className="flex flex-wrap gap-2">
          {searchTerm && (
            <span className="inline-flex items-center gap-x-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
              Pencarian: {searchTerm}
              <button
                onClick={() => onSearchChange('')}
                className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-gray-200"
              >
                <XMarkIcon className="h-3 w-3" />
              </button>
            </span>
          )}
          {Object.entries(selectedFilters).map(([key, value]) => (
            <span key={key} className="inline-flex items-center gap-x-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
              {key}: {value}
              <button
                onClick={() => {
                  const newFilters = { ...selectedFilters };
                  delete newFilters[key];
                  onFilterChange(newFilters);
                }}
                className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full hover:bg-gray-200"
              >
                <XMarkIcon className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default DropdownFilter;