import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

// ☕ Coffee Table Model Component
const CoffeeTable = ({ isMobile }) => {
  const table = useGLTF("./desktop_pc/coffee_table_wayfair.glb");

  return (
    <mesh>
      {/* 🌤 Ambient Light for soft illumination */}
      <hemisphereLight intensity={0.5} groundColor="black" />

      {/* 💡 Main front spotlight */}
      <spotLight
        position={[-45, 50, 250]}
        angle={1.7}
        penumbra={1}
        intensity={10.5}
        castShadow
        shadow-mapSize={1024}
      />

      {/* 🔙 Backlight for depth */}
      <directionalLight
        position={[30, 20, -50]}
        intensity={10.0}
        color="#ffffff"
      />

      {/* 💫 Point light for ambient brightness */}
      <pointLight position={[10, 10, 10]} intensity={1.2} />

      {/* 🪑 Coffee Table model setup */}
      <primitive
        object={table.scene}
        scale={isMobile ? 7 : 10}
        position={isMobile ? [0, -2, 0] : [0, -1.5, 0]}
        rotation={[0, Math.PI / 4, 0]}
      />
    </mesh>
  );
};

// ☕ Coffee Table Canvas Wrapper
const CoffeeTableCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", handleMediaQueryChange);

    return () => mediaQuery.removeEventListener("change", handleMediaQueryChange);
  }, []);

  return (
    <Canvas
      frameloop="always"
      shadows
      dpr={[1, 2]}
      camera={{ position: [10, 5, 15], fov: 35 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={true}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
        />
        <CoffeeTable isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default CoffeeTableCanvas;
