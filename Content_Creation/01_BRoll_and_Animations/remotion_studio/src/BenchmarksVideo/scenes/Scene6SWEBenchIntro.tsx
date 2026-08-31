import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { GitHubLogo } from "../components/AILogos";
import { GitPullRequest, Bug, FolderGit2, CheckCircle2 } from "lucide-react";

export const Scene6SWEBenchIntro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <CyberCanvas primaryGlow="#10b981" secondaryGlow="#38bdf8">
      {/* Top Header */}
      <div style={{ position: "absolute", top: "45px", width: "100%", textAlign: "center" }}>
        <div style={{ color: "#34d399", fontSize: "16px", fontWeight: "800", letterSpacing: "2px", marginBottom: "8px" }}>
          BENCHMARK #2 · THE REAL CODING TEST
        </div>
        <h2 style={{ fontSize: "52px", fontWeight: "900", color: "#ffffff", margin: "0 0 8px 0" }}>
          SWE-BENCH VERIFIED: REAL GITHUB ENGINEERING
        </h2>
        <div style={{ color: "#94a3b8", fontSize: "18px" }}>
          Fixing actual bugs in 50,000+ line production repositories
        </div>
      </div>

      {/* Full-Screen GitHub Issue Mockup */}
      <div
        style={{
          position: "absolute",
          top: "54%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "1540px",
          background: "#0d1117",
          border: "2px solid rgba(16, 185, 129, 0.4)",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 40px rgba(16, 185, 129, 0.2)",
        }}
      >
        {/* Repo Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 28px",
            background: "#161b22",
            borderBottom: "1px solid #30363d",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <GitHubLogo size={28} />
            <span style={{ fontSize: "18px", fontWeight: "700", color: "#58a6ff" }}>django / django</span>
            <span style={{ color: "#8b949e", fontSize: "14px" }}>· Issue #34821</span>
          </div>
          <span style={{ background: "rgba(239, 68, 68, 0.2)", color: "#f85149", padding: "4px 12px", borderRadius: "999px", fontSize: "13px", fontWeight: "800" }}>
            🔴 BUG REPORT
          </span>
        </div>

        {/* Issue Body */}
        <div style={{ padding: "28px", display: "flex", gap: "36px" }}>
          <div style={{ flex: 1.5 }}>
            <h3 style={{ fontSize: "24px", color: "#f0f6fc", margin: "0 0 12px 0", fontWeight: "800" }}>
              QuerySet.filter() raises TypeError on nested JSON field lookups with SQLite backend
            </h3>
            <p style={{ color: "#8b949e", fontSize: "16px", lineHeight: "1.6", margin: "0 0 20px 0" }}>
              When executing filtered queries on JSONField columns using complex Q objects, the SQL compiler fails to escape SQLite JSON operators, breaking async migrations.
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              <span style={{ background: "#21262d", border: "1px solid #30363d", color: "#c9d1d9", padding: "6px 14px", borderRadius: "8px", fontSize: "14px", fontWeight: "600" }}>
                Repository Size: 48,200 Lines
              </span>
              <span style={{ background: "#21262d", border: "1px solid #30363d", color: "#c9d1d9", padding: "6px 14px", borderRadius: "8px", fontSize: "14px", fontWeight: "600" }}>
                Files Affected: 3 Modules
              </span>
            </div>
          </div>

          {/* Right: AI Task Challenge */}
          <div
            style={{
              flex: 1,
              background: "#161b22",
              border: "1px solid #30363d",
              borderRadius: "14px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div style={{ color: "#34d399", fontSize: "16px", fontWeight: "800" }}>AI REQUIREMENTS:</div>
            <div style={{ color: "#c9d1d9", fontSize: "14px" }}>1. Traverse multi-file codebase</div>
            <div style={{ color: "#c9d1d9", fontSize: "14px" }}>2. Fix compiler bug in db/models/sql/</div>
            <div style={{ color: "#c9d1d9", fontSize: "14px" }}>3. Pass 124 existing unit tests without regression</div>
          </div>
        </div>
      </div>
    </CyberCanvas>
  );
};
