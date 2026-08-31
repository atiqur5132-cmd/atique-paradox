import React from "react";
import { Sequence, Audio, staticFile } from "remotion";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2TitansGrid } from "./scenes/Scene2TitansGrid";
import { Scene3HypeFilter } from "./scenes/Scene3HypeFilter";
import { Scene4MMLUSubjects } from "./scenes/Scene4MMLUSubjects";
import { Scene5MMLUDeadPro } from "./scenes/Scene5MMLUDeadPro";
import { Scene6SWEBenchIntro } from "./scenes/Scene6SWEBenchIntro";
import { Scene7SWEBenchIDE } from "./scenes/Scene7SWEBenchIDE";
import { Scene8SWEBenchVictory } from "./scenes/Scene8SWEBenchVictory";
import { Scene9LMSYSArena } from "./scenes/Scene9LMSYSArena";
import { Scene10StyleBias } from "./scenes/Scene10StyleBias";
import { Scene11GPQAPhD } from "./scenes/Scene11GPQAPhD";
import { Scene12Contamination } from "./scenes/Scene12Contamination";
import { Scene13LiveBench } from "./scenes/Scene13LiveBench";
import { Scene14OutroChecklist } from "./scenes/Scene14OutroChecklist";

export const BenchmarksMainVideo: React.FC = () => {
  return (
    <div
      style={{
        flex: 1,
        backgroundColor: "#030712",
        position: "relative",
        overflow: "hidden",
        width: "100%",
        height: "100%",
      }}
    >
      {/* 1. Synchronized Studio HD Voiceover Audio */}
      <Audio src={staticFile("voiceover_benchmarks.mp3")} />

      {/* 2. Scene 1: The Big Lie Hook (0:00 - 0:15) -> Frames 0 to 450 */}
      <Sequence from={0} durationInFrames={450}>
        <Scene1Hook />
      </Sequence>

      {/* 3. Scene 2: 4 AI Titans Flooding Feed (0:15 - 0:38) -> Frames 450 to 1140 */}
      <Sequence from={450} durationInFrames={690}>
        <Scene2TitansGrid />
      </Sequence>

      {/* 4. Scene 3: The 3-Step Hype Detector (0:38 - 0:58) -> Frames 1140 to 1740 */}
      <Sequence from={1140} durationInFrames={600}>
        <Scene3HypeFilter />
      </Sequence>

      {/* 5. Scene 4: MMLU Explained & 57 Subjects (0:58 - 1:20) -> Frames 1740 to 2400 */}
      <Sequence from={1740} durationInFrames={660}>
        <Scene4MMLUSubjects />
      </Sequence>

      {/* 6. Scene 5: Why MMLU is Dead & MMLU-Pro (1:20 - 1:45) -> Frames 2400 to 3150 */}
      <Sequence from={2400} durationInFrames={750}>
        <Scene5MMLUDeadPro />
      </Sequence>

      {/* 7. Scene 6: SWE-bench Verified Intro (1:45 - 2:05) -> Frames 3150 to 3750 */}
      <Sequence from={3150} durationInFrames={600}>
        <Scene6SWEBenchIntro />
      </Sequence>

      {/* 8. Scene 7: Autonomous Software Engineer IDE (2:05 - 2:38) -> Frames 3750 to 4740 */}
      <Sequence from={3750} durationInFrames={990}>
        <Scene7SWEBenchIDE />
      </Sequence>

      {/* 9. Scene 8: SWE-bench 70%+ Victory Leaderboard (2:38 - 3:00) -> Frames 4740 to 5400 */}
      <Sequence from={4740} durationInFrames={660}>
        <Scene8SWEBenchVictory />
      </Sequence>

      {/* 10. Scene 9: LMSYS Chatbot Arena & Chess Elo (3:00 - 3:30) -> Frames 5400 to 6300 */}
      <Sequence from={5400} durationInFrames={900}>
        <Scene9LMSYSArena />
      </Sequence>

      {/* 11. Scene 10: The Style Bias Trap (3:30 - 4:00) -> Frames 6300 to 7200 */}
      <Sequence from={6300} durationInFrames={900}>
        <Scene10StyleBias />
      </Sequence>

      {/* 12. Scene 11: GPQA Diamond (PhD Google-Proof Test) (4:00 - 4:30) -> Frames 7200 to 8100 */}
      <Sequence from={7200} durationInFrames={900}>
        <Scene11GPQAPhD />
      </Sequence>

      {/* 13. Scene 12: Benchmark Contamination Cheating (4:30 - 4:51) -> Frames 8100 to 8730 */}
      <Sequence from={8100} durationInFrames={630}>
        <Scene12Contamination />
      </Sequence>

      {/* 14. Scene 13: LiveBench Dynamic Engine (4:51 - 5:05) -> Frames 8730 to 9150 */}
      <Sequence from={8730} durationInFrames={420}>
        <Scene13LiveBench />
      </Sequence>

      {/* 15. Scene 14: 3-Point Checklist & Outro (5:05 - 5:15) -> Frames 9150 to 9477 */}
      <Sequence from={9150} durationInFrames={327}>
        <Scene14OutroChecklist />
      </Sequence>
    </div>
  );
};
