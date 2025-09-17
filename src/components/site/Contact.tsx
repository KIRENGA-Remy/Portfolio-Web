import { PROFILE } from "../../data/profile";

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#002057]">Get in Touch</h2>
          <p className="mt-3 text-slate-700">
            I’m open to freelance, full-time roles, and collaborations. Feel free to reach out via email or the form.
          </p>
          <div className="mt-6 space-y-2">
            <div className="font-semibold text-[#002057]">{PROFILE.email}</div>
            <div className="font-semibold text-[#002057]">{PROFILE.phone}</div>
            <a className="text-[#011aff] underline" href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
        <form
          className="rounded-2xl border bg-white p-6 shadow"
          action={`mailto:${PROFILE.email}`}
          method="post"
          encType="text/plain"
        >
          <div className="grid gap-3">
            <input className="rounded-md border px-3 py-2" placeholder="Name" name="name" required />
            <input className="rounded-md border px-3 py-2" placeholder="Email" name="email" type="email" required />
            <input className="rounded-md border px-3 py-2" placeholder="Phone" name="phone" />
            <textarea className="rounded-md border px-3 py-2 min-h-[120px]" placeholder="Message" name="message" />
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-md bg-[#2506ad] px-5 py-3 text-white shadow-[0_10px_20px_rgba(48,68,247,0.6)]"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
