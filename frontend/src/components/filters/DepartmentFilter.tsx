import React, { useState } from 'react';

interface DepartmentFilterProps {
  departments: string[];
  selectedDepartment: string;
  onDepartmentChange: (department: string) => void;
}

const DepartmentFilter: React.FC<DepartmentFilterProps> = ({
  departments,
  selectedDepartment,
  onDepartmentChange
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleSelect = (dept: string) => {
    onDepartmentChange(dept);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block w-full sm:w-auto">
      <div data-aos="fade-up" data-aos-delay="1200" className="absolute -top-7 left-0 z-10 bg-gold-1 right-6 sm:w-[328px] text-black-1 font-poppins font-medium rounded-[25px]">
        <button 
          className="flex items-center justify-between py-4 px-6 w-full cursor-pointer"
          onClick={toggleDropdown}
        >
          {selectedDepartment}
          <svg className="ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
        {isOpen && (
          <div className="left-0 w-full z-10 px-4 pb-3">
            {departments.map((department) => (
              <button
                key={department}
                onClick={() => handleSelect(department)}
                className="w-full px-4 py-3 my-1 text-sm sm:text-base text-left text-black  border-[#c8a05a] rounded-[25px] hover:bg-[#c8a05a]  transition-colors duration-200 cursor-pointer"
              >
                {department}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DepartmentFilter;