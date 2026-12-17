'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function cx(...parts: Array<string | undefined | false | null>): string {
  return parts.filter(Boolean).join(' ');
}

export interface FlowSectionProps {
  id?: string;
  className?: string;
  innerClassName?: string;
  style?: React.CSSProperties;
  unstyled?: boolean;
  children: React.ReactNode;
  'aria-label'?: string;
}

export const FlowSection: React.FC<FlowSectionProps> = ({
  id,
  className,
  innerClassName,
  style = {},
  unstyled = false,
  children,
  'aria-label': ariaLabel,
}) => (
  <section
    id={id}
    data-flow-section
    aria-label={ariaLabel}
    className={cx('relative min-h-screen w-full overflow-x-clip', className)}
  >
    <div
      data-flow-inner
      className={cx(
        'flow-art-container relative min-h-screen w-full will-change-transform',
        !unstyled &&
          'flex flex-col justify-between gap-6 px-[4vw] pt-[clamp(2rem,8vw,4vw)] pb-[4vw]',
        innerClassName,
      )}
      style={{ transformOrigin: 'bottom left', ...style }}
    >
      {children}
    </div>
  </section>
);

export interface FlowArtProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  as?: 'main' | 'div' | 'section';
  'aria-label'?: string;
}

const FlowArt: React.FC<FlowArtProps> = ({
  children,
  className,
  id,
  as: Tag = 'main',
  'aria-label': ariaLabel = 'Story scroll',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionCount = React.Children.count(children);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container || reducedMotion) return;

      const sections = Array.from(
        container.querySelectorAll<HTMLElement>('[data-flow-section]'),
      );
      if (sections.length === 0) return;

      const triggers: ScrollTrigger[] = [];

      sections.forEach((section, i) => {
        gsap.set(section, { zIndex: i + 1 });

        const inner = section.querySelector<HTMLElement>('.flow-art-container');
        if (!inner) return;

        if (i > 0) {
          // For sections significantly taller than one viewport, pivot near the
          // entering top edge so the 30deg swing stays balanced on screen.
          const origin =
            inner.offsetHeight > window.innerHeight * 1.25
              ? '0px 85vh'
              : 'bottom left';
          gsap.set(inner, { rotation: 30, transformOrigin: origin });
          const tween = gsap.to(inner, {
            rotation: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'top 25%',
              scrub: true,
            },
          });
          if (tween.scrollTrigger) triggers.push(tween.scrollTrigger);
        }

        if (i < sections.length - 1) {
          triggers.push(
            ScrollTrigger.create({
              trigger: section,
              start: 'bottom bottom',
              end: 'bottom top',
              pin: true,
              pinSpacing: false,
            }),
          );
        }
      });

      let refreshRaf = 0;
      const ro = new ResizeObserver(() => {
        cancelAnimationFrame(refreshRaf);
        refreshRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      ro.observe(container);

      ScrollTrigger.refresh();

      return () => {
        cancelAnimationFrame(refreshRaf);
        ro.disconnect();
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: containerRef, dependencies: [sectionCount, reducedMotion] },
  );

  const sharedProps = {
    id,
    'aria-label': ariaLabel,
    className: cx('w-full overflow-x-clip', className),
  };

  if (Tag === 'div') {
    return (
      <div ref={containerRef} {...sharedProps}>
        {children}
      </div>
    );
  }

  if (Tag === 'section') {
    return (
      <section ref={containerRef} {...sharedProps}>
        {children}
      </section>
    );
  }

  return (
    <main ref={containerRef} {...sharedProps}>
      {children}
    </main>
  );
};

export default FlowArt;
