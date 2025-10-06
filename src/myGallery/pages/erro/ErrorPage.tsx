import React from "react";

export default function ErrorPage404() {
  const [glitchActive, setGlitchActive] = React.useState(false);
  const [time, setTime] = React.useState(0);
  React.useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 3000);
    const timeInterval = setInterval(() => {
      setTime(t => t + 1);
    }, 50);
    return () => {
      clearInterval(glitchInterval);
      clearInterval(timeInterval);
    };
  }, []);
  const generateMatrix = () => {
    return [...Array(30)].map((_, i) => (
      <div
        key={i}
        className="absolute text-green-500 font-mono text-xs opacity-20"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animation: `matrixFall ${5 + Math.random() * 10}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`
        }}
      >
        {Math.random().toString(36).substring(7)}
      </div>
    ));
  };
  return (
    <div className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* Matrix-style background */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        {generateMatrix()}
      </div>
      {/* Scanline effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `repeating-linear-gradient(
            0deg,
            rgba(0, 255, 0, 0.03) 0px,
            transparent 2px,
            transparent 4px,
            rgba(0, 255, 0, 0.03) 4px
          )`
        }}
      />
      {/* Glitch overlay */}
      {glitchActive && (
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-blue-500/20 mix-blend-screen animate-pulse" />
      )}
      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Error code with terminal style */}
        <div className="mb-8 relative">
          <div className="inline-block border-2 border-green-500 p-6 rounded-lg bg-black/80 backdrop-blur-sm shadow-2xl shadow-green-500/20">
            <div className="flex items-center gap-2 mb-4 text-green-400 font-mono text-sm">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span>system@error:~$</span>
            </div>
            <h1
              className={`text-7xl md:text-9xl font-bold font-mono mb-4 transition-all duration-100 ${
                glitchActive
                  ? 'text-red-500 translate-x-2'
                  : 'text-green-500'
              }`}
              style={{
                textShadow: glitchActive
                  ? '2px 2px #FF0000, -2px -2px #00FFFF'
                  : '0 0 20px rgba(34, 197, 94, 0.5)'
              }}
            >
              500
            </h1>
            <div className="font-mono text-green-400 space-y-1">
              <div className="flex items-center justify-center gap-2">
                <span className="animate-pulse">{'>'}</span>
                <span>INTERNAL SERVER ERROR</span>
              </div>
              <div className="text-xs text-green-600">
                [ERR_CODE: 0x{Math.floor(Math.random() * 1000000).toString(16).toUpperCase()}]
              </div>
            </div>
          </div>
          {/* Pulsing corner decorations */}
          <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-green-500 animate-pulse" />
          <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-green-500 animate-pulse" style={{ animationDelay: '0.5s' }} />
          <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-green-500 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-green-500 animate-pulse" style={{ animationDelay: '1.5s' }} />
        </div>
        {/* Error message box */}
        <div className="border border-green-500/30 rounded-lg p-8 bg-black/60 backdrop-blur-sm mb-8">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 font-mono">
            სერვერის შიდა შეცდომა
          </h2>
          <p className="text-gray-400 text-base md:text-lg mb-6 leading-relaxed">
            სერვერმა წააწყდა მოულოდნელ შეცდომას და ვერ შეძლო თქვენი მოთხოვნის დამუშავება. ჩვენი გუნდი უკვე მუშაობს პრობლემის მოგვარებაზე.
          </p>
          {/* Terminal-style error log */}
          <div className="bg-gray-900 rounded p-4 text-left font-mono text-xs md:text-sm text-green-400 overflow-hidden mb-6">
            <div className="opacity-60">[{new Date().toISOString()}] ERROR: Request failed</div>
            <div className="opacity-60">[{new Date().toISOString()}] Stack trace:</div>
            <div className="opacity-40 ml-4">at handleRequest (server.js:234)</div>
            <div className="opacity-40 ml-4">at processRequest (middleware.js:89)</div>
            <div className="opacity-40 ml-4">at Router.handle (router.js:156)</div>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>სისტემა ცდილობს აღდგენას...</span>
            </div>
          </div>
          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group relative px-8 py-3 bg-green-500 text-black font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:bg-green-400 hover:shadow-lg hover:shadow-green-500/50 font-mono">
              <span className="relative z-10">თავიდან ცდა</span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-500 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            </button>
            <button className="px-8 py-3 border-2 border-green-500 text-green-500 font-semibold rounded-lg hover:bg-green-500/10 transition-all duration-300 font-mono">
              მთავარი გვერდი
            </button>
          </div>
        </div>
        {/* Status info */}
        <div className="flex justify-center items-center gap-6 text-sm font-mono">
          <div className="flex items-center gap-2 text-green-500">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>MONITORING</span>
          </div>
          <div className="text-gray-600">|</div>
          <div className="text-gray-500">
            UPTIME: {Math.floor(time / 20)}s
          </div>
        </div>
      </div>
      <style>{`
        @keyframes matrixFall {
          0% {
            transform: translateY(-100vh);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(100vh);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}