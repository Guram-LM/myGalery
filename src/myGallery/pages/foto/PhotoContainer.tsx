import React from 'react'
import type { GalleryType } from '../../components/interface/Interface'

interface PhotoContainerProp {
    data: GalleryType
}

const PhotoContainer:React.FC<PhotoContainerProp> = ({data}) => {
  return (
    <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
        <img
        src={data.urls.full}
        alt={data.alt_description || "photo"}
        className="w-full object-contain max-h-[75vh] transition-transform duration-500 hover:scale-105"
        />
    </div>
  )
}

export default PhotoContainer