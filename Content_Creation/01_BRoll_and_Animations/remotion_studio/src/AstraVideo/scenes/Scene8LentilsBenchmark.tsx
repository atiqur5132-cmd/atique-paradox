import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { CyberBackground } from "../components/CyberBackground";
import { TweetCard } from "../components/TweetCard";
import { Trophy, BarChart3, Award } from "lucide-react";

export const Scene8LentilsBenchmark: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barAnim = spring({ frame: frame - 15, fps, config: { damping: 14 } });

  const benchmarks = [
    { name: "OpenAI Astra (Projected)", score: 72.4, color: "#10b981", isWinner: true },
    { name: "Claude 3.7 Sonnet (Thinking)", score: 65.3, color: "#f59e0b", isWinner: false },
    { name: "Gemini 3.7 Flash", score: 49.0, color: "#38bdf8", isWinner: false },
    { name: "GPT-4o (Base)", score: 38.2, color: "#64748b", isWinner: false },
  ];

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
        BENCHMARK EVALUATION · SWE-BENCH VERIFIED LEADERBOARD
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
        {/* Left: Lentils80 Tweet */}
        <TweetCard
          name="Lentils"
          handle="@Lentils80"
          avatarText="LE"
          avatarBg="#ea580c"
          content="Early evaluation projections for OpenAI Astra on SWE-bench Verified are passing 70%. If this holds for public release, it creates an insurmountable lead over every existing model on real-world engineering tasks."
          highlightWords={["SWE-bench", "Verified", "passing", "70%", "insurmountable", "lead", "real-world", "engineering"]}
          stats={{ replies: "620", reposts: "4.5K", likes: "31.2K", views: "1.9M" }}
          width={740}
        />

        {/* Right: Animated SWE-Bench Bar Leaderboard */}
        <div
          style={{
            flex: 1,
            background: "rgba(15, 23, 42, 0.85)",
            border: "2px solid rgba(16, 185, 129, 0.4)",
            borderRadius: "24px",
            padding: "36px",
            boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 50px rgba(16, 185, 129, 0.2)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Trophy size={28} color="#fbbf24" />
              <span style={{ fontSize: "24px", fontWeight: "800", color: "#f8fafc" }}>SWE-BENCH VERIFIED</span>
            </div>
            <span style={{ color: "#94a3b8", fontSize: "14px", fontWeight: "600" }}>AUTONOMOUS CODE RESOLUTION</span>
          </div>

          {/* Leaderboard Bars */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {benchmarks.map((b, i) => {
              const currentWidth = interpolate(barAnim, [0, 1], [0, (b.score / 80) * 100]);
              return (
                <div key={i}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "16px", fontWeight: "700" }}>
                    <span style={{ color: b.isWinner ? "#34d399" : "#cbd5e1" }}>
                      {b.isWinner ? "👑 " : ""}{b.name}
                    </span>
                    <span style={{ color: b.color, fontWeight: "800", fontSize: "18px" }}>
                      {b.score}%
                    </span>
                  </div>
                  <div style={{ width: "100%", height: "20px", background: "rgba(255,255,255,0.06)", borderRadius: "999px", overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${currentWidth}%`,
                        height: "100%",
                        background: b.isWinner ? "linear-gradient(90deg, #059669 0%, #34d399 100%)" : b.color,
                        borderRadius: "999px",
                        boxShadow: b.isWinner ? "0 0 20px #10b981" : "none",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
