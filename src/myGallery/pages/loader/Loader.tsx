

const Loader = () => {
  return (
    <div className="flex flex-col mt-25 items-center min-h-screen w-full bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50">
    
      <div className="flex space-x-3">
        <div
          className="w-4 h-4 bg-gray-800 rounded-full animate-bounce"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="w-4 h-4 bg-gray-800 rounded-full animate-bounce"
          style={{ animationDelay: "0.2s" }}
        ></div>
        <div
          className="w-4 h-4 bg-gray-800 rounded-full animate-bounce"
          style={{ animationDelay: "0.4s" }}
        ></div>
      </div>
      
      <p className="mt-4 text-gray-800 text-lg font-medium">Loading...</p>
    </div>
  )
}

export default Loader