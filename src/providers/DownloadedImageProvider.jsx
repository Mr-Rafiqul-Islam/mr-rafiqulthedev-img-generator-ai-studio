import React, { useCallback, useEffect, useMemo, useState } from "react";
import { DownloadedImagesContext } from "../context";
const LOCAL_STORAGE_KEY = "downloadedImages";
export default function DownloadedImageProvider({ children }) {

  const [downloadedImages, setDownloadedImages] = useState(() => {
    try {
      const storedImages = localStorage.getItem(LOCAL_STORAGE_KEY);
      return storedImages ? JSON.parse(storedImages) : [];
    } catch (error) {
      console.error(
        "Failed to parse downloaded images from localStorage:",
        error
      );
      return [];
    }
  });

  // Effect to save downloadedImages to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(downloadedImages));
    } catch (error) {
      console.error("Failed to save downloaded images to localStorage:", error);
    }
  }, [downloadedImages]);


  // Memoized value for DownloadedImagesContext
  const addDownloadedImage = useCallback((image) => {
    setDownloadedImages((prevImages) => {
      // Check if an image with the same src (URL) already exists to prevent duplicates
      const isDuplicate = prevImages.some((img) => img.src === image.src);
      if (!isDuplicate) {
        return [
          ...prevImages,
          { ...image, downloadDate: new Date().toISOString() },
        ];
      }
      return prevImages;
    });
  }, []);

  const downloadedImagesValue = useMemo(
    () => ({
      downloadedImages,
      addDownloadedImage,
    }),
    [downloadedImages, addDownloadedImage]
  );
  
  return (
    <DownloadedImagesContext.Provider value={downloadedImagesValue}>
      {children}
    </DownloadedImagesContext.Provider>
  );
}
