import React from 'react'
import type { GalleryType } from '../../components/interface/Interface'

interface NextPageBottonProp {
    gallery: GalleryType[] 
    isFetching: boolean
    page: number
    setPage: (page: number) => void
}

const NextPageBotton:React.FC<NextPageBottonProp> = ({gallery, isFetching, setPage, page}) => {
  return (
    <>
        {gallery.length > 0 && (
            <button
            onClick={() => setPage(page + 1)}
            disabled={isFetching}
            className="mt-15 mb-15 px-6 py-3 bg-blue-500 text-white text-lg font-medium 
                        rounded-2xl shadow hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
            {isFetching ? "Loading..." : "Load more"}
            </button>
        )}
    </>
  )
}

export default NextPageBotton