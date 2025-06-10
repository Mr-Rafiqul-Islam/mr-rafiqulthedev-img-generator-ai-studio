import { useCallback } from "react";
import { useImageGenerationState, useImageParams } from ".";
import getRandomSeed from "../utils/helper";

const POLLINATIONS_API_BASE_URL = import.meta.env.VITE_IMAGE_GENERATE_API;
const FETCH_TIMEOUT_MS = 30000;
const REQUEST_INTERVAL_MS = 5500; 

// Hook to handle image generation logic
export const useImageGenerator = () => {
  const { prompt, selectedModel, height, width, noLogo } = useImageParams();
  const { setGeneratedImages, setIsGenerating, setGenerationError } =
    useImageGenerationState();

  // Helper function for fetch with timeout
  const fetchWithTimeout = useCallback(
    async (url, options, timeout = FETCH_TIMEOUT_MS) => {
      return Promise.race([
        fetch(url, options),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("Fetch Timeout")), timeout)
        ),
      ]);
    },
    []
  );

  const generateImages = useCallback(
    async (count = 9) => {
      if (!prompt.trim()) {
        setGenerationError("Please enter a prompt to generate an image.");
        return;
      }
      if (!selectedModel) {
        setGenerationError("Please select an image model.");
        return;
      }
      if (isNaN(height) || height <= 0 || isNaN(width) || width <= 0) {
        setGenerationError(
          "Please enter valid positive numbers for height and width."
        );
        return;
      }

      setIsGenerating(true);
      setGenerationError(null);
      setGeneratedImages([]);


      for (let i = 0; i < count; i++) {
        const randomSeed = getRandomSeed(100000, 10000000);

        const imageUrl = `${POLLINATIONS_API_BASE_URL}/${encodeURIComponent(
          prompt
        )}?model=${encodeURIComponent(
          selectedModel
        )}&width=${width}&height=${height}&seed=${randomSeed}&nologo=${noLogo}`;

        let imageResult;
        try {
          const response = await fetchWithTimeout(imageUrl, {}, FETCH_TIMEOUT_MS);
          if (!response.ok) {
              throw new Error(`Image generation failed (HTTP ${response.status})`);
          }
          imageResult = { src: imageUrl, alt: prompt, status: 'success' };
      } catch (error) {
          console.error(`Error generating image ${i + 1} for seed ${randomSeed}:`, error);
          let errorMessage = 'Unknown error';

          if (error instanceof TypeError && error.message === 'Failed to fetch') {
              errorMessage = 'Network issue or server unresponsive.';
          } else if (error.message.includes('Fetch Timeout')) {
              errorMessage = 'Image generation timed out.';
          } else {
              errorMessage = `Generation failed: ${error.message}`;
          }
          imageResult = { src: null, alt: 'Error', status: 'error', message: errorMessage };
      } finally {
          setGeneratedImages(prevImages => [...prevImages, imageResult]);
      }

      // Add delay between requests, except after the last image bcz API needs 1 concurrent request / 5 sec interval.
      if (i < count - 1) {
          await new Promise(resolve => setTimeout(resolve, REQUEST_INTERVAL_MS));
      }
  }
  setIsGenerating(false);
      
    },
    [
      prompt,
      selectedModel,
      noLogo,
      height,
      width,
      fetchWithTimeout,
      setGeneratedImages,
      setIsGenerating,
      setGenerationError,
    ]
  );

  return { generateImages };
};
