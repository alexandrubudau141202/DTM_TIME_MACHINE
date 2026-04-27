import React, { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import gsap from 'gsap'
import * as THREE from 'three'

function CarModel({ model, color }) {
  const groupRef = useRef()
  const gltf = useGLTF(model ? `/models/cars/${model}` : null)

  useEffect(() => {
    if (groupRef.current) {
      // Entrance animation
      gsap.from(groupRef.current.position, {
        y: 5,
        duration: 1.5,
        ease: 'power3.out'
      })
      
      gsap.from(groupRef.current.rotation, {
        y: Math.PI * 2,
        duration: 1.5,
        ease: 'power3.out'
      })
    }
  }, [model])

  useEffect(() => {
    if (gltf?.scene && color) {
      // Apply manufacturer color to car body
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          // Keep original materials but tint them
          if (child.material.name?.includes('Body') || child.material.name?.includes('body')) {
            child.material.color.set(color)
          }
        }
      })
    }
  }, [gltf, color])

  if (!gltf) return null

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      <primitive object={gltf.scene} scale={1} />
    </group>
  )
}

export default CarModel