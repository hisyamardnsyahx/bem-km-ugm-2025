import React, { useEffect, useRef } from 'react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  variant?: 'default' | 'floating';
  setSearchVisible?: React.Dispatch<React.SetStateAction<boolean>>;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearchChange, variant = 'default', setSearchVisible, placeholder = "Cari..." }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const isFloating = variant === 'floating';

  const handleClearSearch = () => {
    onSearchChange('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const containerClasses = `
    flex items-center overflow-hidden transition-all duration-200 ease-in-out
    ${isFloating
      ? "w-full rounded-full bg-[#DBBA7B] shadow-xl px-5 py-3 justify-between"
      : "bg-gold-1 p-2 rounded-full shadow-lg hover:shadow-xl w-[200px] sm:w-[250px] md:w-[300px]"
    }
  `;

  const iconColorClass = isFloating ? "text-[#624816]" : "text-black-1";
  const iconSizeClass = isFloating ? "h-7 w-7" : "h-5 w-5";
  
  const inputClasses = `
    bg-transparent font-poppins focus:outline-none w-full
    ${isFloating 
      ? "text-black-1 placeholder-black text-base"
      : "text-black-1 placeholder-black text-sm"
    }
  `;

  const clearButtonHoverClass = isFloating ? "hover:text-[#4d3810]" : "hover:text-gray-700";

  return (
    <div className="relative z-50 flex items-center w-full">
      <div 
        data-aos={!isFloating ? "fade-left" : "fade-up"}
        data-aos-delay={!isFloating ? "1200" : "0"}
        className={containerClasses.trim()}
        style={{
          boxShadow: !isFloating ? '0 10px 25px rgba(0, 0, 0, 0.2)' : ''
        }}
      >
        {!isFloating && (
          <div className={`p-2 rounded-full flex-shrink-0`}>
            <svg 
              className={`${iconSizeClass} ${iconColorClass}`} 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
        )}
        
        <div className={`w-full ${isFloating ? 'pl-1' : 'px-2'}`}>
          <input
            ref={inputRef}
            type="text"
            placeholder={placeholder}
            className={inputClasses.trim()}
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && setSearchVisible) {
                setSearchVisible(false);
              }
            }}
          />
        </div>

        {isFloating && !searchTerm && (
          <div className={`p-1 rounded-full flex-shrink-0 ml-2`}>
            <svg 
              className={`${iconSizeClass} ${iconColorClass}`} 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
        )}
        
        {searchTerm && (
          <button 
            onClick={handleClearSearch}
            className={`flex-shrink-0 transition-opacity duration-150 ${iconColorClass} ${clearButtonHoverClass} 
                       ${isFloating ? 'p-1 ml-2' : 'mr-2'}`} 
            aria-label="Hapus pencarian"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={iconSizeClass} viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;