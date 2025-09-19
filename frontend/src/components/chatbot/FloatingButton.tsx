import React from 'react';
import speechBubbleIcon from '../../assets/icons/speech-bubble-frame.svg';

interface FloatingButtonProps {
  onClick?: () => void;
  className?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

export const FloatingButton: React.FC<FloatingButtonProps> = ({
  onClick,
  className = "",
  position = 'bottom-right'
}) => {
  const positionClasses = {
    'bottom-right': 'bottom-6 right-6',
    'bottom-left': 'bottom-6 left-6',
    'top-right': 'top-6 right-6',
    'top-left': 'top-6 left-6'
  };

  return (
    <button
      onClick={onClick}
      className={`
        fixed ${positionClasses[position]} z-50
        w-16 h-16 md:w-20 md:h-20
        bg-[#BC9A56]
        rounded-3xl
        flex items-center justify-center
        transition-all duration-200 ease-in-out
        hover:scale-105
        active:scale-95
        cursor-pointer
        ${className}
      `}      style={{
        boxShadow: '0px 0px 16px 0px rgba(0, 0, 0, 0.25)'
      }}
    >
        <img
          src={speechBubbleIcon}
          alt="Speech Bubble"
          className="w-10 h-10 md:w-12 md:h-12"
        />
    </button>
  );
};
