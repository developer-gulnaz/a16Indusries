import ContactBackground from "@/components/backgrounds/ContactBackground";

export default function ContactPage() {
  return (
    <section className="w-full">
      <div className="relative isolate w-full overflow-hidden bg-[#070707]">
        <ContactBackground />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-7xl items-center px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs tracking-[0.18em] text-zinc-100">CONTACT</p>
            <h1 className="text-3xl leading-tight text-zinc-100 sm:text-4xl lg:text-5xl">
              Contact A16 Industries
            </h1>
            <p className="text-sm leading-relaxed text-zinc-200/80 sm:text-base">
              Submit your mission requirements and deployment scope. Our team
              will respond with capability fit, timeline, and integration plan.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#090909] py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <form className="space-y-5 rounded-xl border border-[#21569c]/35 bg-zinc-950/80 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-xs tracking-[0.12em] text-zinc-300">
                    Full Name
                  </span>
                  <input
                    type="text"
                    name="fullName"
                    required
                    className="w-full rounded-md border border-[#21569c]/40 bg-black/60 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-[#21569c]"
                    placeholder="John Carter"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-xs tracking-[0.12em] text-zinc-300">
                    Work Email
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full rounded-md border border-[#21569c]/40 bg-black/60 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-[#21569c]"
                    placeholder="ops@company.com"
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-xs tracking-[0.12em] text-zinc-300">
                    Organization
                  </span>
                  <input
                    type="text"
                    name="organization"
                    className="w-full rounded-md border border-[#21569c]/40 bg-black/60 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-[#21569c]"
                    placeholder="A16 Operations Unit"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-xs tracking-[0.12em] text-zinc-300">
                    Country
                  </span>
                  <input
                    type="text"
                    name="country"
                    className="w-full rounded-md border border-[#21569c]/40 bg-black/60 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-[#21569c]"
                    placeholder="India"
                  />
                </label>
              </div>

              <label className="space-y-2">
                <span className="text-xs tracking-[0.12em] text-zinc-300">
                  Program Interest
                </span>
                <select
                  name="interest"
                  defaultValue=""
                  className="w-full rounded-md border border-[#21569c]/40 bg-black/60 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-[#21569c]"
                >
                  <option value="" disabled>
                    Select one
                  </option>
                  <option>Drone Systems</option>
                  <option>Counter-UAS</option>
                  <option>Integrated Command Stack</option>
                  <option>Partnership / Procurement</option>
                </select>
              </label>

              <label className="space-y-2">
                <span className="text-xs tracking-[0.12em] text-zinc-300">
                  Mission Requirement
                </span>
                <textarea
                  name="message"
                  rows={6}
                  required
                  className="w-full rounded-md border border-[#21569c]/40 bg-black/60 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-[#21569c]"
                  placeholder="Describe use-case, terrain, deployment size, and integration expectations."
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center rounded-md border border-[#21569c] bg-[#21569c]/20 px-5 py-2.5 text-xs tracking-[0.14em] text-zinc-100 transition hover:bg-[#21569c]/35"
              >
                SUBMIT INQUIRY
              </button>
            </form>

            <aside className="space-y-5 rounded-xl border border-[#21569c]/30 bg-zinc-950/75 p-6 sm:p-8">
              <div className="space-y-2">
                <p className="text-xs tracking-[0.14em] text-zinc-300">
                  DIRECT CHANNEL
                </p>
                <p className="text-sm text-zinc-100">ops@a16industries.com</p>
                <p className="text-sm text-zinc-100">+91 80 4000 2200</p>
              </div>
              <div className="h-px bg-[#21569c]/35" />
              <div className="space-y-2">
                <p className="text-xs tracking-[0.14em] text-zinc-300">
                  HQ LOCATION
                </p>
                <p className="text-sm leading-relaxed text-zinc-200/85">
                  A16 Industries Command Center
                  <br />
                  Aerospace & Defense Corridor
                  <br />
                  Bengaluru, India
                </p>
              </div>
              <div className="h-px bg-[#21569c]/35" />
              <div className="space-y-2">
                <p className="text-xs tracking-[0.14em] text-zinc-300">
                  RESPONSE WINDOW
                </p>
                <p className="text-sm text-zinc-200/85">
                  Typical response within 24-48 hours for qualified defense
                  inquiries.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
