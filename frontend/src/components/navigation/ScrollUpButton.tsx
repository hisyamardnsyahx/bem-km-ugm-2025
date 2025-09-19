import React, { useState, useEffect } from 'react';
import './ScrollUpButton.css'; 
import scrollUpIcon from '../../assets/svgs/scrollup.svg';

const ScrollUpButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = () => {
    const scrollPosition = window.scrollY;

    if (scrollPosition > 200) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div>
        <button
          className={`scroll-up-button ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-[150%] opacity-0'} transition-all ease-in-out duration-500`}
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          <img src={scrollUpIcon} alt="Scroll Up" />
        </button>
    </div>
  );
};

export default ScrollUpButton;
