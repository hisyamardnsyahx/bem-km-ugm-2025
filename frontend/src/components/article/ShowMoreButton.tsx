import React from 'react';

interface ShowMoreButtonProps {
  showMore: boolean;
  onClick: () => void;
  totalCount: number;
}

const ShowMoreButton: React.FC<ShowMoreButtonProps> = ({ showMore, onClick, totalCount }) => {
  // Hanya tampilkan jika ada cukup artikel
  if (totalCount <= 10) {
    return null;
  }
  
  return (
    <div className="flex justify-start mt-6 mb-4">
      <button
        className="bg-gold-1 hover:bg-gold-2 text-black-1 cursor-pointer font-poppins font-medium px-6 py-2 rounded-[17px] transition duration-300 text-sm flex items-center gap-2"
        onClick={onClick}
      >
        {showMore ? <>
          Tampilkan Lebih Sedikit
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform rotate-180">
            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </> : <>
          Tampilkan Lebih Banyak
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </>}
      </button>
    </div>
  );
};

export default ShowMoreButton; 