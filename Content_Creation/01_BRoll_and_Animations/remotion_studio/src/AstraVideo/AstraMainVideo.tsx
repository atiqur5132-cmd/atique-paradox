import React from "react";
import { Sequence, Audio, staticFile } from "remotion";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2TitanWar } from "./scenes/Scene2TitanWar";
import { Scene3SadAlbert } from "./scenes/Scene3SadAlbert";
import { Scene4ChrisGPTArchitecture } from "./scenes/Scene4ChrisGPTArchitecture";
import { Scene5MinecraftVoxel } from "./scenes/Scene5MinecraftVoxel";
import { Scene6ThreePhysics } from "./scenes/Scene6ThreePhysics";
import { Scene7TimJayasSpatial } from "./scenes/Scene7TimJayasSpatial";
import { Scene8LentilsBenchmark } from "./scenes/Scene8LentilsBenchmark";
import { Scene9CyberSafety } from "./scenes/Scene9CyberSafety";
import { Scene10Outro } from "./scenes/Scene10Outro";

export const AstraMainVideo: React.FC = () => {
  return (
    <div
      style={{
        flex: 1,
        backgroundColor: "#05070d",
        position: "relative",
        overflow: "hidden",
        width: "100%",
        height: "100%",
      }}
    >
      {/* 1. Synchronized Studio Voiceover (Zero-Latency Audio Sync) */}
      <Audio src={staticFile("voiceover.mp3")} />

      {/* 2. Scene 1: The Hook & Leak Announcement (0:00 - 0:28) -> Frames 0 to 840 */}
      <Sequence from={0} durationInFrames={840}>
        <Scene1Hook />
      </Sequence>

      {/* 3. Scene 2: The 3-Way Titan War (Claude 3.7 vs DeepSeek vs OpenAI) (0:28 - 1:05) -> Frames 840 to 1950 */}
      <Sequence from={840} durationInFrames={1110}>
        <Scene2TitanWar />
      </Sequence>

      {/* 4. Scene 3: SadAlbert10's Architecture & Reasoning Leak (1:05 - 1:45) -> Frames 1950 to 3150 */}
      <Sequence from={1950} durationInFrames={1200}>
        <Scene3SadAlbert />
      </Sequence>

      {/* 5. Scene 4: ChrisGPT - Project Doug vs Project Astra Dual-Engine (1:45 - 2:35) -> Frames 3150 to 4650 */}
      <Sequence from={3150} durationInFrames={1500}>
        <Scene4ChrisGPTArchitecture />
      </Sequence>

      {/* 6. Scene 5: XIVIX 1-Shot Playable Minecraft Voxel Engine (2:35 - 3:25) -> Frames 4650 to 6150 */}
      <Sequence from={4650} durationInFrames={1500}>
        <Scene5MinecraftVoxel />
      </Sequence>

      {/* 7. Scene 6: Harshith Lucky Three.js 3D Gravitational Physics Sandbox (3:25 - 3:54) -> Frames 6150 to 7020 */}
      <Sequence from={6150} durationInFrames={870}>
        <Scene6ThreePhysics />
      </Sequence>

      {/* 8. Scene 7: Tim Jayas 3D Spatial Coordinates & Wireframe (3:54 - 4:13) -> Frames 7020 to 7590 */}
      <Sequence from={7020} durationInFrames={570}>
        <Scene7TimJayasSpatial />
      </Sequence>

      {/* 9. Scene 8: Lentils80 >70% SWE-Bench Verified Leaderboard (4:13 - 4:37) -> Frames 7590 to 8310 */}
      <Sequence from={7590} durationInFrames={720}>
        <Scene8LentilsBenchmark />
      </Sequence>

      {/* 10. Scene 9: Mr. Salio Level 3 Cybersecurity Safety Audit Hold-Up (4:37 - 5:22) -> Frames 8310 to 9660 */}
      <Sequence from={8310} durationInFrames={1350}>
        <Scene9CyberSafety />
      </Sequence>

      {/* 11. Scene 10: The Agentic Future & Outro (5:22 - 6:06) -> Frames 9660 to 10983 */}
      <Sequence from={9660} durationInFrames={1323}>
        <Scene10Outro />
      </Sequence>
    </div>
  );
};
