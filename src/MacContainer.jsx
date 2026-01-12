import { ScrollControls, useGLTF, useScroll, useTexture } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import React, { useEffect } from 'react';
import * as THREE from 'three';

const MacContainer = () => {
  let model = useGLTF("./mac.glb");
  let tex = useTexture("./red.jpg");

  let meshes = {};
  model.scene.traverse((e) => {
    meshes[e.name] = e;
  });

  meshes.screen.rotation.x = THREE.MathUtils.degToRad(180);
  meshes.matte.material.map = tex;
  meshes.matte.material.emissiveIntensity = 0;
  meshes.matte.material.metalness = 0;
  meshes.matte.material.roughness = 1;

  // Background texture
  let bgTexture = useTexture(
    "https://images.unsplash.com/photo-1621768216002-5ac171876625?q=80&w=1174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  );

  const { scene, gl } = useThree();

  useEffect(() => {
    scene.background = bgTexture;

    // 🔥 Reduce brightness here
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 0.6; // ⬅️ lower = darker (try 0.4–0.7)
  }, [scene, bgTexture, gl]);

  let data = useScroll();
  useFrame(() => {
    meshes.screen.rotation.x = THREE.MathUtils.degToRad(
      180 - data.offset * 90
    );
  });

  return (
    <group position={[0, -10, 20]}>
      <primitive object={model.scene} />
    </group>
  );
};

export default MacContainer;
