
import { Arrow } from '../../components/icones/Icones'

const BackButton = () => {
  return (
    <button
        onClick={() => window.history.back()}
        className="self-start mb-8 group flex items-center gap-3 px-6 py-3 rounded-full bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-x-1"
      >
        <Arrow/>
        <span className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors">Back to Gallery</span>
      </button>
  )
}

export default BackButton