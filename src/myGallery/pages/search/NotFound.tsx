import React from 'react'
import type { GalleryType } from '../../components/interface/Interface'

interface NotFoundProp {
    isLoading: boolean
    debauns: string
    gallery: GalleryType[] 
}

const NotFound:React.FC<NotFoundProp> = ({debauns, gallery, isLoading}) => {
  return (
    <>
        {!isLoading && debauns && gallery.length === 0 && (
            <p className="text-gray-500 mt-10 text-lg min-h-screen">
            No results found for “{debauns}”
            </p>
        )}
    </>
  )
}

export default NotFound