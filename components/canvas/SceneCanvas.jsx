"use client";

import React, { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  Sparkles,
  ContactShadows,
  Preload,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

export default function SceneCanvas({ children }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-full h-screen bg-slate-950">
      <Canvas
        camera={{ position: [0, 0, isMobile ? 7 : 5], fov: isMobile ? 85 : 75 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMappingExposure: 1.3,
        }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.4} />

        <directionalLight position={[0, 20, 10]} intensity={1.8} />
        <directionalLight
          position={[0, -20, -10]}
          intensity={0.6}
          color="#1e3a8a"
        />

        <Stars
          radius={100}
          depth={50}
          count={isMobile ? 500 : 1800}
          factor={4}
          saturation={0.5}
          fade
          speed={0.5}
        />
        <Sparkles
          count={isMobile ? 15 : 50}
          scale={10}
          size={2}
          speed={0.2}
          color="#60a5fa"
        />
        <ContactShadows
          position={[0, -3, 0]}
          opacity={0.5}
          scale={20}
          blur={2.5}
          far={4.5}
        />

        {children}

        {!isMobile && (
          <EffectComposer>
            <Bloom
              intensity={0.3}
              luminanceThreshold={0.15}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
          </EffectComposer>
        )}

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.8}
          minDistance={2}
          maxDistance={isMobile ? 15 : 12}
        />
        <Preload all />
      </Canvas>
    </div>
  );
}
