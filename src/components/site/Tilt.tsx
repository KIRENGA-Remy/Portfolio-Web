import { useEffect, useRef } from "react";
import VanillaTilt, { type TiltOptions } from "vanilla-tilt";

export function Tilt({ options, children, className }: { options?: TiltOptions; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    VanillaTilt.init(ref.current, {
      max: 8,
      speed: 400,
      glare: true,
      "max-glare": 0.2,
      ...options,
    } as any);
    return () => {
      (ref.current as any)?.vanillaTilt?.destroy();
    };
  }, [options]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
