"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { LegoPreloader } from "@/components/LegoPreloader";

gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);

const DUR_S = 0.4;
const DUR_M = 0.8;
const DUR_L = 1.2;
const STAGGER = 0.1;

export function SonDavenMotionEngine() {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.config({ nullTargetWarn: false });
    CustomEase.create("Out", "0.25,1,0.5,1");
    CustomEase.create("InOut", "0.76,0,0.24,1");

    const preloaderEl = preloaderRef.current;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (preloaderEl) gsap.set(preloaderEl, { display: "none" });
      return;
    }

    // 1. Lego Block Assembly Preloader Curtain
    const pctEl = percentRef.current;
    const heroFrame = document.querySelector("[data-hero-stage]");
    let preloaderTl: gsap.core.Timeline | null = null;

    if (preloaderEl) {
      const bricks = Array.from(
        preloaderEl.querySelectorAll<HTMLElement>("[data-lego-brick]")
      ).sort(
        (a, b) =>
          Number(a.dataset.legoBrick ?? 0) - Number(b.dataset.legoBrick ?? 0)
      );
      const segments = Array.from(
        preloaderEl.querySelectorAll<HTMLElement>("[data-lego-segment]")
      );
      const counter = { val: 0 };

      preloaderTl = gsap.timeline({
        onComplete: () => {
          gsap.set(preloaderEl, { display: "none" });
        },
      });

      // Drop each Lego brick bottom-to-top with a tactile snap bounce
      bricks.forEach((brick, idx) => {
        preloaderTl!.fromTo(
          brick,
          { y: -96, opacity: 0, scaleX: 0.94, scaleY: 1.08 },
          {
            y: 0,
            opacity: 1,
            scaleX: 1,
            scaleY: 1,
            duration: 0.34,
            ease: "bounce.out",
          },
          idx * 0.13
        );
      });

      const buildDuration = Math.max(0.95, bricks.length * 0.13 + 0.28);

      preloaderTl
        .to(
          counter,
          {
            val: 100,
            duration: buildDuration,
            ease: "Out",
            onUpdate: () => {
              const pct = Math.round(counter.val);
              if (pctEl) pctEl.textContent = `${pct}%`;
              const litCount = Math.floor((pct / 100) * segments.length);
              segments.forEach((seg, idx) => {
                seg.style.opacity = idx < litCount ? "1" : "0.16";
              });
            },
          },
          0
        )
        .to(
          preloaderEl,
          {
            yPercent: -100,
            duration: DUR_L,
            ease: "InOut",
          },
          "+=0.18"
        )
        .fromTo(
          heroFrame,
          { scale: 1.06 },
          { scale: 1, duration: DUR_L, ease: "Out" },
          "<0.15"
        );
    }

    const magneticCleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      // 2. Smart Header Auto-Hide (initHeaderHide)
      const header = document.querySelector("[data-nav-header]");
      if (header) {
        let lastScroll = window.scrollY;
        let isHidden = false;

        ScrollTrigger.create({
          start: "top top",
          end: "max",
          onUpdate: (self) => {
            const curr = self.scroll();
            const diff = Math.abs(curr - lastScroll);
            const distFromBottom =
              document.documentElement.scrollHeight -
              (curr + window.innerHeight);

            if (curr < 160 || distFromBottom <= 160) {
              if (isHidden) {
                gsap.to(header, {
                  yPercent: 0,
                  duration: DUR_M,
                  ease: "Out",
                  onComplete: () => {
                    isHidden = false;
                  },
                });
              }
              lastScroll = curr;
              return;
            }

            if (diff < 32) return;

            if (curr > lastScroll && !isHidden) {
              gsap.to(header, {
                yPercent: -115,
                duration: DUR_M,
                ease: "Out",
                onComplete: () => {
                  isHidden = true;
                },
              });
            } else if (curr < lastScroll && isHidden) {
              gsap.to(header, {
                yPercent: 0,
                duration: DUR_M,
                ease: "Out",
                onComplete: () => {
                  isHidden = false;
                },
              });
            }
            lastScroll = curr;
          },
        });
      }

      // 3. SplitText Word Heading Reveals (animateTextH)
      gsap.utils
        .toArray<HTMLElement>('[data-scroll-reveal="h"]')
        .forEach((el) => {
          const split = new SplitText(el, {
            type: "words",
            tag: "span",
            wordsClass: "inline-block",
          });
          gsap.fromTo(
            split.words,
            {
              yPercent: gsap.utils.wrap([-120, 75, -75, 120]),
              scale: 0,
              opacity: 0,
            },
            {
              yPercent: 0,
              scale: 1,
              opacity: 1,
              duration: DUR_L,
              stagger: { each: 0.25 * STAGGER, from: "random" },
              ease: "Out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

      // 4. Container Stagger Reveals (animateCtn)
      gsap.utils
        .toArray<HTMLElement>('[data-scroll-reveal="ctn"]')
        .forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 36 },
            {
              opacity: 1,
              y: 0,
              duration: DUR_L,
              ease: "Out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

      // 5. Clip-Path Line Reveals (animateLine)
      gsap.utils
        .toArray<HTMLElement>('[data-scroll-reveal="line"]')
        .forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 100% -2px 0%)" },
            {
              clipPath: "inset(0% 0% -2px 0%)",
              duration: DUR_L,
              ease: "Out",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

      // 6. Scrubbed Char-by-Char Highlight Text (initHighlightText)
      gsap.utils.toArray<HTMLElement>("[data-highlight-text]").forEach((el) => {
        const split = new SplitText(el, {
          type: "words,chars",
          wordsClass: "inline-block",
        });
        if (!split.chars?.length) return;
        gsap.from(split.chars, {
          opacity: 0.16,
          duration: DUR_S,
          ease: "Out",
          stagger: 0.03,
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            end: "bottom 55%",
            scrub: true,
          },
        });
      });

      // 7. Gentle Scroll Parallax (initAllParallax)
      gsap.utils.toArray<HTMLElement>('[data-parallax="up"]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-parallax="down"]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      // 8. Footer Marquee Zoom-Settle (initSectionTransition footer)
      const footerTrigger = document.querySelector("[data-footer-scene]");
      const footerTarget = document.querySelector("[data-footer-scale]");
      if (footerTrigger && footerTarget) {
        gsap.fromTo(
          footerTarget,
          { scale: 1.18, transformOrigin: "center center" },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: footerTrigger,
              start: "top bottom",
              end: "top 30%",
              scrub: true,
            },
          }
        );
      }

      // 9. Magnetic Interactive Targets (initMagneticEffect)
      if (window.innerWidth >= 992) {
        document
          .querySelectorAll<HTMLElement>("[data-magnetic-strength]")
          .forEach((el) => {
            const strength =
              parseFloat(el.getAttribute("data-magnetic-strength") || "20") ||
              20;

            const onMove = (e: MouseEvent) => {
              const rect = el.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / el.offsetWidth - 0.5) * strength;
              const y = ((e.clientY - rect.top) / el.offsetHeight - 0.5) * strength;
              gsap.to(el, {
                x,
                y,
                rotate: "0.001deg",
                ease: "power4.out",
                duration: 1.4,
              });
            };

            const onLeave = () => {
              gsap.to(el, {
                x: 0,
                y: 0,
                rotate: 0,
                ease: "elastic.out(1, 0.3)",
                duration: 1.6,
                clearProps: "transform",
              });
            };

            el.addEventListener("mousemove", onMove);
            el.addEventListener("mouseleave", onLeave);
            magneticCleanups.push(() => {
              el.removeEventListener("mousemove", onMove);
              el.removeEventListener("mouseleave", onLeave);
            });
          });
      }
    });

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      preloaderTl?.kill();
      window.removeEventListener("resize", onResize);
      magneticCleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <LegoPreloader preloaderRef={preloaderRef} percentRef={percentRef} />
  );
}
