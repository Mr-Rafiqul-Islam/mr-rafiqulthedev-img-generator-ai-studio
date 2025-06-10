import React, { useState } from "react";
import { useDownload, useDownloadedImages } from "../hooks";
import DownloadIcon from "../assets/icons/DownloadIcon";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import SectionHeading from "../components/SectionHeading";

export default function DownloadPage() {
  const { handleDownload } = useDownload();
  const { downloadedImages } = useDownloadedImages();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const handleClick = (i) => {
    setIndex(i);
    setOpen(true);
  };

  return (
    <main className="relative z-10">
      {/* Welcome Message */}
      <SectionHeading text="Downloaded"/>
      {/* Image Presets Section */}
      <div>
        {downloadedImages.length === 0 ? (
          <div className="text-center text-gray-500 py-8 text-xl font-inter">
            You haven't downloaded any images yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {downloadedImages.map((image, i) => (
              <div
                key={`${image.src}-${i}`} // Using src and index for a more unique key
              >
                <div className="image-card rounded-tl-xl rounded-tr-xl overflow-hidden cursor-pointer relative">
                  <span
                    onClick={() => handleDownload(image)}
                    className="absolute bottom-2 right-2  p-1 "
                  >
                    <DownloadIcon />
                  </span>
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.parentElement.innerHTML = `<div class="w-full h-48 bg-linear-to-r from-cyan-500 to-blue-500 p-2 text-center text-xl grid place-content-center text-white font-medium font-inter">Unable to Load Image</div>`;
                    }}
                    onClick={() => handleClick(i)}
                  />
                </div>
                <div className="bg-black bg-opacity-60 text-white p-2 text-sm font-inter">
                  <p className="truncate font-medium">Prompt: {image.alt}</p>
                  <p className="text-xs text-gray-300">
                    Downloaded:{" "}
                    {new Date(image.downloadDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}

            {/* extra feature added */}
            <Lightbox
              open={open}
              close={() => setOpen(false)}
              slides={[
                {
                  src: downloadedImages[index]?.src
                },
              ]}
              controller={{
                navigation: false,           
                closeOnBackdropClick: true, 
                closeOnPullDown: true,      
              }}
            />
          </div>
        )}
      </div>
    </main>
  );
}
