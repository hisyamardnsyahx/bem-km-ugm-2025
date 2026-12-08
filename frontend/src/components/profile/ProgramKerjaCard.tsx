import React from 'react';

interface ProgramKerjaCardProps {
  title: string;
  imageUrl: string;
  description: string;
  date: string;
}

const ProgramKerjaCard: React.FC<ProgramKerjaCardProps> = ({ title, imageUrl, description, date }) => {
  return (
    <div 
      className="relative overflow-hidden rounded-[25px] shadow-lg h-[408px] group"
    >
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-300 ease-in-out group-hover:scale-110" 
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70 group-hover:from-[#818181]/80 group-hover:to-[#1B1B1B] transition-all duration-300"></div>
      <div className="absolute inset-0 p-8 flex flex-col justify-between">
        <div className="relative opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className='absolute top-0'>
            <p className="left-0 right-0 text-white font-poppins text-base">
              {description}
            </p>
            <p className="m-0 left-0 right-0 text-white font-poppins text-base mt-4">
              {date}
            </p>
          </span>
        </div>
        <h3 className="text-4xl font-dm-sans font-bold text-white leading-tight transition-all duration-300 group-hover:opacity-0">{title}</h3>
      </div>
    </div>
  );
};

export default ProgramKerjaCard;
