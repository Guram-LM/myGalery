import React from 'react';
import type { GalleryType } from '../../components/interface/Interface';

interface UserInfoProp {
  data: GalleryType;
}

const UserInfo: React.FC<UserInfoProp> = ({ data }) => {
  return (
    <div className="flex items-center gap-5 pb-6 border-b border-gray-100">
      <div className="relative">
        <img
          src={data.user.profile_image.medium}
          alt={data.user.name}
          className="w-16 h-16 rounded-full ring-4 ring-blue-50 shadow-md"
        />
        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full ring-4 ring-white"></div>
      </div>
      <div className="flex-1">
        <p className="font-bold text-xl text-gray-900">{data.user.name}</p>
        {data.user.portfolio_url && (
          <a
            href={data.user.portfolio_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium mt-1 group"
          >
            <span>Visit Portfolio</span>
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
};

export default UserInfo;
