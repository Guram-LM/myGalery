import { Link } from 'react-router-dom'
import type { GalleryType } from '../../components/interface/Interface'

interface DetailCardProp {
    data: GalleryType
}

const DetailCard:React.FC<DetailCardProp> = ({data}) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      {/* Back Button */}
      <Link
        to="/"
        className="self-start mb-6 text-blue-600 hover:underline flex items-center gap-2"
      >
        ← Back to Gallery
      </Link>

      {/* Photo */}
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-md overflow-hidden">
        <img
          src={data.urls.full}
          alt={data.alt_description || "photo"}
          className="w-full object-contain max-h-[80vh] bg-gray-100"
        />

        {/* Info Section */}
        <div className="p-6 space-y-4">
          {/* User Info */}
          <div className="flex items-center gap-4">
            <img
              src={data.user.profile_image.medium}
              alt={data.user.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <p className="font-semibold text-lg">{data.user.name}</p>
              {data.user.portfolio_url && (
                <a
                  href={data.user.portfolio_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-500 hover:underline"
                >
                  Visit portfolio
                </a>
              )}
            </div>
          </div>

          {/* Description */}
          {data.description && (
            <p className="text-gray-700 leading-relaxed">{data.description}</p>
          )}

          {/* Meta info */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-gray-600">
            <p>
              ❤️ <strong>{data.likes}</strong> likes
            </p>
            <p>
              📏 {data.width} × {data.height}px
            </p>
            {data.color && (
              <div className="flex items-center gap-2">
                🎨 Color:
                <span
                  className="w-6 h-6 rounded-full border"
                  style={{ backgroundColor: data.color }}
                />
              </div>
            )}
            <p>
              📅 Uploaded: {new Date(data.created_at).toLocaleDateString()}
            </p>
            {data.location?.name && (
              <p>📍 {data.location.name}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailCard