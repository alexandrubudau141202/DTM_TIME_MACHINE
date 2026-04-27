import React, { useState } from 'react'
import DTMScene from './components/Scene/DTMScene'
import EraSelector from './components/UI/EraSelector'
import CarInfoPanel from './components/UI/CarInfoPanel'
import LoadingScreen from './components/UI/LoadingScreen'
import { DTM_ERAS } from './data/eras'

function App() {
  const [selectedEra, setSelectedEra] = useState('class1_90s')
  const [selectedYear, setSelectedYear] = useState(1993)
  const [isLoading, setIsLoading] = useState(true)

  const currentCar = DTM_ERAS[selectedEra].championshipCars.find(
    car => car.year === selectedYear
  )

  const handleEraChange = (eraKey) => {
    setSelectedEra(eraKey)
    setSelectedYear(DTM_ERAS[eraKey].championshipCars[0].year)
  }

  const handleYearChange = (year) => {
    setSelectedYear(year)
  }

  return (
    <div className="w-full h-full relative">
      {isLoading && <LoadingScreen />}
      
      <DTMScene 
        car={currentCar} 
        onLoadComplete={() => setIsLoading(false)}
      />
      
      <EraSelector 
        eras={DTM_ERAS}
        selectedEra={selectedEra}
        onSelectEra={handleEraChange}
        selectedYear={selectedYear}
        onSelectYear={handleYearChange}
      />
      
      <CarInfoPanel car={currentCar} era={DTM_ERAS[selectedEra]} />
    </div>
  )
}

export default App