import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { CheckCircle2, MessageCircle, Repeat2, Heart, Bookmark, Share } from "lucide-react";

interface TweetCardProps {
  name: string;
  handle: string;
  avatarText: string;
  avatarBg?: string;
  date?: string;
  content: string;
  highlightWords?: string[];
  stats?: {
    replies: string;
    reposts: string;
    likes: string;
    views: string;
  };
  delay?: number;
  width?: number | string;
}

export const TweetCard: React.FC<TweetCardProps> = ({
  name,
  handle,
  avatarText,
  avatarBg = "#3b82f6",
  date = "Aug 29, 2026",
  content,
  highlightWords = [],
  stats = { replies: "142", reposts: "890", likes: "5.4K", views: "412K" },
  delay = 0,
  width = 820,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, mass: 0.8 },
  });

  const translateY = interpolate(entrance, [0, 1], [60, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.92, 1]);

  // Highlighter sweep effect (starts at frame 30 after entrance)
  const highlightProgress = interpolate(
    frame - delay - 25,
    [0, 45],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        width,
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity,
        background: "rgba(15, 23, 42, 0.75)",
        backdropFilter: "blur(24px)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        borderRadius: "24px",
        padding: "32px",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.6), 0 0 40px rgba(59, 130, 246, 0.15)",
        color: "#ffffff",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* Header: User Profile & X Logo */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              background: avatarBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: "bold",
              color: "#ffffff",
              boxShadow: "0 4px 14px rgba(0,0,0,0.3)",
            }}
          >
            {avatarText}
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ fontSize: "20px", fontWeight: "700", color: "#f8fafc" }}>{name}</span>
              <CheckCircle2 size={18} color="#38bdf8" fill="#0284c7" />
            </div>
            <div style={{ fontSize: "15px", color: "#94a3b8", marginTop: "2px" }}>
              {handle} · <span style={{ color: "#64748b" }}>{date}</span>
            </div>
          </div>
        </div>

        {/* X Logo */}
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
            fontWeight: "900",
            color: "#ffffff",
          }}
        >
          𝕏
        </div>
      </div>

      {/* Tweet Body */}
      <div
        style={{
          fontSize: "22px",
          lineHeight: "1.6",
          color: "#e2e8f0",
          fontWeight: "400",
          marginBottom: "24px",
          wordBreak: "break-word",
        }}
      >
        {highlightWords.length > 0
          ? content.split(" ").map((word, i) => {
              const cleanWord = word.replace(/[^a-zA-Z0-9]/g, "");
              const isHighlight = highlightWords.some(
                (hw) => hw.toLowerCase() === cleanWord.toLowerCase()
              );
              if (isHighlight) {
                return (
                  <span
                    key={i}
                    style={{
                      background: `linear-gradient(90deg, rgba(234, 179, 8, 0.35) ${
                        highlightProgress * 100
                      }%, transparent ${highlightProgress * 100}%)`,
                      color: highlightProgress > 0.5 ? "#fef08a" : "inherit",
                      fontWeight: highlightProgress > 0.5 ? "600" : "400",
                      padding: "2px 6px",
                      borderRadius: "6px",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {word}{" "}
                  </span>
                );
              }
              return word + " ";
            })
          : content}
      </div>

      {/* Tweet Interaction Metrics */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: "16px",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          color: "#94a3b8",
          fontSize: "15px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <MessageCircle size={18} />
          <span>{stats.replies}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#4ade80" }}>
          <Repeat2 size={18} />
          <span>{stats.reposts}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#f43f5e" }}>
          <Heart size={18} />
          <span>{stats.likes}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Bookmark size={18} />
          <span>{stats.views}</span>
        </div>
        <Share size={18} />
      </div>
    </div>
  );
};
