import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberBackground } from "../components/CyberBackground";
import { TweetCard } from "../components/TweetCard";
import { Compass, Move3d, CompassIcon } from "lucide-react";

export const Scene7TimJayasSpatial: React.FC = () => {
  const frame = useCurrentFrame();

  const rot = (frame * 1.5) % 360;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <CyberBackground glowColor="#a855f7" />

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
        VIDEO DEMO #3 · 3D SPATIAL GEOMETRY & COORDINATES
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
        {/* Left: Tim Jayas Tweet */}
        <TweetCard
          name="Tim Jayas"
          handle="@TimJayas"
          avatarText="TJ"
          avatarBg="#7c3aed"
          content="Astra understands 3D spatial coordinate systems better than any human developer I know. You describe physical mechanics in conversational English, and it outputs perfectly aligned 3D vector transforms."
          highlightWords={["3D", "spatial", "coordinate", "systems", "conversational", "English", "vector", "transforms"]}
          stats={{ replies: "310", reposts: "1.9K", likes: "14.8K", views: "820K" }}
          width={740}
        />

        {/* Right: 3D Spatial Gizmo Wireframe Showcase */}
        <div
          style={{
            flex: 1,
            height: "560px",
            background: "rgba(15, 23, 42, 0.8)",
            border: "2px solid rgba(168, 85, 247, 0.4)",
            borderRadius: "24px",
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 50px rgba(168, 85, 247, 0.2)",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 24px",
              background: "rgba(0,0,0,0.6)",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#c084fc", fontWeight: "700" }}>
              <Move3d size={20} />
              <span>SPATIAL_VECTOR_MATRIX.LOG</span>
            </div>
            <span style={{ background: "rgba(168, 85, 247, 0.2)", color: "#c084fc", padding: "4px 12px", borderRadius: "6px", fontSize: "13px", fontWeight: "800" }}>
              3D REASONING: ACTIVE
            </span>
          </div>

          {/* 3D Wireframe Cube with XYZ Axes */}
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
                width: "180px",
                height: "180px",
                transformStyle: "preserve-3d",
                transform: `rotateX(${rot}deg) rotateY(${rot * 0.8}deg)`,
                border: "2px solid #c084fc",
                boxShadow: "0 0 30px rgba(192, 132, 252, 0.4)",
                position: "relative",
              }}
            >
              {/* Axes Crosshairs */}
              <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: "2px", background: "#ef4444" }} />
              <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: "2px", background: "#22c55e" }} />
            </div>
          </div>

          {/* Coordinate Readout */}
          <div
            style={{
              padding: "16px 24px",
              background: "rgba(0,0,0,0.7)",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "monospace",
              color: "#c084fc",
              fontSize: "14px",
            }}
          >
            <span>X: +142.85</span>
            <span>Y: -084.20</span>
            <span>Z: +991.04</span>
            <span style={{ color: "#4ade80" }}>[MATRIX_OK]</span>
          </div>
        </div>
      </div>
    </div>
  );
};
