import { useCallback } from "react";
import { useDownloadedImages } from ".";

export const useDownload = () => {
  const { addDownloadedImage } = useDownloadedImages();

  const handleDownload = useCallback(
    async (image) => {
      if (!image.src) return;

      try {
        const response = await fetch(image.src);
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = `pollinations-image-of-mr-rafiqulthedev-${image.alt.replace(
          /\s+/g,
          "-"
        )}.jpeg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        // Clean up the object URL after download
        URL.revokeObjectURL(url);

        // Add to downloaded images list in the context
        addDownloadedImage(image);
      } catch (error) {
        console.error("Error downloading image:", error);
      }
    },
    [addDownloadedImage]
  );

  return { handleDownload };
};
