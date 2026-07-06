"use client";

import React, { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Text } from "@react-three/drei";
import * as THREE from "three";

export default function ProjectArtifact({ node, onSelect }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  const { scene } = useGLTF(
    "/models/artifact.glb",
    "https://www.gstatic.com/draco/versioned/decoders/1.5.5/",
  );

  const clonedScene = useMemo(() => scene.clone(), [scene]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        node.transform.position[1] +
        Math.sin(state.clock.getElapsedTime() + node.transform.position[0]) *
          0.12;
    }

    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      const targetScale = hovered ? 1.25 : 1.0;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1,
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={[
        node.transform.position[0],
        node.transform.position[1],
        node.transform.position[2],
      ]}
      rotation={node.transform.rotation}
    >
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          setHovered(false);
          document.body.style.cursor = "default";
        }}
      >
        <primitive object={clonedScene} />
      </mesh>

      <Text
        position={[0, 2.2, 0]}
        fontSize={0.32}
        color={hovered ? "#60a5fa" : "#ffffff"}
        anchorX="center"
        anchorY="middle"
      >
        {node.title}
      </Text>
    </group>
  );
}

useGLTF.preload(
  "/models/artifact.glb",
  "https://www.gstatic.com/draco/versioned/decoders/1.5.5/",
);
