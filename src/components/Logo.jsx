import React from "react";
import logo from '../assets/logo1.svg'

export default function Logo() {
  return (
    <div className="flex items-center">
      <img src={logo} className="h-10" />
      <h1 className="text-2xl font-bold ml-2">AI Image Studio</h1>
    </div>
  );
}
