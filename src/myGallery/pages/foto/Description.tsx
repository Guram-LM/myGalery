import React from 'react';
import type { GalleryType } from '../../components/interface/Interface';

interface DescriptionProp {
  data: GalleryType;
}

const Description: React.FC<DescriptionProp> = ({ data }) => {
  return (
    <>
      {data.description && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6">
          <p className="text-gray-700 leading-relaxed text-base">
            {data.description}
          </p>
        </div>
      )}
    </>
  );
};

export default Description;
