import { useEffect, useState } from 'react'
import { useLoader } from '@react-three/fiber'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'

export function useGLTFLoader(modelPath) {
  const [model, setModel] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!modelPath) return

    setLoading(true)
    const loader = new GLTFLoader()

    loader.load(
      `/models/cars/${modelPath}`,
      (gltf) => {
        setModel(gltf.scene)
        setLoading(false)
      },
      undefined,
      (err) => {
        console.error('Error loading model:', err)
        setError(err)
        setLoading(false)
      }
    )
  }, [modelPath])

  return { model, loading, error }
}