import { useState, useMemo, useEffect } from 'react';

type SortDirection = 'asc' | 'desc';

interface SortConfig<T> {
  key: keyof T;
  direction: SortDirection;
}

interface UseDataTableProps<T> {
  initialData: T[];
  itemsPerPage?: number;
}

export const useDataTable = <T extends object>({
  initialData,
  itemsPerPage = 5,
}: UseDataTableProps<T>) => {
  const [data, setData] = useState<T[]>(initialData);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<SortConfig<T> | null>(null);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({});
  const [itemsPerPageState, setItemsPerPageState] = useState<number>(itemsPerPage);

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  const filteredData = useMemo(() => {
    let filtered = data;
    
    if (searchTerm) {
      const lowercasedFilter = searchTerm.toLowerCase();
      filtered = filtered.filter((item) =>
        Object.keys(item).some((key) =>
          String(item[key as keyof T]).toLowerCase().includes(lowercasedFilter)
        )
      );
    }

    Object.entries(selectedFilters).forEach(([column, direction]) => {
      if (direction === 'asc' || direction === 'desc') {
        filtered = [...filtered].sort((a, b) => {
          const aVal = a[column as keyof T];
          const bVal = b[column as keyof T];
          
          if (aVal < bVal) return direction === 'asc' ? -1 : 1;
          if (aVal > bVal) return direction === 'asc' ? 1 : -1;
          return 0;
        });
      }
    });
    
    return filtered;
  }, [data, searchTerm, selectedFilters]);

  const sortedData = useMemo(() => {
    let sortableItems = [...filteredData];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredData, sortConfig]);
  
  const totalPages = Math.ceil(sortedData.length / itemsPerPageState);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPageState;
    return sortedData.slice(startIndex, startIndex + itemsPerPageState);
  }, [sortedData, currentPage, itemsPerPageState]);
 
  useEffect(() => {
    const newTotal = Math.max(1, Math.ceil(sortedData.length / itemsPerPageState));
    if (currentPage > newTotal) {
      setCurrentPage(newTotal);
    }
  }, [sortedData.length, itemsPerPageState, currentPage]);

  const requestSort = (key: keyof T) => {
    let direction: SortDirection = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };
  
  const nextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };
  
  const prevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const goToPage = (page: number) => {
    const pageNumber = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(pageNumber);
  };

  return {
    paginatedData,
    requestSort,
    sortConfig,
    searchTerm,
    setSearchTerm,
    currentPage,
    totalPages,
    nextPage,
    prevPage,
    goToPage,
    currentData: sortedData,
    selectedFilters,
    setSelectedFilters,
    itemsPerPage: itemsPerPageState,
    setItemsPerPage: setItemsPerPageState,
  };
};