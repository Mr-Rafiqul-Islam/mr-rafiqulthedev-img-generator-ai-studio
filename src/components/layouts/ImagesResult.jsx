import React, { useState } from "react";
import {
  useDownload,
  useImageGenerationState,
} from "../../hooks";
import DownloadIcon from "../../assets/icons/DownloadIcon";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function ImagesResult() {
  const { generatedImages, isGenerating, generationError } =
    useImageGenerationState();
  const { handleDownload } = useDownload();
  const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    const handleClick = (i) => {
      setIndex(i);
      setOpen(true);
    };
  return (
    <div>
      <h3 className="text-zinc-200 mb-4 font-bold text-lg">Result</h3>
      {generationError && (
        <div className="text-red-600 bg-red-100 p-4 rounded-lg mb-6 font-inter">
          <p className="font-bold">Error:</p>
          <p>{generationError}</p>
        </div>
      )}
      {!isGenerating && generatedImages.length === 0 && !generationError && (
        <div className="text-center text-gray-500 py-8 font-inter">
          Enter a prompt and click 'Generate Image' to see results.
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
        {generatedImages.map((image, i) => (
          <div
            className="image-card rounded-xl overflow-hidden cursor-pointer relative"
            key={i}
          >
            {image.status === "success" ? (
              <>
                <span
                  onClick={() => handleDownload(image)}
                  className="absolute bottom-2 right-2 p-1"
                >
                  <DownloadIcon />
                </span>
                <img
                  src={image.src}
                  onError={(e) => {
                    e.target.style.display = "none"; // Hide broken image
                    e.target.parentElement.innerHTML = `<div class="w-full h-48 bg-linear-to-r from-cyan-500 to-blue-500 p-4 text-xl grid place-content-center text-white font-medium font-inter">Unable to Load Image</div>`;
                  }}
                  alt={image.alt}
                  className="w-full h-48 object-cover"
                  onClick={() => handleClick(i)}
                />
              </>
            ) : (
              <div className="w-full h-48 p-4 text-center grid place-content-center bg-linear-to-r from-gray-500 to-gray-400 text-white text-xl font-medium font-inter">
                {image.message || "Error Generating Image"}
              </div>
            )}
          </div>
        ))}
        {isGenerating && (
          <div className="w-full h-48 text-center rounded-xl bg-linear-to-t from-purple-500 to-pink-500 grid place-content-center py-8 text-xl text-white font-semibold font-inter animate-pulse">
            Generating images... Please wait.
          </div>
        )}
        {/* extra feature */}
        <Lightbox
              open={open}
              close={() => setOpen(false)}
              slides={[
                {
                  src: generatedImages[index]?.src
                },
              ]}
              index={index} 
              controller={{
                navigation: false,           
                closeOnBackdropClick: true, 
                closeOnPullDown: true,      
              }}
            />
      </div>
    </div>
  );
}
