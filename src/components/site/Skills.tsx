import { SKILLS } from "../../data/profile";

export function Skills() {
  return (
    <section id="skills" className="py-16 md:py-24 bg-gradient-to-r from-[#57059e] to-[#4a00e0]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">Skills & Abilities</h2>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {SKILLS.map((s) => (
            <div
              key={s.name}
              className="rounded-xl bg-white/10 backdrop-blur text-white px-3 py-2 text-center font-semibold shadow hover:bg-white/20 transition-colors"
            >
              {s.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
