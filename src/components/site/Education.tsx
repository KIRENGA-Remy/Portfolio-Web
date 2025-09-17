import { EDUCATION } from "../../data/profile";

export function Education() {
  return (
    <section id="education" className="py-16 md:py-24 bg-[#e5ecfb]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#002057]">My Education</h2>
        <p className="mt-2 text-[#011aff] font-medium">
          “Education is not the learning of facts, but the training of the mind to think.”
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {EDUCATION.map((ed) => (
            <div key={ed.school} className="rounded-xl bg-white border shadow-sm p-6">
              <div className="text-sm text-slate-500">{ed.period}{ed.location ? ` · ${ed.location}` : ""}</div>
              <div className="mt-1 text-xl font-bold text-[#002057]">{ed.school}</div>
              <div className="mt-1 font-semibold text-[#011aff]">{ed.title}</div>
              {ed.details && <p className="mt-3 text-slate-700">{ed.details}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
