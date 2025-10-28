import { useState, useEffect } from 'react';

interface UseImageLoaderReturn {
  isLoading: boolean;
  progress: number; // Tambahkan state progress
  loadedImages: Set<string>;
  failedImages: Set<string>;
}

export const useImageLoader = (imageUrls: string[]): UseImageLoaderReturn => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0); // State untuk progress
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!imageUrls || imageUrls.length === 0) {
      setIsLoading(false);
      setProgress(100);
      return;
    }

    const totalImages = imageUrls.length;
    let loadedCount = 0;

    setIsLoading(true);
    setProgress(0);
    setLoadedImages(new Set());
    setFailedImages(new Set());

    const updateProgress = () => {
      loadedCount++;
      const currentProgress = (loadedCount / totalImages) * 100;
      setProgress(currentProgress);

      if (loadedCount === totalImages) {
        setTimeout(() => {
          setIsLoading(false);
        }, 500);
      }
    };

    imageUrls.forEach(url => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        setLoadedImages(prev => new Set(prev).add(url));
        updateProgress();
      };
      img.onerror = () => {
        setFailedImages(prev => new Set(prev).add(url));
        updateProgress();
      };
    });
    
  }, []);

  return { isLoading, progress, loadedImages, failedImages };
};