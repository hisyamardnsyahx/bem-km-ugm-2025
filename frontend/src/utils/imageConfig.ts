export const getImageURL = (image?: string): string | undefined => {
  return image ? `${import.meta.env.VITE_API_BASE_URL}/api/uploads/${image}` : undefined;
};

export const extractImageUrls = (images: (string | undefined | null)[]): string[] => {
  return images.filter((image): image is string => Boolean(image));
};
