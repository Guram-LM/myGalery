import React from 'react'
import type { GalleryType } from '../../components/interface/Interface'
import { Primary } from '../../components/icones/Icones'
interface UploadProp {
    data: GalleryType
}
const Upload:React.FC<UploadProp> = ({data}) => {
  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 hover:shadow-md transition-shadow duration-200">
        <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
            <Primary/>
        </div>
        <div>
            <p className="text-sm font-bold text-gray-900">
            {new Date(data.created_at).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
            })}
            </p>
            <p className="text-sm text-gray-600">Uploaded</p>
        </div>
        </div>
    </div>
  )
}

export default Upload