import { Canvas } from '@react-three/fiber'
import React from 'react'
import './Style.css'
import { Environment, ScrollControls } from '@react-three/drei'
import MacContainer from './MacContainer'

const App = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden">

      {/* Background Image */}
      <div className="bg-image pointer-events-none absolute inset-0 z-0" />

      {/* Dark Overlay */}
      <div className="bg-overlay pointer-events-none absolute inset-0 z-0" />

      {/* Text Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-start pt-32 text-center font-['Helvetica_Now_Display'] pointer-events-none">

        <h2 className="
          text-[clamp(3rem,6vw,7rem)]
          font-extrabold
          tracking-tighter
          bg-[length:200%_200%]
          bg-gradient-to-r
          from-pink-600 via-purple-600 to-indigo-600
          bg-clip-text text-transparent
          animate-gradient
        ">
          Welcome Sahil
        </h2>

        <h3 className="
          mt-3
          text-[clamp(2.5rem,5vw,6rem)]
          font-black
          tracking-tighter
          bg-[length:200%_200%]
          bg-gradient-to-r
          from-cyan-600 via-sky-600 to-blue-600
          bg-clip-text text-transparent
          animate-gradient-slow
        ">
          MacBook Pro.
        </h3>

        <p className="
          mt-10
          max-w-5xl
          text-[clamp(1.3rem,2.2vw,2.7rem)]
          font-extrabold
          tracking-tight
          leading-snug
          text-black/95
        ">
          Innovation. Elegance. Power. Designed to inspire, built to perform.
        </p>
      </div>

      {/* Three.js Canvas */}
      <Canvas
        className="absolute inset-0 z-10"
        camera={{ fov: 12, position: [0, -1, 200] }}
      >
        <Environment
          files={[
            'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/brown_photostudio_02_2k.hdr',
          ]}
        />

        <ScrollControls pages={3}>
          <MacContainer />
        </ScrollControls>
      </Canvas>

    </div>
  )
}

export default App

