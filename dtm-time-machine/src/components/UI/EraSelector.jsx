import React from 'react'

function EraSelector({ eras, selectedEra, onSelectEra, selectedYear, onSelectYear }) {
  const currentEra = eras[selectedEra]

  return (
    <div className="absolute top-8 left-8 z-10 space-y-4">
      {/* Era Buttons */}
      <div className="flex gap-3">
        {Object.entries(eras).map(([key, era]) => (
          <button
            key={key}
            onClick={() => onSelectEra(key)}
            className={`
              px-6 py-3 rounded-lg font-bold text-sm uppercase tracking-wider
              transition-all duration-300 backdrop-blur-sm
              ${selectedEra === key 
                ? 'bg-dtm-red text-white scale-105' 
                : 'bg-white/10 text-white/60 hover:bg-white/20'
              }
            `}
          >
            {era.name}
          </button>
        ))}
      </div>

      {/* Year Selector */}
      <div className="bg-black/60 backdrop-blur-md rounded-lg p-4">
        <div className="text-xs text-white/60 uppercase tracking-wider mb-2">
          Championship Year
        </div>
        <div className="flex gap-2">
          {currentEra.championshipCars.map((car) => (
            <button
              key={car.year}
              onClick={() => onSelectYear(car.year)}
              className={`
                px-4 py-2 rounded text-lg font-bold
                transition-all duration-300
                ${selectedYear === car.year
                  ? 'bg-dtm-red text-white'
                  : 'bg-white/10 text-white/60 hover:bg-white/20'
                }
              `}
            >
              {car.year}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default EraSelector