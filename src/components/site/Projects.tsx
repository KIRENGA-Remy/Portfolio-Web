import { PROJECTS } from "../../data/profile";

export function Projects() {
  return (
    <section id="work" className="py-16 md:py-24 bg-gradient-to-b from-[#0b1023] to-black">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-white">Work</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <div key={p.title} className="rounded-2xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur shadow-lg hover:shadow-2xl transition-shadow will-change-transform" style={{ transform: "translateZ(0)" }}>
              <div className="aspect-video bg-black/40 overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 text-white">
                <div className="text-lg font-bold">{p.title}</div>
                <p className="mt-1 text-white/70">{p.description}</p>
                {/* <div className="mt-4 flex gap-3">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-md bg-[#2506ad] px-4 py-2 text-white"
                    >
                      View
                    </a>
                  )}
                </div> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
