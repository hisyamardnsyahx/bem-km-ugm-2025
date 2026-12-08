import React, { useState, useEffect } from 'react';
import { FloatingButton } from './FloatingButton';
import { ChatbotModal } from './ChatbotModal';

export const FloatingButtonDemo: React.FC = () => {
  const [isChatbotOpen, setIsChatbotOpen] = useState(() => {
    const storedState = localStorage.getItem('isChatbotOpen');
    return storedState ? JSON.parse(storedState) : false;
  });

  useEffect(() => {
    localStorage.setItem('isChatbotOpen', JSON.stringify(isChatbotOpen));
  }, [isChatbotOpen]);

  const handleClick = () => {
    setIsChatbotOpen(true);
  };

  const handleCloseChatbot = () => {
    setIsChatbotOpen(false);
  };

  return (
    <>
      {!isChatbotOpen && (
        <FloatingButton
          onClick={handleClick}
        />
      )}
      
      <ChatbotModal 
        isOpen={isChatbotOpen}
        onClose={handleCloseChatbot}
      />
    </>
  );
};
