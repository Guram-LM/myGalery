import React from 'react';
import { Like } from '../../components/icones/Icones';
import type { GalleryType } from '../../components/interface/Interface';

interface MetaInfoProp {
  data: GalleryType;
}
const MetaInfo: React.FC<MetaInfoProp> = ({ data }) => {
  return (
    <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-2xl p-5 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
          <Like />
        </div>
        <div>
          <p className="text-2xl font-bold text-gray-900">
            {data.likes.toLocaleString()}
          </p>
          <p className="text-sm text-gray-600">Likes</p>
        </div>
      </div>
    </div>
  );
};

export default MetaInfo;
