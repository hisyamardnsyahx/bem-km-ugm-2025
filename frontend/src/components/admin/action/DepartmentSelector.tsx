import React, { useState, useEffect, useRef, useMemo } from 'react';
import type { UnitGet } from '../../../types/dto/UnitsGet';

const ChevronDownIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const SearchIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

interface DepartmentSelectorProps {
  units: UnitGet[];
  selectedDepartmentId: string | null;
  onSelect: (departmentId: string) => void;
  placeholder?: string;
}

const DepartmentSelector: React.FC<DepartmentSelectorProps> = ({
  units,
  selectedDepartmentId,
  onSelect,
  placeholder = "Pilih Departemen",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedUnits, setExpandedUnits] = useState<Set<string>>(new Set());
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selectedDepartmentName = useMemo(() => {
    if (!selectedDepartmentId) return placeholder;
    for (const unit of units) {
      const found = unit.Department.find(d => d.id === selectedDepartmentId);
      if (found) return found.name;
    }
    return placeholder;
  }, [selectedDepartmentId, units, placeholder]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  const toggleUnit = (unitId: string) => {
    setExpandedUnits(prev => {
      const newSet = new Set(prev);
      if (newSet.has(unitId)) {
        newSet.delete(unitId);
      } else {
        newSet.add(unitId);
      }
      return newSet;
    });
  };

  const filteredUnits = useMemo(() => {
    if (!searchTerm) return units;
    return units
      .map(unit => ({
        ...unit,
        Department: unit.Department.filter(dept =>
          dept.name.toLowerCase().includes(searchTerm.toLowerCase())
        ),
      }))
      .filter(unit => unit.name.toLowerCase().includes(searchTerm.toLowerCase()) || unit.Department.length > 0);
  }, [searchTerm, units]);
  
   useEffect(() => {
    if (searchTerm) {
      const newExpandedUnits = new Set<string>();
      filteredUnits.forEach(unit => newExpandedUnits.add(unit.id));
      setExpandedUnits(newExpandedUnits);
    } else {
      setExpandedUnits(new Set());
    }
  }, [searchTerm, filteredUnits]);


  return (
    <div className="relative w-full font-poppins" ref={wrapperRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer mt-1 flex justify-between items-center w-full px-3 py-2 text-left border border-black-2 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-black-1 focus:border-black-1"
      >
        <span className="truncate">{selectedDepartmentName}</span>
        <ChevronDownIcon className={`w-4 h-4 text-gray-500 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-10 mt-1 w-full bg-gold-3 shadow-lg rounded-md border border-black-1 max-h-60 overflow-hidden flex flex-col">
          <div className="p-2 border-b">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <SearchIcon className="h-4 w-4 text-gray-400" />
              </span>
              <input
                type="text"
                placeholder="Cari unit atau departemen..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-black-1 rounded-md focus:outline-none focus:ring-1 focus:ring-black-1 text-sm"
              />
            </div>
          </div>
          <ul className="overflow-y-auto flex-1 py-1">
            {filteredUnits.length > 0 ? (
              filteredUnits.map(unit => (
                <li key={unit.id}>
                  <div
                    onClick={() => toggleUnit(unit.id)}
                    className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-gold-2"
                  >
                    <span className="font-semibold text-sm text-gray-800">{unit.name}</span>
                     <ChevronDownIcon className={`w-4 h-4 text-gray-500 transform transition-transform duration-200 ${expandedUnits.has(unit.id) ? 'rotate-180' : ''}`} />
                  </div>
                  {expandedUnits.has(unit.id) && (
                    <ul className="px-4 border-l-2 border-black-1 ml-3">
                      {unit.Department.map(dept => (
                        <li
                          key={dept.id}
                          onClick={() => {
                            onSelect(dept.id);
                            setIsOpen(false);
                          }}
                          className={`px-3 py-2 cursor-pointer text-sm rounded-md my-1 ${selectedDepartmentId === dept.id ? 'bg-black-1 text-white' : 'text-gray-700 hover:bg-gold-1'}`}
                        >
                          {dept.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))
            ) : (
                <li className="px-3 py-2 text-center text-sm text-gray-500">
                    Tidak ditemukan.
                </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DepartmentSelector;

