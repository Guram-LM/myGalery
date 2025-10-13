import React from 'react';
import { Dimensionsico } from '../../components/icones/Icones';
import type { GalleryType } from '../../components/interface/Interface';

interface DimensionsProp {
  data: GalleryType;
}

const Dimensions: React.FC<DimensionsProp> = ({ data }) => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
          <Dimensionsico />
        </div>
        <div>
          <p className="text-base font-bold text-gray-900">
            {data.width} × {data.height}
          </p>
          <p className="text-sm text-gray-600">Dimensions</p>
        </div>
      </div>
    </div>
  );
};

export default Dimensions;
