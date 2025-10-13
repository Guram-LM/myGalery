import React from 'react';
import type { GalleryType } from '../../components/interface/Interface';
import { Uploaded } from '../../components/icones/Icones';

interface LocationProp {
  data: GalleryType;
}
const Location: React.FC<LocationProp> = ({ data }) => {
  return (
    <>
      {data.location?.name && (
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-5 hover:shadow-md transition-shadow duration-200 sm:col-span-2">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
              <Uploaded />
            </div>
            <div>
              <p className="text-base font-bold text-gray-900">
                {data.location.name}
              </p>
              <p className="text-sm text-gray-600">Location</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Location;
