"use client";

import React, { useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { projectsRegistry } from "../../config/projectsData.js";
import CameraRig from "@/components/canvas/CameraRig";

if (typeof window !== "undefined") {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (
      args[0] &&
      typeof args[0] === "string" &&
      args[0].includes("THREE.Clock")
    ) {
      return;
    }
    originalWarn(...args);
  };
}

const CanvasContainer = dynamic(
  () => import("@/components/canvas/SceneCanvas"),
  { ssr: false },
);

const DynamicProjectArtifact = dynamic(
  () => import("@/components/canvas/ProjectArtifact"),
  { ssr: false },
);

export default function PortfolioDashboard() {
  const [selectedNode, setSelectedNode] = useState(null);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-slate-950">
      {/* Absolute UI Layout Header */}
      <div className="absolute top-6 left-6 z-10 pointer-events-none max-w-sm">
        <div className="bg-slate-900/70 backdrop-blur-md p-5 rounded-2xl border border-white/5 shadow-2xl">
          <h1 className="text-lg font-bold text-white tracking-widest font-mono">
            CORE_GRID
          </h1>
          <p className="text-[11px] text-slate-400 mt-1 font-mono">
            {selectedNode
              ? "↳ Node target active."
              : "↳ Select interactive 3D cluster node."}
          </p>
        </div>
      </div>

      {selectedNode && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 w-11/12 max-w-lg">
          <div className="bg-slate-900/90 backdrop-blur-xl p-6 rounded-2xl border border-blue-500/20 shadow-2xl text-white">
            <div className="flex justify-between items-start">
              <h2 className="text-xl font-bold font-mono tracking-tight">
                {selectedNode.title}
              </h2>
              <button
                onClick={() => setSelectedNode(null)}
                className="text-xs bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white px-2.5 py-1 rounded-md font-mono"
              >
                [ CLOSE ]
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-300 leading-relaxed font-sans">
              {selectedNode.description}
            </p>
            <div className="mt-5 pt-4 border-t border-white/5">
              <a
                href={selectedNode.gitUrl}
                target="_blank"
                rel="noreferrer"
                className="block w-full bg-blue-600 hover:bg-blue-500 text-center text-white text-xs font-mono font-semibold py-2.5 rounded-lg transition-transform transform active:scale-95"
              >
                REPOSITORY_SOURCE ↗
              </a>
            </div>
          </div>
        </div>
      )}

      <CanvasContainer>
        <CameraRig selectedNode={selectedNode} />

        <Suspense fallback={null}>
          {projectsRegistry.map((project) => (
            <DynamicProjectArtifact
              key={project.id}
              node={project}
              onSelect={setSelectedNode}
            />
          ))}
        </Suspense>
      </CanvasContainer>
    </main>
  );
}
