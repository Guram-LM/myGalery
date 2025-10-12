import React from 'react'
import type { GalleryType } from '../../components/interface/Interface'
import { Dovload, Herz } from '../../components/icones/Icones'

interface GalerycardProp {
  data: GalleryType[]
  navFoto: (photo: GalleryType) => void
}

const Galerycard: React.FC<GalerycardProp> = ({ data, navFoto }) => {
  return (
    <div className="p-6 min-h-screen w-full">
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full max-w-8xl mx-auto">
        {data.map((item, index) => (
          <div
            key={`${item.id}${index}`}
            onClick={() => navFoto(item)}
            className="relative group overflow-hidden rounded-xl cursor-pointer"
          >
            <img
              src={item.urls?.small ?? '/placeholder.png'} // თუ urls undefined არის, პლეისჰოლდერი გამოჩნდება
              alt={item.alt_description ?? 'Untitled'}
              className="w-full h-64 object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
            />

            <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                className="bg-black/60 text-white px-3 py-1.5 rounded-full hover:bg-teal-500 transition-colors cursor-pointer"
                onClick={(e) => e.stopPropagation()} 
              >
                <Herz />
              </button>
              <button
                className="bg-black/60 text-white text-3xl font-bold px-3 py-3 rounded-full hover:bg-teal-500 transition-colors cursor-pointer"
                onClick={(e) => e.stopPropagation()}
              >
                <Dovload/>
              </button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-xl">
              <p className="text-sm font-semibold truncate">
                {item.alt_description ?? 'Untitled'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Galerycard
