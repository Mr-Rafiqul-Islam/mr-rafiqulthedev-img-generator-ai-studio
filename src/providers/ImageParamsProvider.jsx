import React, { useMemo, useState } from "react";
import { ImageParamsContext } from "../context";

export default function ImageParamsProvider({ children }) {

  const [prompt, setPrompt] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [noLogo, setNoLogo] = useState(false);
  const [height, setHeight] = useState(1024);
  const [width, setWidth] = useState(1024);

  // Memoized value 
  const imageParamsValue = useMemo(
    () => ({
      prompt,
      setPrompt,
      selectedModel,
      setSelectedModel,
      noLogo,
      setNoLogo,
      height,
      setHeight,
      width,
      setWidth,
    }),
    [
      prompt,
      setPrompt,
      selectedModel,
      setSelectedModel,
      noLogo,
      setNoLogo,
      height,
      setHeight,
      width,
      setWidth,
    ]
  );
  return (
    <ImageParamsContext.Provider value={imageParamsValue}>
      {children}
    </ImageParamsContext.Provider>
  );
}
