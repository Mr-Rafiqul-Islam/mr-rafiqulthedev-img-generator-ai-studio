import React from "react";
import ImagesResult from "../components/layouts/ImagesResult";
import AdvanceSettings from "../components/layouts/AdvanceSettings";
import PromptInput from "../components/PromptInput";

export default function CreatePage() {
  
  return (
    <main className="relative z-10">
      {/* Welcome Message */}
      <h2 className="text-4xl font-bold mb-8">
        Let's create a masterpiece, Alvian! <span className="text-2xl">👋</span>
      </h2>
      <PromptInput/>
      {/* Suggestions Section */}
      <AdvanceSettings/>
      <ImagesResult/> 
    </main>
  );
}
