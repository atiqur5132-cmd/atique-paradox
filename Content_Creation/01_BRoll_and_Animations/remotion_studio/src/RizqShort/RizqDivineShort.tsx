import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Floating Glowing Particle Component
const Particle: React.FC<{
  x: number;
  y: number;
  size: number;
  delay: number;
  color: string;
  speed: number;
}> = ({ x, y, size, delay, color, speed }) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - delay);
  
  const posY = (y - adjustedFrame * speed * 0.8) % 1920;
  const currentY = posY < 0 ? posY + 1920 : posY;
  const wobbleX = x + Math.sin((adjustedFrame + delay) * 0.05) * 25;
  const opacity = interpolate(
    Math.sin((adjustedFrame + delay) * 0.08),
    [-1, 1],
    [0.3, 0.95]
  );

  return (
    <div
      style={{
        position: "absolute",
        left: `${wobbleX}px`,
        top: `${currentY}px`,
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: "50%",
        backgroundColor: color,
        boxShadow: `0 0 ${size * 3}px ${color}, 0 0 ${size * 6}px ${color}`,
        opacity,
        pointerEvents: "none",
      }}
    />
  );
};

export const RizqDivineShort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Progress Bar
  const progress = (frame / durationInFrames) * 100;

  // Scene Timings (in frames)
  // Scene 1: 0 - 135 (Rock organisms hook)
  // Scene 2: 125 - 250 (The Miracle of Rizq in darkness)
  // Scene 3: 240 - 360 (Mountain waterfall & aquatic micro life)
  // Scene 4: 350 - 450 (Spiritual Reflection & Assurance)

  // ================= SCENE 1 ANIMATIONS =================
  const scene1Opacity = interpolate(frame, [0, 15, 120, 135], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rockZoom1 = interpolate(frame, [0, 135], [1.0, 1.12]);

  const badge1Scale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  const title1Scale = spring({
    frame: frame - 25,
    fps,
    config: { damping: 10, mass: 0.6, stiffness: 120 },
  });

  const sub1Opacity = interpolate(frame, [45, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ================= SCENE 2 ANIMATIONS =================
  const scene2Opacity = interpolate(frame, [125, 140, 235, 250], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rockZoom2 = interpolate(frame, [125, 250], [1.12, 1.25]);

  const badge2Scale = spring({
    frame: frame - 145,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  const title2Scale = spring({
    frame: frame - 160,
    fps,
    config: { damping: 10, mass: 0.6, stiffness: 120 },
  });

  const highlightRizqScale = spring({
    frame: frame - 185,
    fps,
    config: { damping: 8, mass: 0.5, stiffness: 140 },
  });

  // ================= SCENE 3 ANIMATIONS =================
  const scene3Opacity = interpolate(frame, [240, 255, 345, 360], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const waterfallZoom = interpolate(frame, [240, 360], [1.0, 1.15]);
  const waterfallPanY = interpolate(frame, [240, 360], [0, -40]);

  const badge3Scale = spring({
    frame: frame - 260,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  const title3Scale = spring({
    frame: frame - 275,
    fps,
    config: { damping: 10, mass: 0.6, stiffness: 120 },
  });

  const sub3Opacity = interpolate(frame, [295, 310], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ================= SCENE 4 ANIMATIONS =================
  const scene4Opacity = interpolate(frame, [350, 365, 435, 450], [0, 1, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const badge4Scale = spring({
    frame: frame - 370,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  const title4Scale = spring({
    frame: frame - 385,
    fps,
    config: { damping: 9, mass: 0.6, stiffness: 110 },
  });

  const finalHighlightScale = spring({
    frame: frame - 405,
    fps,
    config: { damping: 8, mass: 0.5, stiffness: 130 },
  });

  // Particle positions
  const particles = [
    { x: 200, y: 500, size: 8, delay: 0, color: "#00f2ff", speed: 1.5 },
    { x: 800, y: 800, size: 10, delay: 10, color: "#facc15", speed: 2.0 },
    { x: 350, y: 1200, size: 6, delay: 20, color: "#38bdf8", speed: 1.2 },
    { x: 650, y: 300, size: 9, delay: 5, color: "#4ade80", speed: 1.8 },
    { x: 150, y: 1500, size: 7, delay: 15, color: "#fde047", speed: 1.4 },
    { x: 900, y: 1400, size: 12, delay: 25, color: "#00f2ff", speed: 2.2 },
    { x: 500, y: 950, size: 8, delay: 8, color: "#facc15", speed: 1.6 },
    { x: 280, y: 250, size: 6, delay: 12, color: "#a7f3d0", speed: 1.3 },
    { x: 750, y: 1650, size: 10, delay: 18, color: "#38bdf8", speed: 1.9 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#030712",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        color: "#ffffff",
        overflow: "hidden",
      }}
    >
      {/* ================= BACKGROUND 1: ROCK LIFE ================= */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: frame < 250 ? 1 : 0,
        }}
      >
        <Img
          src={staticFile("rock_life.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${frame < 135 ? rockZoom1 : rockZoom2})`,
          }}
        />
        {/* Cinematic Vignette & Deep Dark Gradient Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(3,7,18,0.7) 0%, rgba(3,7,18,0.3) 40%, rgba(3,7,18,0.85) 100%)",
          }}
        />
      </div>

      {/* ================= BACKGROUND 2: WATERFALL ================= */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: frame >= 240 ? 1 : 0,
        }}
      >
        <Img
          src={staticFile("waterfall_life.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${waterfallZoom}) translateY(${waterfallPanY}px)`,
          }}
        />
        {/* Cinematic Darkness & Ambient Glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(3,7,18,0.75) 0%, rgba(3,7,18,0.35) 45%, rgba(3,7,18,0.9) 100%)",
          }}
        />
      </div>

      {/* ================= FLOATING BIOLUMINESCENT PARTICLES ================= */}
      {particles.map((p, idx) => (
        <Particle key={idx} {...p} />
      ))}

      {/* ================= TOP NEON PROGRESS BAR ================= */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: "8px",
          width: `${progress}%`,
          background: "linear-gradient(90deg, #facc15, #00f2ff)",
          boxShadow: "0 0 15px rgba(0, 242, 255, 0.8)",
          zIndex: 50,
        }}
      />

      {/* ================= SCENE 1 CONTENT (0 - 135) ================= */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "70px 50px",
          textAlign: "center",
          opacity: scene1Opacity,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            transform: `scale(${Math.max(0, badge1Scale)})`,
            background: "rgba(250, 204, 21, 0.15)",
            border: "2px solid #facc15",
            color: "#facc15",
            padding: "12px 32px",
            borderRadius: "999px",
            fontSize: "26px",
            fontWeight: 800,
            letterSpacing: "4px",
            textTransform: "uppercase",
            boxShadow: "0 0 30px rgba(250, 204, 21, 0.4)",
            marginBottom: "50px",
          }}
        >
          ✨ QUDRAT KI BESHTAR NISHANIYAN
        </div>

        <h1
          style={{
            transform: `scale(${Math.max(0, title1Scale)})`,
            fontSize: "76px",
            fontWeight: 900,
            lineHeight: 1.15,
            textTransform: "uppercase",
            letterSpacing: "-2px",
            textShadow: "0 10px 40px rgba(0,0,0,0.9)",
            marginBottom: "30px",
          }}
        >
          Pathar Ke Seene Mein Bhi <br />
          <span
            style={{
              color: "#00f2ff",
              textShadow: "0 0 35px rgba(0, 242, 255, 0.8)",
            }}
          >
            Zindagi Saans Leti Hai
          </span>
        </h1>

        <div
          style={{
            opacity: sub1Opacity,
            background: "rgba(15, 23, 42, 0.85)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(16px)",
            borderRadius: "20px",
            padding: "24px 36px",
            maxWidth: "850px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
          }}
        >
          <p
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#e2e8f0",
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            Solid rocks ke andhero mein arbon{" "}
            <span style={{ color: "#facc15", fontWeight: 800 }}>
              Micro-organisms
            </span>{" "}
            chhupe hain...
          </p>
        </div>
      </div>

      {/* ================= SCENE 2 CONTENT (125 - 250) ================= */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "70px 50px",
          textAlign: "center",
          opacity: scene2Opacity,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            transform: `scale(${Math.max(0, badge2Scale)})`,
            background: "rgba(0, 242, 255, 0.15)",
            border: "2px solid #00f2ff",
            color: "#00f2ff",
            padding: "12px 32px",
            borderRadius: "999px",
            fontSize: "26px",
            fontWeight: 800,
            letterSpacing: "4px",
            textTransform: "uppercase",
            boxShadow: "0 0 30px rgba(0, 242, 255, 0.4)",
            marginBottom: "50px",
          }}
        >
          🕊️ RABB-UL-AALAMEEN KA RIZQ
        </div>

        <h2
          style={{
            transform: `scale(${Math.max(0, title2Scale)})`,
            fontSize: "72px",
            fontWeight: 900,
            lineHeight: 1.15,
            textTransform: "uppercase",
            letterSpacing: "-2px",
            marginBottom: "40px",
          }}
        >
          Na Wahan Suraj Hai, <br />
          Na Hawa Ka Rasta...
        </h2>

        <div
          style={{
            transform: `scale(${Math.max(0, highlightRizqScale)})`,
            background:
              "linear-gradient(135deg, rgba(250, 204, 21, 0.25) 0%, rgba(234, 179, 8, 0.05) 100%)",
            border: "2px solid #facc15",
            borderRadius: "28px",
            padding: "36px 44px",
            maxWidth: "900px",
            boxShadow: "0 0 60px rgba(250, 204, 21, 0.4)",
            backdropFilter: "blur(20px)",
          }}
        >
          <p
            style={{
              fontSize: "44px",
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 1.3,
              margin: 0,
              textTransform: "uppercase",
              letterSpacing: "-1px",
            }}
          >
            Magar <span style={{ color: "#facc15", textShadow: "0 0 25px #facc15" }}>ALLAH</span> Us Andhere Pathar Mein Bhi Unhe{" "}
            <span
              style={{
                color: "#00f2ff",
                textShadow: "0 0 30px #00f2ff",
                display: "inline-block",
              }}
            >
              RIZQ POHNCHATA HAI!
            </span>
          </p>
        </div>
      </div>

      {/* ================= SCENE 3 CONTENT (240 - 360) ================= */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "70px 50px",
          textAlign: "center",
          opacity: scene3Opacity,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            transform: `scale(${Math.max(0, badge3Scale)})`,
            background: "rgba(56, 189, 248, 0.2)",
            border: "2px solid #38bdf8",
            color: "#38bdf8",
            padding: "12px 32px",
            borderRadius: "999px",
            fontSize: "26px",
            fontWeight: 800,
            letterSpacing: "4px",
            textTransform: "uppercase",
            boxShadow: "0 0 30px rgba(56, 189, 248, 0.4)",
            marginBottom: "50px",
          }}
        >
          💧 PAHADON KE JHARNE
        </div>

        <h2
          style={{
            transform: `scale(${Math.max(0, title3Scale)})`,
            fontSize: "76px",
            fontWeight: 900,
            lineHeight: 1.15,
            textTransform: "uppercase",
            letterSpacing: "-2px",
            marginBottom: "35px",
          }}
        >
          Girte Paani Ki <br />
          <span style={{ color: "#38bdf8", textShadow: "0 0 35px #38bdf8" }}>
            Har Ek Boond Mein
          </span>
        </h2>

        <div
          style={{
            opacity: sub3Opacity,
            background: "rgba(15, 23, 42, 0.88)",
            border: "1px solid rgba(56, 189, 248, 0.3)",
            backdropFilter: "blur(20px)",
            borderRadius: "24px",
            padding: "32px 40px",
            maxWidth: "880px",
            boxShadow: "0 25px 60px rgba(0,0,0,0.7)",
          }}
        >
          <p
            style={{
              fontSize: "36px",
              fontWeight: 700,
              color: "#f8fafc",
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            Pahadon ke chilled jharne mein aisi an-gint{" "}
            <span style={{ color: "#4ade80", fontWeight: 900 }}>
              Microscopic Makhlooq
            </span>{" "}
            hai jinki parwarish sirf Rab karta hai.
          </p>
        </div>
      </div>

      {/* ================= SCENE 4 CONTENT (350 - 450) ================= */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "70px 50px",
          textAlign: "center",
          opacity: scene4Opacity,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            transform: `scale(${Math.max(0, badge4Scale)})`,
            background: "rgba(250, 204, 21, 0.2)",
            border: "2px solid #facc15",
            color: "#facc15",
            padding: "14px 36px",
            borderRadius: "999px",
            fontSize: "26px",
            fontWeight: 800,
            letterSpacing: "4px",
            textTransform: "uppercase",
            boxShadow: "0 0 35px rgba(250, 204, 21, 0.5)",
            marginBottom: "50px",
          }}
        >
          🤍 DIL KO SUKOON DENE WALI BAAT
        </div>

        <h2
          style={{
            transform: `scale(${Math.max(0, title4Scale)})`,
            fontSize: "68px",
            fontWeight: 900,
            lineHeight: 1.2,
            textTransform: "uppercase",
            letterSpacing: "-2px",
            color: "#ffffff",
            marginBottom: "35px",
          }}
        >
          Jab Wo Ek Pathar Ke Andhere Mein <br />
          <span style={{ color: "#94a3b8" }}>Kisi Ko Nahi Bhoolta...</span>
        </h2>

        <div
          style={{
            transform: `scale(${Math.max(0, finalHighlightScale)})`,
            background:
              "linear-gradient(135deg, rgba(0, 242, 255, 0.2) 0%, rgba(14, 165, 233, 0.05) 100%)",
            border: "2px solid #00f2ff",
            borderRadius: "28px",
            padding: "36px 44px",
            maxWidth: "920px",
            boxShadow: "0 0 70px rgba(0, 242, 255, 0.45)",
            backdropFilter: "blur(24px)",
          }}
        >
          <p
            style={{
              fontSize: "48px",
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 1.25,
              textTransform: "uppercase",
              letterSpacing: "-1px",
              margin: "0 0 16px 0",
            }}
          >
            Toh Kya Wo{" "}
            <span
              style={{
                color: "#facc15",
                textShadow: "0 0 35px #facc15",
                textDecoration: "underline",
              }}
            >
              TUMHE
            </span>{" "}
            Bhool Jayega?
          </p>

          <p
            style={{
              fontSize: "28px",
              fontWeight: 700,
              color: "#38bdf8",
              letterSpacing: "3px",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            ✦ AR-RAZZAQ (THE SUPREME SUSTAINER) ✦
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
