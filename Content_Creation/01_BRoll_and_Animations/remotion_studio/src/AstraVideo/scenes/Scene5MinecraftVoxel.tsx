import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberBackground } from "../components/CyberBackground";
import { TweetCard } from "../components/TweetCard";
import { Box, Play, Layers, Activity } from "lucide-react";

export const Scene5MinecraftVoxel: React.FC = () => {
  const frame = useCurrentFrame();

  const rotationAngle = (frame * 1.2) % 360;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <CyberBackground glowColor="#10b981" />

      {/* Top Breadcrumb */}
      <div
        style={{
          position: "absolute",
          top: "40px",
          left: "60px",
          color: "#94a3b8",
          fontSize: "16px",
          fontWeight: "600",
          letterSpacing: "1px",
        }}
      >
        VIDEO DEMO #1 · 1-SHOT PLAYABLE VOXEL GAME ENGINE
      </div>

      <div
        style={{
          position: "absolute",
          top: "52%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          gap: "48px",
          width: "1620px",
          alignItems: "center",
        }}
      >
        {/* Left: XIVIX Tweet */}
        <TweetCard
          name="XIVIX"
          handle="@XIVIX_134"
          avatarText="XV"
          avatarBg="#059669"
          content="I gave Astra one single prompt: 'Build a playable Minecraft clone in pure WebGL with chunk generation, block physics, and player collisions.' In 45 seconds, it wrote 1,200 lines of bug-free JavaScript. It actually runs in the browser!"
          highlightWords={["playable", "Minecraft", "clone", "pure", "WebGL", "chunk", "generation", "physics", "45", "seconds"]}
          stats={{ replies: "890", reposts: "6.1K", likes: "42.5K", views: "2.8M" }}
          width={740}
        />

        {/* Right: 3D Voxel Simulation Canvas Showcase */}
        <div
          style={{
            flex: 1,
            height: "560px",
            background: "radial-gradient(circle at center, #0f172a 0%, #020617 100%)",
            border: "2px solid rgba(16, 185, 129, 0.4)",
            borderRadius: "24px",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 50px rgba(16, 185, 129, 0.2)",
          }}
        >
          {/* Simulation Header HUD */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 24px",
              background: "rgba(0,0,0,0.6)",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              zIndex: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#4ade80", fontWeight: "700" }}>
              <Box size={20} />
              <span>VOXEL_ENGINE_PREVIEW.HTML (1-SHOT GENERATED)</span>
            </div>
            <div style={{ display: "flex", gap: "12px" }}>
              <span style={{ background: "rgba(34, 197, 94, 0.2)", color: "#4ade80", padding: "4px 10px", borderRadius: "6px", fontSize: "13px", fontWeight: "800" }}>
                FPS: 60.0 LOCKED
              </span>
              <span style={{ background: "rgba(56, 189, 248, 0.2)", color: "#38bdf8", padding: "4px 10px", borderRadius: "6px", fontSize: "13px", fontWeight: "800" }}>
                CHUNKS: 16x16
              </span>
            </div>
          </div>

          {/* 3D Isometric Voxel Cube Stage */}
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              perspective: "1000px",
            }}
          >
            <div
              style={{
                width: "220px",
                height: "220px",
                transformStyle: "preserve-3d",
                transform: `rotateX(60deg) rotateZ(${rotationAngle}deg)`,
                transition: "transform 0.1s linear",
              }}
            >
              {/* Voxel Dirt / Grass Block representation */}
              {[-50, 0, 50].map((x, xi) =>
                [-50, 0, 50].map((y, yi) => (
                  <div
                    key={`${xi}-${yi}`}
                    style={{
                      position: "absolute",
                      width: "44px",
                      height: "44px",
                      background: yi === 0 ? "#22c55e" : "#854d0e",
                      border: "2px solid #0f172a",
                      transform: `translate3d(${x}px, ${y}px, ${Math.sin((frame + xi * 10) / 10) * 15}px)`,
                      boxShadow: "inset 0 0 10px rgba(0,0,0,0.5), 0 4px 10px rgba(0,0,0,0.6)",
                    }}
                  />
                ))
              )}
            </div>
          </div>

          {/* Bottom Diagnostics */}
          <div
            style={{
              padding: "16px 24px",
              background: "rgba(0,0,0,0.7)",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              justifyContent: "space-between",
              color: "#94a3b8",
              fontSize: "14px",
            }}
          >
            <div>✔ Procedural Perlin Noise Terrain</div>
            <div>✔ Player Collision AABB Bounds</div>
            <div>✔ WebGL Shader Pipelines</div>
          </div>
        </div>
      </div>
    </div>
  );
};
