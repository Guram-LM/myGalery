import type { GalleryType } from '../../components/interface/Interface'

interface DetailCardProp {
    data: GalleryType
}

const DetailCard:React.FC<DetailCardProp> = ({data}) => {
  return (
         <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-50 flex flex-col items-center p-4 md:p-8">
      {/* Back Button */}
      <button
        onClick={() => window.history.back()}
        className="self-start mb-8 group flex items-center gap-3 px-6 py-3 rounded-full bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-x-1"
      >
        <svg className="w-5 h-5 text-gray-700 group-hover:text-blue-600 group-hover:-translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors">Back to Gallery</span>
      </button>
      {/* Main Card */}
      <div className="max-w-6xl w-full bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
        {/* Photo Container */}
        <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          <img
            src={data.urls.full}
            alt={data.alt_description || "photo"}
            className="w-full object-contain max-h-[75vh] transition-transform duration-500 hover:scale-105"
          />
        </div>
        {/* Info Section */}
        <div className="p-8 md:p-10 space-y-8">
          {/* User Info */}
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
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              )}
            </div>
          </div>
          {/* Description */}
          {data.description && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6">
              <p className="text-gray-700 leading-relaxed text-base">{data.description}</p>
            </div>
          )}
          {/* Meta Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Likes */}
            <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-2xl p-5 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{data.likes.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Likes</p>
                </div>
              </div>
            </div>
            {/* Dimensions */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </div>
                <div>
                  <p className="text-base font-bold text-gray-900">{data.width} × {data.height}</p>
                  <p className="text-sm text-gray-600">Dimensions</p>
                </div>
              </div>
            </div>
            {/* Color */}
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
            {/* Upload Date */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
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
            {/* Location */}
            {data.location?.name && (
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-5 hover:shadow-md transition-shadow duration-200 sm:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-base font-bold text-gray-900">{data.location.name}</p>
                    <p className="text-sm text-gray-600">Location</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailCard