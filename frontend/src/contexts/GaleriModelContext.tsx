import React, { createContext, useState, useContext, useCallback, type ReactNode } from 'react';
import type { Article } from '../types/Article';

interface GaleriModalContextState {
  isOpen: boolean;
  articles: Article[];
  currentIndex: number;
  openModal: (articles: Article[], startIndex: number) => void;
  closeModal: () => void;
  navigateToNext: () => void;
  navigateToPrev: () => void;
  jumpToIndex: (index: number) => void;
}

const GaleriModalContext = createContext<GaleriModalContextState | undefined>(undefined);

export const ModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [modalState, setModalState] = useState<{
    articles: Article[];
    currentIndex: number;
    isOpen: boolean;
  }>({
    articles: [],
    currentIndex: 0,
    isOpen: false,
  });

  const openModal = useCallback((articles: Article[], startIndex: number) => {
    setModalState({ articles, currentIndex: startIndex, isOpen: true });
    document.body.style.overflow = 'hidden'; // Mencegah scroll di background
  }, []);

  const closeModal = useCallback(() => {
    setModalState(prevState => ({ ...prevState, isOpen: false }));
    document.body.style.overflow = 'auto'; // Mengembalikan scroll
  }, []);

  const navigateToNext = useCallback(() => {
    setModalState(prevState => ({
      ...prevState,
      currentIndex: (prevState.currentIndex + 1) % prevState.articles.length,
    }));
  }, []);

  const navigateToPrev = useCallback(() => {
    setModalState(prevState => ({
      ...prevState,
      currentIndex: (prevState.currentIndex - 1 + prevState.articles.length) % prevState.articles.length,
    }));
  }, []);
  
  const jumpToIndex = useCallback((index: number) => {
    setModalState(prevState => ({
      ...prevState,
      currentIndex: index,
    }));
  }, []);

  const value = {
    isOpen: modalState.isOpen,
    articles: modalState.articles,
    currentIndex: modalState.currentIndex,
    openModal,
    closeModal,
    navigateToNext,
    navigateToPrev,
    jumpToIndex,
  };

  return (
    <GaleriModalContext.Provider value={value}>
      {children}
    </GaleriModalContext.Provider>
  );
};

export const useModal = (): GaleriModalContextState => {
  const context = useContext(GaleriModalContext);
  if (context === undefined) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};