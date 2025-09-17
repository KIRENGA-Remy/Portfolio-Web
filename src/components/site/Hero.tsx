import { useEffect, useMemo, useRef } from "react";
import Typed from "typed.js";
import Particles from "react-tsparticles";
import type { ISourceOptions } from "tsparticles-engine";
import { PROFILE } from "../../data/profile";

export function Hero() {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const typed = new Typed(el.current!, {
    strings: [
      // Backend focus
      "I am a Backend Developer building robust APIs",
      "I architect scalable server systems",
      
      // Frontend skills
      "I am a Frontend Developer creating modern UIs",
      "I craft responsive web experiences",
    ],
      typeSpeed: 50,
      backSpeed: 25,
      backDelay: 1200,
      loop: true,
      showCursor: true,
      cursorChar: "_",
    });
    return () => typed.destroy();
  }, []);

  const options: ISourceOptions = useMemo(
    () => ({
      fpsLimit: 60,
      fullScreen: { enable: false },
      background: { color: "transparent" },
      particles: {
        number: { value: 50 },
        color: { value: ["#57059e", "#4a00e0", "#011aff"] },
        links: { enable: true, color: "#6b7cff", opacity: 0.4 },
        move: { enable: true, speed: 2 },
        opacity: { value: 0.4 },
        size: { value: { min: 1, max: 3 } },
      },
      interactivity: {
        events: { onHover: { enable: true, mode: "repulse" } },
        modes: { repulse: { distance: 120 } },
      },
    }),
    []
  );

  return (
    <section id="home" className="relative h-[92vh] min-h-[560px] flex items-center">
      <div className="absolute inset-0 -z-10">
        <Particles id="tsparticles" options={options} />
      </div>
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <p className="text-[#011aff] font-semibold">Hi There,</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#002057]">
            I’m {PROFILE.name}
          </h1>
          <p className="mt-4 text-xl text-[#002057]">
            <span ref={el} />
          </p>
          <div className="mt-8 flex items-center gap-4">
            <a
              href="#about"
              className="inline-flex items-center rounded-md bg-[#2506ad] px-5 py-3 text-white shadow-[0_10px_20px_rgba(48,68,247,0.6)] hover:translate-y-[-1px] transition-transform"
            >
              About Me
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-md border border-[#011aff] text-[#011aff] px-5 py-3 hover:bg-[#011aff] hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
