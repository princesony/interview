import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const TvTrolley = ({ isMobile }) => {
  const trolley = useGLTF("./desktop_pc/tv_trolley.glb");

  return (
    <mesh>
      {/* 🌤 Ambient Light (soft overall light) */}
      <hemisphereLight intensity={0.5} groundColor="black" />

      {/* 💡 Main Spotlight */}
      <spotLight
        position={[-40, 50, 200]}
        angle={1.5}
        penumbra={1}
        intensity={10}
        castShadow
        shadow-mapSize={1024}
      />

      {/* 🔙 Back Directional Light */}
      <directionalLight
        position={[40, 30, -60]}
        intensity={9.5}
        color={"#ffffff"}
      />

      {/* 💫 Extra Point Light */}
      <pointLight position={[10, 10, 10]} intensity={1.2} />

      {/* 📺 Model Setup */}
      <primitive
        object={trolley.scene}
        scale={isMobile ? 5 : 10}
        position={isMobile ? [0, -1, -0] : [0, -1, -0]}
        rotation={[0, -0.5, 0]}
      />
    </mesh>
  );
};

const TvTrolleyCanvas = () => {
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
      camera={{ position: [10, 6, 15], fov: 35 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={true}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
        />
        <TvTrolley isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default TvTrolleyCanvas;
