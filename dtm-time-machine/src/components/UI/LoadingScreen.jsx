import React from 'react'

function LoadingScreen() {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-dtm-black">
      <div className="text-center space-y-4">
        <div className="text-6xl font-bold text-dtm-red animate-pulse">
          DTM
        </div>
        <div className="text-white/60 uppercase tracking-widest">
          Loading Time Machine...
        </div>
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-dtm-red w-1/2 animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen