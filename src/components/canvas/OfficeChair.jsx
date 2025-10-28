import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const OfficeChair = ({ isMobile }) => {
  const chair = useGLTF("./desktop_pc/office_chair.glb");

  return (
    <mesh>
      {/* 🌤 Soft ambient light for base illumination */}
      <hemisphereLight intensity={0.5} groundColor="black" />

      {/* 💡 Main top spotlight */}
      <spotLight
        position={[40, 80, 100]}
        angle={0.8}
        penumbra={1}
        intensity={6}
        castShadow
        shadow-mapSize={1024}
      />

      {/* 🔙 Back directional light for more depth */}
      <directionalLight
        position={[-50, 20, -50]}
        intensity={5.5}
        color={"#ffffff"}
      />

      {/* 💫 Additional point light for a natural glow */}
      <pointLight position={[10, 10, 10]} intensity={1.2} />

      {/* 🪑 3D Model */}
      <primitive
        object={chair.scene}
        scale={isMobile ? 3.5 : 6}
        position={isMobile ? [0, -1.5, 0] : [0, -1, 0]}
        rotation={[0, 0.3, 0]}
      />
    </mesh>
  );
};

const OfficeChairCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", handleMediaQueryChange);

    return () =>
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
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
        <OfficeChair isMobile={isMobile} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default OfficeChairCanvas;
