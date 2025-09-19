import React, { useState, type ReactNode } from 'react';

interface BounceClickWrapperProps {
  children: ReactNode;
  onClick: () => void;
  className?: string;
  pressDuration?: number;
  actionDelay?: number;
  dataAos?: string;
  dataAosDelay?: string;
}

const BounceClickWrapper: React.FC<BounceClickWrapperProps> = ({
  children,
  onClick,
  className = '',
  pressDuration = 200,
  actionDelay = 300,  
  dataAos,
  dataAosDelay,
}) => {
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const handleWrapperClick = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    setTimeout(() => {
      setIsAnimating(false);

      setTimeout(() => {
        onClick();
      }, actionDelay);
    }, pressDuration);
  };

  const animationClasses = isAnimating
    ? 'opacity-80 scale-[0.98]'
    : 'opacity-100 scale-100';

  return (
    <div
      onClick={handleWrapperClick}
      className={`cursor-pointer transition-transform duration-200 ${animationClasses} ${className}`}
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
    >
      {children}
    </div>
  );
};

export default BounceClickWrapper;