import "./index.css";
import { Composition } from "remotion";
import { RizqDivineShort } from "./RizqShort/RizqDivineShort";
import { ViralShort } from "./ViralShort/ViralShort";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* 9:16 Divine Sustenance & Nature Organisms Reel */}
      <Composition
        id="RizqDivineShort"
        component={RizqDivineShort}
        durationInFrames={450} // 15 seconds @ 30fps
        fps={30}
        width={1080}
        height={1920}
      />

      {/* 9:16 Vertical Developer Reel */}
      <Composition
        id="ViralShort"
        component={ViralShort}
        durationInFrames={180}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          badgeText: "2026 DEVELOPER SECRET",
          hookText: "STOP SCROLLING!",
          subText: "This AI workflow writes entire backends in 10 seconds",
          codeSnippet: "const engine = new ParadoxEngine();\nawait engine.launchProduction();",
        }}
      />

      {/* 16:9 Landscape Composition */}
      <Composition
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
          logoColor1: "#91EAE4",
          logoColor2: "#86A8E7",
        }}
      />

      <Composition
        id="OnlyLogo"
        component={Logo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          logoColor1: "#91dAE2",
          logoColor2: "#86A8E7",
        }}
      />
    </>
  );
};
