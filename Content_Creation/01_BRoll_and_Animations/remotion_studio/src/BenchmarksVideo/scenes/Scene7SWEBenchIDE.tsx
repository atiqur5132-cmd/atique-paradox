import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { Terminal, FileCode, CheckCircle2, Play } from "lucide-react";

export const Scene7SWEBenchIDE: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <CyberCanvas primaryGlow="#10b981" secondaryGlow="#6366f1">
      {/* Full-Screen VS Code Agent Simulation */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "1620px",
          height: "820px",
          background: "#0d1117",
          border: "2px solid rgba(16, 185, 129, 0.4)",
          borderRadius: "20px",
          overflow: "hidden",
          display: "flex",
          boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 50px rgba(16, 185, 129, 0.2)",
        }}
      >
        {/* Left Sidebar: File Tree */}
        <div style={{ width: "320px", background: "#161b22", borderRight: "1px solid #30363d", padding: "20px" }}>
          <div style={{ fontSize: "14px", fontWeight: "700", color: "#8b949e", marginBottom: "16px" }}>EXPLORER: DJANGO</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px", color: "#c9d1d9" }}>
            <div style={{ color: "#58a6ff" }}>📁 django/db/models/</div>
            <div style={{ paddingLeft: "16px", color: "#58a6ff" }}>📁 sql/</div>
            <div style={{ paddingLeft: "32px", color: "#34d399", fontWeight: "700" }}>📄 compiler.py (EDITED)</div>
            <div style={{ paddingLeft: "32px", color: "#8b949e" }}>📄 query.py</div>
            <div style={{ paddingLeft: "16px", color: "#58a6ff" }}>📁 tests/</div>
            <div style={{ paddingLeft: "32px", color: "#f59e0b" }}>📄 test_jsonfield.py</div>
          </div>
        </div>

        {/* Center: Code Diff Editor */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {/* Tabs */}
          <div style={{ display: "flex", background: "#0d1117", borderBottom: "1px solid #30363d", padding: "0 16px" }}>
            <div style={{ padding: "12px 20px", background: "#161b22", borderRight: "1px solid #30363d", color: "#f0f6fc", fontSize: "14px", fontWeight: "600" }}>
              compiler.py · Diff Patch
            </div>
          </div>

          {/* Code Diff Body */}
          <div style={{ flex: 1, padding: "24px", fontFamily: "monospace", fontSize: "16px", lineHeight: "1.8", background: "#090d16" }}>
            <div style={{ color: "#8b949e" }}># Fix SQLite JSON nested operator escape issue</div>
            <div style={{ color: "#f85149", background: "rgba(248, 81, 73, 0.15)", padding: "2px 8px" }}>
              - return "JSON_EXTRACT(%s, '$%s')" % (lhs_sql, json_path)
            </div>
            <div style={{ color: "#3fb950", background: "rgba(63, 185, 80, 0.15)", padding: "2px 8px" }}>
              + return "JSON_EXTRACT(%s, %s)" % (lhs_sql, self.compile_json_path(json_path))
            </div>
          </div>

          {/* Bottom Terminal: Unit Test Execution */}
          <div style={{ height: "220px", background: "#161b22", borderTop: "1px solid #30363d", padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#8b949e", fontSize: "14px", marginBottom: "12px" }}>
              <Terminal size={18} />
              <span>TEST SUITE EXECUTION</span>
            </div>
            <div style={{ fontFamily: "monospace", fontSize: "15px", color: "#3fb950", lineHeight: "1.6" }}>
              <div>Running ./runtests.py model_fields.test_jsonfield ...</div>
              <div>test_sqlite_nested_json_lookup (model_fields.test_jsonfield) ... <span style={{ color: "#3fb950", fontWeight: "700" }}>ok</span></div>
              <div>test_complex_q_object_resolution (model_fields.test_jsonfield) ... <span style={{ color: "#3fb950", fontWeight: "700" }}>ok</span></div>
              <div style={{ color: "#58a6ff", marginTop: "8px", fontWeight: "700" }}>Ran 124 tests in 2.14s · OK (124 passed, 0 failures)</div>
            </div>
          </div>
        </div>
      </div>
    </CyberCanvas>
  );
};
