"use client";

import { ArrowUpRight, Terminal } from "lucide-react";
import { PROFILE } from "@/data/resume";

interface NavbarProps {
  onOpenMiniCli: () => void;
}

export function Navbar({ onOpenMiniCli }: NavbarProps) {
  return (
    <header data-nav-header="" className="fixed inset-x-0 top-0 z-40 mix-blend-normal">
      <div className="mx-auto flex h-[56px] max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          data-magnetic-strength="16"
          className="rounded-full bg-black/90 px-3.5 py-1.5 text-xs font-semibold tracking-tight text-white backdrop-blur-md transition-colors hover:bg-[#FFFF50] hover:text-black"
        >
          {PROFILE.shortName}
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenMiniCli}
            aria-label="Open Mini CLI"
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-medium text-black backdrop-blur-md transition-colors hover:bg-white"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>Mini CLI</span>
          </button>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic-strength="18"
            className="inline-flex items-center gap-1 rounded-full bg-black px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#FFFF50] hover:text-black"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
