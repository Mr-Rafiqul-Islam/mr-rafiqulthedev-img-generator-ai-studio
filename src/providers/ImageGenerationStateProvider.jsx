import React, { useMemo, useState } from 'react'
import { ImageGenerationStateContext } from '../context';

export default function ImageGenerationStateProvider({children}) {
    const [generatedImages, setGeneratedImages] = useState([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [generationError, setGenerationError] = useState(null);

    // Memoized value for ImageGenerationStateContext
    const imageGenerationStateValue = useMemo(() => ({
        generatedImages, setGeneratedImages,
        isGenerating, setIsGenerating,
        generationError, setGenerationError,
    }), [generatedImages, setGeneratedImages, isGenerating, setIsGenerating, generationError, setGenerationError]);

  return (
    <ImageGenerationStateContext.Provider value={imageGenerationStateValue}>
        {children}
    </ImageGenerationStateContext.Provider>
  )
}
