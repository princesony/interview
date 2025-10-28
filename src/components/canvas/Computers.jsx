import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Computers = ({ isMobile }) => {
  const computer = useGLTF("./desktop_pc/colliseum_giorgio.glb");

  return (
    <mesh>
      {/* 🌤 Ambient (soft overall) light */}
      <hemisphereLight intensity={0.5} groundColor="black" />

      {/* 💡 Main front spotlight */}
      <spotLight
        position={[-45, 50, 250]}
        angle={1.70}
        penumbra={1}
        intensity={10.5}
        castShadow
        shadow-mapSize={1024}
      />

      {/* 🔙 Back light (adds visibility behind the model) */}
      <directionalLight
        position={[30, 20, -50]} // backside se light
        intensity={10.0}
        color={"#ffffff"}
      />

      {/* 💫 Extra point light for overall brightness */}
      <pointLight position={[10, 10, 10]} intensity={1.2} />

      {/* 🖥️ Model setup */}
      <primitive
        object={computer.scene}
        scale={isMobile ? 5.7 : 10.75}
        position={isMobile ? [0, 2, 2] : [0, -1, 0]}
        rotation={[0, 0.5, 0]}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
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
      camera={{ position: [10, 5, 15], fov: 35 }} // 🔥 thoda wide aur balanced
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enableZoom={true}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
        />
        <Computers isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
