"use client";

import { useState } from "react";
import { ArrowUpRight, Terminal } from "lucide-react";
import { PROFILE } from "@/data/resume";
import { FlowSection } from "@/components/ui/story-scroll";
import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer";
import { MiniCliTerminal } from "@/components/MiniCliTerminal";

export function OffTrackAndFooter() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <FlowSection unstyled aria-label="Contact and footer">
      <div className="flex min-h-screen flex-col">
        {/* Light Blue Editorial CTA Band (fa-nm style) */}
        <section className="flex flex-1 flex-col justify-center bg-[#B8E4FF] px-5 py-16 text-black sm:px-8 sm:py-24">
          <div className="mx-auto w-full max-w-[1440px]">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2
                data-highlight-text=""
                className="text-[clamp(2.2rem,5.2vw,4.75rem)] font-normal leading-[1.02] tracking-[-0.035em] text-black"
              >
                Resumes are static.
                <br />
                Systems aren&apos;t. Let&apos;s build.
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic-strength="22"
                className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-medium text-[#FFFF50] transition-transform hover:scale-[1.03]"
              >
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-black/10 px-4 py-2 text-xs font-medium text-black hover:bg-black/20"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setTerminalOpen((o) => !o)}
                  className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-black/10 px-4 py-2 text-xs font-medium text-black hover:bg-black/20"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>{terminalOpen ? "Close CLI" : "Open Mini CLI"}</span>
                </button>
              </div>
            </div>
          </div>

            {terminalOpen && (
              <div className="mt-10">
                <MiniCliTerminal autoFocus />
              </div>
            )}
          </div>
        </section>

        {/* Halftone Wordmark Footer (preserving portfolio black & yellow/pink theme) */}
        <HalftoneWordmarkFooter
          wordmark={PROFILE.shortName}
          studioLabel={`${PROFILE.shortName} // ${PROFILE.location}`}
          statusLine="HOVER OR CLICK WORDMARK FOR SHOCK RINGS"
          baseColor="#ffffff"
          warmColor="#ffff50"
          accentColor="#ffb8f9"
          bottomMeta={
            <>
              <span>© {new Date().getFullYear()} {PROFILE.name}</span>
              <span>Next.js · Three.js · Framer Motion · Tailwind</span>
            </>
          }
        >
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="font-mono-tech mb-4 text-[11px] uppercase tracking-widest text-[#AFAFAF]">
                Navigation
              </div>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <a href="#projects" className="hover:text-[#FFFF50]">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#capabilities" className="hover:text-[#FFFF50]">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="#story" className="hover:text-[#FFFF50]">
                    Story
                  </a>
                </li>
                <li>
                  <a href="#stats" className="hover:text-[#FFFF50]">
                    Stats
                  </a>
                </li>
                <li>
                  <a href="#track" className="hover:text-[#FFFF50]">
                    Track
                  </a>
                </li>
                <li>
                  <a href="#wheels" className="hover:text-[#FFFF50]">
                    Stack Wheel
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono-tech mb-4 text-[11px] uppercase tracking-widest text-[#AFAFAF]">
                Connect
              </div>
              <ul className="space-y-2 text-sm text-white/80">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#FFFF50]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#B8E4FF]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="sm:col-span-2 lg:text-right">
              <div className="font-mono-tech mb-2 text-[11px] uppercase tracking-widest text-[#AFAFAF]">
                Status
              </div>
              <p className="text-sm text-white/80">{PROFILE.status}</p>
              <p className="mt-2 text-xs text-[#AFAFAF]">
                {PROFILE.location} · Integrated M.Tech CSE (2023–2028)
              </p>
            </div>
          </div>
        </HalftoneWordmarkFooter>
      </div>
    </FlowSection>
  );
}
