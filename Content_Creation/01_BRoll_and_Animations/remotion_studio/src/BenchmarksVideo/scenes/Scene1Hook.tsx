import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { AlertTriangle, BarChart2, ShieldAlert, Sparkles } from "lucide-react";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleAnim = spring({ frame, fps, config: { damping: 12, mass: 0.8 } });
  const pulse = interpolate(Math.sin(frame / 12), [-1, 1], [0.85, 1.15]);

  return (
    <CyberCanvas primaryGlow="#ef4444" secondaryGlow="#f59e0b">
      {/* Top Banner Alert */}
      <div
        style={{
          position: "absolute",
          top: "44px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          background: "rgba(239, 68, 68, 0.2)",
          border: "1px solid rgba(239, 68, 68, 0.5)",
          padding: "10px 28px",
          borderRadius: "999px",
          backdropFilter: "blur(12px)",
        }}
      >
        <AlertTriangle size={20} color="#ef4444" />
        <span style={{ color: "#fca5a5", fontSize: "16px", fontWeight: "800", letterSpacing: "2px" }}>
          THE AI BENCHMARK ILLUSION
        </span>
      </div>

      {/* Main Full-Screen Center Stage */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${titleAnim})`,
          textAlign: "center",
          width: "1400px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontSize: "76px",
            fontWeight: "900",
            letterSpacing: "-2px",
            lineHeight: "1.15",
            color: "#ffffff",
            marginBottom: "28px",
            textShadow: "0 20px 40px rgba(0,0,0,0.8)",
          }}
        >
          ARE AI BENCHMARKS{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "none",
            }}
          >
            LYING TO YOU?
          </span>
        </div>

        {/* 4 Floating Glowing Benchmark Badges */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            justifyContent: "center",
            width: "100%",
            marginTop: "16px",
          }}
        >
          {[
            { tag: "90% MMLU", label: "DEAD MEMORIZATION?", color: "#ef4444" },
            { tag: "75% SWE-BENCH", label: "REAL CODING AGENT", color: "#10b981" },
            { tag: "1600 ELO", label: "LMSYS BLIND ARENA", color: "#38bdf8" },
            { tag: "70% GPQA", label: "PhD GOOGLE-PROOF", color: "#a855f7" },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                background: "rgba(15, 23, 42, 0.75)",
                border: `1px solid ${item.color}66`,
                borderRadius: "20px",
                padding: "24px 20px",
                backdropFilter: "blur(16px)",
                boxShadow: `0 15px 35px rgba(0,0,0,0.6), 0 0 25px ${item.color}22`,
                transform: `translateY(${Math.sin((frame + i * 15) / 15) * 8}px)`,
              }}
            >
              <div style={{ fontSize: "32px", fontWeight: "900", color: item.color, marginBottom: "8px" }}>
                {item.tag}
              </div>
              <div style={{ fontSize: "14px", fontWeight: "700", color: "#94a3b8", letterSpacing: "1px" }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </CyberCanvas>
  );
};
