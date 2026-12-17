"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FlagshipWorkSection } from "@/components/FlagshipWorkSection";
import { HeroProjectsStage } from "@/components/HeroProjectsStage";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { StoryScrollSection } from "@/components/StoryScrollSection";
import { StatsSection } from "@/components/StatsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { StackFilterSection } from "@/components/StackFilterSection";
import { OffTrackAndFooter } from "@/components/OffTrackAndFooter";
import { CommandPalette } from "@/components/CommandPalette";
import { MiniCliModal } from "@/components/MiniCliTerminal";
import { SonDavenMotionEngine } from "@/components/SonDavenMotionEngine";
import FlowArt, { FlowSection } from "@/components/ui/story-scroll";

export default function HomePage() {
  const [mode, setMode] = useState<"clean" | "lab">("clean");
  const [commandOpen, setCommandOpen] = useState(false);
  const [miniCliOpen, setMiniCliOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black">
      <SonDavenMotionEngine />
      <Navbar onOpenMiniCli={() => setMiniCliOpen((o) => !o)} />

      <FlowArt as="main" aria-label="Jay Vardhan Singh Portfolio">
        <HeroProjectsStage
          hero={<HeroSection labMode={mode === "lab"} />}
          projects={<FlagshipWorkSection labMode={mode === "lab"} />}
        />

        <FlowSection unstyled aria-label="Capabilities">
          <CapabilitiesSection />
        </FlowSection>

        <StoryScrollSection />

        <FlowSection unstyled aria-label="Stats">
          <StatsSection />
        </FlowSection>

        <FlowSection unstyled aria-label="Track">
          <ExperienceSection />
        </FlowSection>

        <FlowSection unstyled aria-label="Stack Wheel">
          <StackFilterSection />
        </FlowSection>

        <OffTrackAndFooter />
      </FlowArt>

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onToggleMode={() => setMode((m) => (m === "clean" ? "lab" : "clean"))}
      />

      <MiniCliModal
        open={miniCliOpen}
        onClose={() => setMiniCliOpen(false)}
      />
    </div>
  );
}
