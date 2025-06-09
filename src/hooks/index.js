import { useContext } from "react";
import {
  DownloadedImagesContext,
  ImageGenerationStateContext,
  ImageParamsContext,
} from "../context";
import { useImageGenerator } from "./useImageGenerator";
import useImageModels from "./useImageModels";
import { useDownload } from "./useDownload";

// Hook to use ImageParamsContext
const useImageParams = () => useContext(ImageParamsContext);

// Hook to use ImageGenerationStateContext
const useImageGenerationState = () => useContext(ImageGenerationStateContext);

// Hook to use DownloadedImagesContext
const useDownloadedImages = () => useContext(DownloadedImagesContext);

export { useImageParams, useImageGenerationState, useDownloadedImages, useImageGenerator, useImageModels, useDownload };
