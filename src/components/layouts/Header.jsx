import React from 'react'
import Logo from '../Logo'

export default function Header({route,setRoute}) {
  return (
    <header className="flex items-center mb-12 justify-between">
        <Logo/>
        <ul className="ml-4 text-sm text-zinc-400 flex gap-8">
          <a
            href="#"
            className={`hover:text-zinc-200 cursor-pointer transition-all ${
              route == "Create" && "font-medium text-zinc-200"
            }`}
            onClick={() => setRoute("Create")}
          >
            Create Image
          </a>
          <a
            href="#"
            className={`hover:text-zinc-200 cursor-pointer transition-all ${
              route == "Download" && "font-medium text-zinc-200"
            }`}
            onClick={() => setRoute("Download")}
          >
            Downloaded
          </a>
        </ul>
      </header>
  )
}
