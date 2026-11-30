'use client'

import { Canvas } from '@react-three/fiber'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

export default function HeroScene2() {
  const { t } = useLanguage()
  const [mirrorTapped, setMirrorTapped] = useState(false)

  useEffect(() => {
  // No-op for reduced-motion support
}, [])

  // Saree colors for wardrobe
  const sareeColors = [
    '#8B0000', // maroon
    '#FF8C00', // mustard
    '#008080', // teal
    '#FF69B4', // pink
    '#FFD700', // gold
    '#8B4513', // brown silk
    '#4B0082', // indigo
    '#DC143C', // crimson
  ]

  // Wardrobe with sarees
  const Wardrobe = () => (
    <group position={[-2.5, 0.5, -1]}>
      {/* Wardrobe frame */}
      <mesh position={[0, 1.2, 0]} receiveShadow>
        <boxGeometry args={[2.5, 2.5, 0.3]} />
        <meshStandardMaterial color="#5D4037" roughness={0.7} metalness={0.1} />
      </mesh>
      {/* Wardrobe doors */}
      <mesh position={[-1.1, 1.2, 0.2]} receiveShadow>
        <boxGeometry args={[0.5, 2.5, 0.1]} />
        <meshStandardMaterial color="#6D4C3D" roughness={0.6} />
      </mesh>
      <mesh position={[1.1, 1.2, 0.2]} receiveShadow>
        <boxGeometry args={[0.5, 2.5, 0.1]} />
        <meshStandardMaterial color="#6D4C3D" roughness={0.6} />
      </mesh>
      {/* Shelves */}
      {[-0.8, -0.2, 0.4, 1.0].map((y, i) => (
        <mesh key={i} position={[0, y + 1.2, -0.1]} receiveShadow>
          <boxGeometry args={[2.3, 0.05, 0.4]} />
          <meshStandardMaterial color="#5D4037" roughness={0.7} />
        </mesh>
      ))}
      {/* Hanging rod */}
      <mesh position={[0, 2.2, -0.15]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 2.3]} />
        <meshStandardMaterial color="#B8860B" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Hanging sarees */}
      {sareeColors.map((color, i) => (
        <mesh
          key={i}
          position={[-1.0 + i * 0.3, 1.8, -0.1]}
          rotation={[0, Math.sin(i) * 0.1, 0]}
          scale={[0.8, 1.2, 0.02]}
        >
          <planeGeometry args={[1, 1, 8, 8]} />
          <meshStandardMaterial
            color={color}
            side={2}
            roughness={0.6}
            metalness={0.1}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
      {/* Folded sarees on shelves */}
      {sareeColors.map((color, i) => (
        <mesh
          key={`folded-${i}`}
          position={[-0.8 + (i % 4) * 0.6, 0.7 + Math.floor(i / 4) * 0.6, -0.05]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.4, 0.3, 0.05]}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={color} roughness={0.8} />
        </mesh>
      ))}
    </group>
  )

  // Woman at mirror
  const WomanAtMirror = () => (
    <group position={[0, 0, 0]} onClick={() => setMirrorTapped(true)}>
      {/* Standing mirror */}
      <mesh position={[0, 1.5, 1.5]} receiveShadow>
        <boxGeometry args={[1.2, 2.5, 0.1]} />
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.9}
          roughness={0.1}
          envMapIntensity={1}
        />
      </mesh>
      {/* Mirror frame */}
      <mesh position={[0, 1.5, 1.55]} scale={[1.25, 2.55, 0.1]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#8B4513" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Mirror reflection hint */}
      <mesh position={[0, 1.5, 1.56]} scale={[1.15, 2.3, 0.01]}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#FFD700"
          transparent
          opacity={mirrorTapped ? 0.3 : 0.1}
          side={2}
        />
      </mesh>

      {/* Woman */}
      <group position={[0, 0, 0.5]}>
        {/* Legs */}
        <mesh position={[-0.1, 0.5, 0]}>
          <cylinderGeometry args={[0.08, 0.07, 0.9, 8]} />
          <meshStandardMaterial color="#E8C5A0" roughness={0.6} />
        </mesh>
        <mesh position={[0.1, 0.5, 0]}>
          <cylinderGeometry args={[0.08, 0.07, 0.9, 8]} />
          <meshStandardMaterial color="#E8C5A0" roughness={0.6} />
        </mesh>
        {/* Saree draped */}
        <mesh position={[0, 1.1, 0]} scale={[0.6, 1.2, 0.3]}>
          <coneGeometry args={[0.3, 1.5, 8]} />
          <meshStandardMaterial color="#8B0000" roughness={0.7} metalness={0.1} />
        </mesh>
        {/* Blouse */}
        <mesh position={[0, 1.4, 0]}>
          <cylinderGeometry args={[0.18, 0.15, 0.4, 8]} />
          <meshStandardMaterial color="#FFD700" roughness={0.5} metalness={0.2} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 1.75, 0]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color="#E8C5A0" roughness={0.6} />
        </mesh>
        {/* Hair */}
        <mesh position={[0, 1.85, 0]}>
          <sphereGeometry args={[0.19, 16, 16]} />
          <meshStandardMaterial color="#2D1B10" roughness={0.8} />
        </mesh>
        {/* Arms - one holding saree to mirror */}
        <mesh position={[-0.3, 1.4, 0.3]} rotation={[0, 0, -Math.PI / 4]}>
          <cylinderGeometry args={[0.05, 0.04, 0.5, 8]} />
          <meshStandardMaterial color="#E8C5A0" roughness={0.6} />
        </mesh>
        <mesh position={[0.35, 1.4, 0.2]} rotation={[0, 0, Math.PI / 6]}>
          <cylinderGeometry args={[0.05, 0.04, 0.5, 8]} />
          <meshStandardMaterial color="#E8C5A0" roughness={0.6} />
        </mesh>
        {/* Saree in hand */}
        <mesh position={[0.5, 1.2, 0.5]} rotation={[0, Math.PI / 4, 0]} scale={[0.3, 0.8, 0.02]}>
          <planeGeometry args={[1, 1]} />
          <meshStandardMaterial color="#8B0000" side={2} roughness={0.7} />
        </mesh>
      </group>

      {/* Floating outfit cards (appear when mirror tapped) */}
      {mirrorTapped && (
        <OutfitCards />
      )}
    </group>
  )

  // Floating outfit cards
  const OutfitCards = () => {
    const outfits = [
      { name: 'Kurti', color: '#FF6B5A' },
      { name: 'Anarkali', color: '#FFB703' },
      { name: 'Lehenga', color: '#14B8A6' },
      { name: 'Co-ord Set', color: '#2B2A6B' },
      { name: 'Dress', color: '#D6336C' },
      { name: 'Jacket', color: '#8B4513' },
    ]

    return (
      <div>
        {outfits.map((outfit, i) => (
          <motion.div
            key={outfit.name}
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <mesh position={[0, -i * 0.5, 0]}>
              <boxGeometry args={[1.2, 0.4, 0.05]} />
              <meshStandardMaterial
                color={outfit.color}
                roughness={0.3}
                metalness={0.2}
                transparent
                opacity={0.9}
              />
            </mesh>
          </motion.div>
        ))}
      </div>
    )
  }

  // Bedroom environment
  const BedroomEnvironment = () => (
    <group>
      {/* Floor */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[15, 15]} />
        <meshStandardMaterial color="#F5E6D3" roughness={0.9} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 2, -4]} rotation={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[15, 8]} />
        <meshStandardMaterial color="#FFF8EF" roughness={0.95} />
      </mesh>
      {/* Side wall */}
      <mesh position={[-4, 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[15, 8]} />
        <meshStandardMaterial color="#FFF8EF" roughness={0.95} />
      </mesh>
      {/* Window with golden light */}
      <mesh position={[-3.9, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2, 1.5]} />
        <meshBasicMaterial
          color="#FFD700"
          transparent
          opacity={0.15}
          side={2}
          depthWrite={false}
        />
      </mesh>
      {/* Golden light rays */}
      <mesh position={[-2, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <coneGeometry args={[3, 5, 8]} />
        <meshBasicMaterial
          color="#FFD700"
          transparent
          opacity={0.04}
          side={2}
          depthWrite={false}
        />
      </mesh>
      {/* Bed */}
      <mesh position={[2.5, 0.3, -1.5]} receiveShadow>
        <boxGeometry args={[1.8, 0.5, 1.2]} />
        <meshStandardMaterial color="#FF6B5A" roughness={0.8} />
      </mesh>
      {/* Pillow */}
      <mesh position={[2.5, 0.6, -2.2]} receiveShadow>
        <boxGeometry args={[0.6, 0.2, 0.4]} />
        <meshStandardMaterial color="#FFF8EF" roughness={0.9} />
      </mesh>
      {/* Rug */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[2, 2, 0.02, 16]} />
        <meshStandardMaterial color="#D6336C" roughness={0.9} transparent opacity={0.3} />
      </mesh>
    </group>
  )

  return (
    <section
      className="relative min-h-screen w-full overflow-hidden"
      aria-labelledby="saree-hero-title"
      role="region"
      aria-label="Saree Reuse: Emotion and the unique feature"
    >
      <div className="absolute inset-0 z-0 bg-cream gradient-wash-marigold" aria-hidden="true" />

      <div className="absolute inset-0 z-10" style={{ touchAction: 'none' }}>
        <Canvas
          camera={{ position: [0, 1.6, 4] as [number, number, number], fov: 45 }}
          shadows
          gl={{ preserveDrawingBuffer: true, alpha: true, antialias: true }}
          style={{ touchAction: 'none' }}
        >
          <BedroomEnvironment />
          <Wardrobe />
          <WomanAtMirror />

          {/* Golden hour lighting */}
          <directionalLight
            position={[-3, 8, 3]}
            intensity={2.2}
            color="#FFD700"
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-near={0.1}
            shadow-camera-far={15}
            shadow-camera-left={-6}
            shadow-camera-right={6}
            shadow-camera-top={6}
            shadow-camera-bottom={-6}
            shadow-bias={-0.001}
          />
          <directionalLight position={[5, 5, -5]} intensity={0.6} color="#FFE4B5" />
          <ambientLight intensity={0.4} color="#FFF8EF" />
          <directionalLight position={[0, 5, 5]} intensity={0.5} color="#FFE4B5" />
        </Canvas>
      </div>

      <div
        className="absolute inset-0 z-20 bg-gradient-to-t from-cream/80 via-transparent to-transparent dark:from-indigo/80"
        aria-hidden="true"
      />

      <div className="sr-only" id="saree-hero-title">
        <h1>{t('saree.tagline')}</h1>
        <p>{t('saree.forgottenText')}</p>
        <p>{t('saree.imagineText')}</p>
        <p>{t('saree.createText')}</p>
      </div>
    </section>
  )
}