import React from "react";
import ImagesResult from "../components/layouts/ImagesResult";
import AdvanceSettings from "../components/layouts/AdvanceSettings";
import PromptInput from "../components/PromptInput";
import SectionHeading from "../components/SectionHeading";

export default function CreatePage() {
  
  return (
    <main className="relative z-10">
      {/* Welcome Message */}
      <SectionHeading text="Let's create a masterpiece, Alvian!"/>
      <PromptInput/>
      {/* Suggestions Section */}
      <AdvanceSettings/>
      <ImagesResult/> 
    </main>
  );
}
