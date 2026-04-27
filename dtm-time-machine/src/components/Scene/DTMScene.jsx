import React, { Suspense, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'
import CarModel from './CarModel'
import Lighting from './Lighting'

function DTMScene({ car, onLoadComplete }) {
  useEffect(() => {
    // Simulate loading complete after model loads
    const timer = setTimeout(() => {
      onLoadComplete?.()
    }, 1500)
    return () => clearTimeout(timer)
  }, [car, onLoadComplete])

  return (
    <Canvas
      camera={{ position: [6, 3, 6], fov: 50 }}
      gl={{ antialias: true }}
      shadows
    >
      <color attach="background" args={['#0A0A0A']} />
      
      <Suspense fallback={null}>
        <Lighting />
        
        <CarModel model={car?.model} color={car?.color} />
        
        <ContactShadows
          position={[0, -0.5, 0]}
          opacity={0.4}
          scale={10}
          blur={2}
          far={4}
        />
        
        <Environment preset="city" />
      </Suspense>
      
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={4}
        maxDistance={12}
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2.2}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  )
}

export default DTMScene