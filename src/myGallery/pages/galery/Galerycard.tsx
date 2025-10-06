import React from 'react'
import type { GalleryType } from '../../components/interface/Interface'


interface GalerycardProp {
    data: GalleryType[]
}

const Galerycard:React.FC<GalerycardProp> = ({data}) => {
  return (
    <div className="p-6  min-h-screen">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {data.map(item => (
            <div
                key={item.id}
                className="border-2 border-green-500 rounded-lg overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl bg-black/80"
            >
                <img
                src={item.urls.small}
                alt={item.alt_description ?? ""}
                className="w-full h-64 object-cover"
                />
                <div className="p-4 text-white">
                <p className="text-sm font-semibold truncate">{item.alt_description ?? "Untitled"}</p>
                </div>
            </div>
            ))}
        </div>
    </div>
  )
}

export default Galerycard