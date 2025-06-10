import React from "react";
import { useImageParams } from "../hooks";

const ToggleSwitch = () => {
  const { noLogo, setNoLogo } = useImageParams();

  return (
    <button
      onClick={() => setNoLogo((noLogo) => !noLogo)}
      className={`relative w-12 h-6 rounded-full transition-colors duration-300 ease-in-out
        ${noLogo ? "bg-blue-600" : "bg-[#3b82f6]"}`}
    >
      <span
        className={`absolute left-1 top-1 w-4 h-4 rounded-full bg-white transition-transform duration-300
          ${noLogo ? "translate-x-6" : "translate-x-0"}`}
      />
    </button>
  );
};

export default ToggleSwitch;
