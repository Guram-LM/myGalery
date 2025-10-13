
import { useNavigate } from 'react-router-dom';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
    
      <h1 className="text-9xl font-bold text-red-500 mb-6">500</h1>

    
      <p className="text-xl md:text-2xl mb-4 text-center">
        სამწუხაროდ, გვერდი ვერ მოიძებნა.
      </p>
      <p className="text-gray-400 mb-8 text-center">
        შეიძლება URL არასწორია ან გვერდი წაშლილია.
      </p>

      
      <div className="flex gap-4">
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 bg-red-500 hover:bg-red-600 rounded-lg transition-colors font-semibold"
        >
          მთავარი გვერდი
        </button>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 border border-red-500 hover:bg-red-500/20 rounded-lg transition-colors font-semibold"
        >
          თავიდან ცდა
        </button>
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-red-900 via-gray-900 to-black opacity-20 -z-10" />
    </div>
  );
}

export default ErrorPage
