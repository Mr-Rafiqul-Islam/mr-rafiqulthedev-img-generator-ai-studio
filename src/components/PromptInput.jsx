import React, { useCallback } from "react";
import SearchIcon from "../assets/icons/SearchIcon";
import SendIcon from "../assets/icons/SendIcon";
import { useImageGenerationState, useImageGenerator, useImageParams } from "../hooks";

export default function PromptInput() {
  const { prompt, setPrompt } = useImageParams();
  const { generateImages } = useImageGenerator();
  const { setGenerationError } = useImageGenerationState();

  const handleGenerateClick = useCallback(() => {
    generateImages();
  }, [generateImages]);

  const handleKeyPress = useCallback(
    (e) => {
      if (e.key === "Enter") {
        generateImages();
      }
    },
    [generateImages]
  );

  return (
    <div className="relative mb-8 rounded-full overflow-hidden border border-zinc-700 bg-zinc-900/10 backdrop-blur-sm">
      <div className="flex items-center">
        <div className="pl-5 pr-2">
          <SearchIcon />
        </div>
        <input
          type="text"
          placeholder="Create with Prompts"
          value={prompt}
          onChange={(e) => {
            setPrompt(e.target.value)
            setGenerationError(null)
        }}
          onKeyDown={handleKeyPress}
          className="outline-none w-full py-4 px-2 bg-transparent text-white placeholder-zinc-400 text-lg"
        />
        <button
          onClick={handleGenerateClick}
          className="bg-zinc-800 hover:bg-zinc-700 transition-colors p-4 mr-1 rounded-full"
        >
          <SendIcon />
        </button>
      </div>
    </div>
  );
}
