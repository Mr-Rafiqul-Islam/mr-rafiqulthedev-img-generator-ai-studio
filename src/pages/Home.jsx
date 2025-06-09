import React, { useState } from "react";
import Header from "../components/layouts/Header";
import CreatePage from "./CreatePage";
import DownloadPage from "./DownloadPage";

export default function Home() {
  const [route, setRoute] = useState("Create");

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Header/Logo */}
      <Header route={route} setRoute={setRoute} />
      {/* Glow */}
      <div className="fixed -bottom-1/4 -right-0 ">
        <div className="h-96 w-96 bg-gradient-to-r from-pink-600 to-indigo-400 rotate-90 rounded-full blur-[180px] "></div>
      </div>
      {/* Main Content */}
      {route == "Create" ? <CreatePage /> : <DownloadPage />}
    </div>
  );
}
