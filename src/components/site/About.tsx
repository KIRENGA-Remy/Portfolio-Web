import { PROFILE } from "../../data/profile";

function Monogram() {
  const initials = PROFILE.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
  return (
    <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#57059e] to-[#4a00e0] grid place-items-center text-white text-5xl font-black shadow-2xl">
      {initials}
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <div className="justify-self-center">
          {PROFILE.photoUrl ? (
            <div className="[transform-style:preserve-3d]">
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.name}
                className="w-56 h-56 object-cover rounded-full shadow-xl"
              />
            </div>
          ) : (
            <Monogram />
          )}
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#002057]">About Me</h2>
          <p className="mt-2 text-[#011aff] font-semibold">Full Stack/Backend Developer</p>
          <p className="mt-4 leading-relaxed text-slate-700">
            Backend developer with a passion for building robust, scalable, and efficient server-side applications. I design
            secure APIs, manage complex databases, and ensure system reliability to drive exceptional user experiences.
          </p>
          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <div className="text-sm text-slate-500">Phone</div>
              <div className="font-semibold text-[#002057]">{PROFILE.phone}</div>
            </div>
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <div className="text-sm text-slate-500">Email</div>
              <div className="font-semibold text-[#002057]">{PROFILE.email}</div>
            </div>
            <div className="rounded-xl border bg-white p-4 shadow-sm">
              <div className="text-sm text-slate-500">Location</div>
              <div className="font-semibold text-[#002057]">{PROFILE.location}</div>
            </div>
          </div>
          <div className="mt-8">
            <a
              href={PROFILE.resumeUrl}
              className="inline-flex items-center rounded-md bg-[#2506ad] px-6 py-3 text-white shadow-[0_10px_20px_rgba(48,68,247,0.6)] hover:translate-y-[-1px] transition-transform"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
