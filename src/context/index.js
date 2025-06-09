import { createContext } from "react";

// For prompt, model, height, width
const ImageParamsContext = createContext();

// For generated images, loading, errors
const ImageGenerationStateContext = createContext();

// For downloaded images list
const DownloadedImagesContext = createContext();

export {
  ImageParamsContext,
  ImageGenerationStateContext,
  DownloadedImagesContext,
};
