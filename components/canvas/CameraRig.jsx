"use client";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function CameraRig({ selectedNode }) {
  const targetPosition = new THREE.Vector3(0, 0, 5);
  const targetLookAt = new THREE.Vector3(0, 0, 0);

  useFrame((state) => {
    if (selectedNode) {
      const [x, y, z] = selectedNode.transform.position;
      targetPosition.set(x, y, z + 2.2);
      targetLookAt.set(x, y, z);
    } else {
      targetPosition.set(0, 0, 5);
      targetLookAt.set(0, 0, 0);
    }

    state.camera.position.lerp(targetPosition, 0.08);
    state.camera.lookAt(targetLookAt);
  });

  return null;
}
