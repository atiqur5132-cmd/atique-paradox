import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { BookOpen, GraduationCap, Stethoscope, Scale, Atom, Calculator, Code2 } from "lucide-react";

export const Scene4MMLUSubjects: React.FC = () => {
  const frame = useCurrentFrame();

  const subjects = [
    { icon: <Scale size={32} color="#f59e0b" />, name: "Professional Law", desc: "US Bar Exam & Tort Law", color: "#f59e0b" },
    { icon: <Stethoscope size={32} color="#ef4444" />, name: "Clinical Medicine", desc: "USMLE Medical Diagnostics", color: "#ef4444" },
    { icon: <Atom size={32} color="#38bdf8" />, name: "Quantum Physics", desc: "Theoretical Mechanics", color: "#38bdf8" },
    { icon: <Calculator size={32} color="#10b981" />, name: "College Math", desc: "Abstract Algebra & Calculus", color: "#10b981" },
    { icon: <Code2 size={32} color="#a855f7" />, name: "Computer Science", desc: "Algorithms & Compilers", color: "#a855f7" },
    { icon: <GraduationCap size={32} color="#ec4899" />, name: "Global History", desc: "World Civilizations", color: "#ec4899" },
  ];

  return (
    <CyberCanvas primaryGlow="#f59e0b" secondaryGlow="#ef4444">
      {/* Top Header */}
      <div style={{ position: "absolute", top: "45px", width: "100%", textAlign: "center" }}>
        <div style={{ color: "#f59e0b", fontSize: "16px", fontWeight: "800", letterSpacing: "2px", marginBottom: "8px" }}>
          BENCHMARK #1 · THE HISTORIC TITAN
        </div>
        <h2 style={{ fontSize: "52px", fontWeight: "900", color: "#ffffff", margin: "0 0 8px 0" }}>
          MMLU: 57 Academic Subjects Tested
        </h2>
        <div style={{ color: "#94a3b8", fontSize: "18px" }}>
          Massive Multitask Language Understanding (Created in 2020)
        </div>
      </div>

      {/* 6-Subject Full-Screen Grid */}
      <div
        style={{
          position: "absolute",
          top: "54%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "28px",
          width: "1540px",
        }}
      >
        {subjects.map((s, i) => (
          <div
            key={i}
            style={{
              background: "rgba(15, 23, 42, 0.8)",
              border: `1px solid ${s.color}44`,
              borderRadius: "20px",
              padding: "28px 24px",
              display: "flex",
              alignItems: "center",
              gap: "20px",
              boxShadow: `0 15px 35px rgba(0,0,0,0.6), 0 0 25px ${s.color}15`,
              transform: `translateY(${Math.sin((frame + i * 20) / 15) * 6}px)`,
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "16px",
                background: `${s.color}15`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {s.icon}
            </div>
            <div>
              <div style={{ fontSize: "22px", fontWeight: "800", color: "#f8fafc", marginBottom: "4px" }}>
                {s.name}
              </div>
              <div style={{ fontSize: "15px", color: "#94a3b8", fontWeight: "500" }}>
                {s.desc}
              </div>
            </div>
          </div>
        ))}
      </div>
    </CyberCanvas>
  );
};
