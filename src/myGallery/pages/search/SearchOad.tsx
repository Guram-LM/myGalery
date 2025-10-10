import React from 'react'
import Loader from '../loader/Loader'
import type { GalleryType } from '../../components/interface/Interface'

interface SearchOadProp {
    isLoading: boolean
    gallery: GalleryType[]
}

const SearchOad:React.FC<SearchOadProp> = ({gallery, isLoading}) => {
  return (
    <>
        {isLoading && gallery.length === 0 && (
            <div className="flex justify-center items-center w-full">
                <Loader />
            </div>
        )}
    </>
  )
}

export default SearchOad