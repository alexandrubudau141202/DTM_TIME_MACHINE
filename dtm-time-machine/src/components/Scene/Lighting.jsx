import React from 'react'

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.3} />
      
      <directionalLight
        position={[10, 10, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      
      <spotLight
        position={[-10, 10, -5]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        castShadow
      />
      
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#ffffff" />
    </>
  )
}

export default Lighting