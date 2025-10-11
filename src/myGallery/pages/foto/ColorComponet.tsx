import React from 'react'
import type { GalleryType } from '../../components/interface/Interface'

interface ColorComponetProp {
    data: GalleryType
}
const ColorComponet:React.FC<ColorComponetProp> = ({data}) => {
  return (
    <>
        {data.color && (
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                <div
                    className="w-8 h-8 rounded-lg shadow-md"
                    style={{ backgroundColor: data.color }}
                />
                </div>
                <div>
                <p className="text-sm font-bold text-gray-900 uppercase">{data.color}</p>
                <p className="text-sm text-gray-600">Primary Color</p>
                </div>
            </div>
            </div>
        )}
    </>
  )
}

export default ColorComponet