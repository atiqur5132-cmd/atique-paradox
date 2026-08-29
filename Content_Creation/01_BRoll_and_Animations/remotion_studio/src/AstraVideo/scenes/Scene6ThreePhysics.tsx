import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberBackground } from "../components/CyberBackground";
import { TweetCard } from "../components/TweetCard";
import { Orbit, Activity, Eye } from "lucide-react";

export const Scene6ThreePhysics: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <CyberBackground glowColor="#38bdf8" />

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
        VIDEO DEMO #2 · THREE.JS MULTI-BODY GRAVITATIONAL PHYSICS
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
        {/* Left: Harshith Lucky Tweet */}
        <TweetCard
          name="Harshith Lucky"
          handle="@HarshithLucky3"
          avatarText="HL"
          avatarBg="#0284c7"
          content="Tested Astra on complex Three.js math: created an n-body gravitational orbit simulator with custom post-processing glow shaders. It wrote the entire Euler-vector physics calculation without a single error. 60 FPS locked in browser."
          highlightWords={["Three.js", "gravitational", "orbit", "simulator", "custom", "shaders", "physics", "calculation", "60", "FPS"]}
          stats={{ replies: "432", reposts: "2.8K", likes: "21.4K", views: "1.1M" }}
          width={740}
        />

        {/* Right: Dynamic 3D Orbit Gravitational Sandbox */}
        <div
          style={{
            flex: 1,
            height: "560px",
            background: "radial-gradient(circle at center, #030712 0%, #000000 100%)",
            border: "2px solid rgba(56, 189, 248, 0.4)",
            borderRadius: "24px",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 50px rgba(56, 189, 248, 0.2)",
          }}
        >
          {/* Header Bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 24px",
              background: "rgba(0,0,0,0.6)",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#38bdf8", fontWeight: "700" }}>
              <Orbit size={20} />
              <span>THREEJS_N_BODY_SIMULATION.TS</span>
            </div>
            <span style={{ background: "#0284c7", color: "#ffffff", padding: "4px 12px", borderRadius: "6px", fontSize: "13px", fontWeight: "800" }}>
              FPS: 60.0 LOCKED
            </span>
          </div>

          {/* Central Gravity Core & Orbiting Particles */}
          <div
            style={{
              position: "absolute",
              top: "55%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "360px",
              height: "360px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Central Sun/Black Hole Core */}
            <div
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                background: "#38bdf8",
                boxShadow: "0 0 40px #38bdf8, 0 0 80px rgba(56, 189, 248, 0.8)",
              }}
            />

            {/* Orbiting Bodies */}
            {[80, 130, 170].map((radius, i) => {
              const angle = (frame * (2 - i * 0.4) + i * 120) * (Math.PI / 180);
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              const colors = ["#4ade80", "#fbbf24", "#f43f5e"];
              return (
                <React.Fragment key={i}>
                  {/* Orbit Ring Path */}
                  <div
                    style={{
                      position: "absolute",
                      width: `${radius * 2}px`,
                      height: `${radius * 2}px`,
                      borderRadius: "50%",
                      border: "1px dashed rgba(255, 255, 255, 0.15)",
                    }}
                  />
                  {/* Particle */}
                  <div
                    style={{
                      position: "absolute",
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      background: colors[i],
                      boxShadow: `0 0 20px ${colors[i]}`,
                      transform: `translate(${x}px, ${y}px)`,
                    }}
                  />
                </React.Fragment>
              );
            })}
          </div>

          {/* Bottom Diagnostics */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "16px 24px",
              background: "rgba(0,0,0,0.7)",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              justifyContent: "space-between",
              color: "#94a3b8",
              fontSize: "14px",
            }}
          >
            <div>✔ Euler-Verlet Vector Integration</div>
            <div>✔ Dynamic G-Force Vectors</div>
            <div>✔ Zero Memory Leaks (Chrome V8)</div>
          </div>
        </div>
      </div>
    </div>
  );
};
