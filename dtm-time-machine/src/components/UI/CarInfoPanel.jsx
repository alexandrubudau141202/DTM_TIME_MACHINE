import React from 'react'

function CarInfoPanel({ car, era }) {
  if (!car) return null

  return (
    <div className="absolute bottom-8 left-8 z-10 max-w-md">
      <div className="bg-black/60 backdrop-blur-md rounded-lg p-6 space-y-4">
        {/* Header */}
        <div>
          <div className="text-dtm-red text-sm font-bold uppercase tracking-wider">
            {era.name}
          </div>
          <h1 className="text-3xl font-bold mt-1">{car.car}</h1>
          <div className="text-white/60 text-sm mt-1">
            {car.year} Champion · {car.driver}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-white/40 text-xs uppercase">Power</div>
            <div className="text-2xl font-bold">{car.stats.power} HP</div>
          </div>
          <div>
            <div className="text-white/40 text-xs uppercase">Weight</div>
            <div className="text-2xl font-bold">{car.stats.weight} kg</div>
          </div>
          <div>
            <div className="text-white/40 text-xs uppercase">Top Speed</div>
            <div className="text-2xl font-bold">{car.stats.topSpeed} km/h</div>
          </div>
          <div>
            <div className="text-white/40 text-xs uppercase">0-100</div>
            <div className="text-2xl font-bold">{car.stats.acceleration}s</div>
          </div>
        </div>

        {/* Championship Stats */}
        <div className="flex gap-6 pt-4 border-t border-white/10">
          <div>
            <div className="text-white/40 text-xs uppercase">Wins</div>
            <div className="text-xl font-bold text-dtm-red">{car.stats.wins}</div>
          </div>
          <div>
            <div className="text-white/40 text-xs uppercase">Poles</div>
            <div className="text-xl font-bold text-dtm-red">{car.stats.poles}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarInfoPanel