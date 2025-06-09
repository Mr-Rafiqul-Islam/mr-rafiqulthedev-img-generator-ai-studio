import React from "react";
import logo from '../assets/logo.svg'

export default function Logo() {
  return (
    <div className="flex items-center">
      <img src={logo} className="h-10" />
    </div>
  );
}
