import { EXPERIENCE } from "../../data/profile";

export function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#002057]">Experience</h2>
        <div className="mt-12 relative">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-1 bg-slate-200 h-full" />
          <div className="space-y-12">
            {EXPERIENCE.map((e, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div key={e.company} className="relative">
                  <div
                    className={`grid md:grid-cols-2 gap-8 items-stretch ${
                      isLeft ? "" : "md:direction-rtl"
                    }`}
                  >
                    <div className={`${isLeft ? "md:col-start-1" : "md:col-start-2"}`}>
                      <div className="rounded-xl bg-white border shadow-sm p-6">
                        <div className="text-sm text-slate-500">{e.period}{e.location ? ` · ${e.location}` : ""}</div>
                        <div className="mt-1 text-xl font-bold text-[#002057]">
                          {e.role}, <span className="text-[#011aff]">{e.company}</span>
                        </div>
                        <ul className="mt-4 list-disc pl-5 space-y-2 text-slate-700">
                          {e.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="hidden md:block" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
