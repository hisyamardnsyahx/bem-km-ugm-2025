import React from 'react';
import bemkm25Logo from '../../assets/img/bemkm25-logo.svg';

interface OrganizationCardProps {
  name: string;
  color?: string;
  imageUrl?: string;
  isPresident?: boolean;
}

const OrganizationCard: React.FC<OrganizationCardProps> = ({
  name,
  color,
  imageUrl,
  isPresident = false,
}) => {
  return (
    <div className="relative overflow-hidden rounded-[25px] shadow-lg h-[408px] group">
      {/* Background Image */}
      {imageUrl ?
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${imageUrl})`,
          }}
        />
        : <div
          className="absolute inset-0 flex justify-center items-center bg-black-2"
        >
          <span className='bg-center h-2/3 w-2/3 bg-no-repeat'
            style={{
              backgroundImage: `url(${bemkm25Logo})`,
            }}></span>
        </div>
      }

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black-1 to-transparent opacity-100"></div>

      {/* Content */}
      <div className="absolute inset-0 p-[30px] flex flex-col justify-end items-start gap-2">
        {!isPresident && (
          <div
            className="self-start rounded-2xl px-4 py-2"
            style={{ backgroundColor: color }}
          >
            <span className="text-sm font-poppins font-normal text-white">
              {name}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizationCard;
