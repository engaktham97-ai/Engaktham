
import Image from "next/image";

const skills = [
  "Electronics Engineering",
  "Telecommunications",
  "Circuit Design",
  "Signal Processing",
  "Embedded Systems",
  "Network Technologies",
  "Engineering Analysis",
  "Technical Problem Solving",
];

const focusAreas = [
  {
    number: "01",
    title: "Electronic Systems",
    description:
      "Exploring electronic circuits, system architecture, and practical engineering applications.",
  },
  {
    number: "02",
    title: "Communication Technologies",
    description:
      "Understanding signal transmission, communication networks, and modern connectivity.",
  },
  {
    number: "03",
    title: "Engineering Innovation",
    description:
      "Combining analytical thinking and technical knowledge to approach complex challenges.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050816] text-white selection:bg-cyan-300 selection:text-[#050816]">
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#050816]/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
          <a href="#" className="text-2xl font-black tracking-tight">
            AK<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-9 text-sm font-medium text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-cyan-300">About</a>
            <a href="#expertise" className="transition hover:text-cyan-300">Expertise</a>
            <a href="#focus" className="transition hover:text-cyan-300">Focus Areas</a>
            <a href="#contact" className="transition hover:text-cyan-300">Contact</a>
          </div>

          <a
            href="#contact"
            className="rounded-full border border-cyan-300/40 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-300 hover:text-[#050816]"
          >
            Let's Connect ↗
          </a>
        </nav>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-36">
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

        <div className="relative z-10">
          <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-200 sm:text-xs">
              Engineering Portfolio
            </span>
          </div>

          <p className="mb-5 text-sm font-semibold tracking-[0.3em] text-slate-400">
            HELLO, I'M
          </p>

          <h1 className="text-4xl font-black leading-[1.18] tracking-[-0.045em] sm:text-5xl md:text-6xl xl:text-7xl">
            AKTHAM
            <br />
            ABDULHALEEM
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              ALKHAIRAT
            </span>
          </h1>

          <div className="my-8 h-[2px] w-20 bg-gradient-to-r from-cyan-400 to-transparent" />

          <h2 className="max-w-xl text-lg font-semibold leading-relaxed text-slate-100 sm:text-xl">
            Electronics & Telecommunications Engineer
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-[17px] sm:leading-9">
            Passionate about engineering, emerging technologies, and
            intelligent electronic systems. Driven by curiosity, continuous
            learning, and the ambition to turn technical ideas into meaningful
            solutions.
          </p>

          <div className="mt-11 flex flex-wrap gap-4">
            <a
              href="#about"
              className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 text-sm font-bold text-[#04101f] shadow-lg shadow-cyan-500/10 transition hover:-translate-y-1 hover:shadow-cyan-500/20"
            >
              Discover My Profile →
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-8 py-4 text-sm font-semibold text-white transition hover:border-cyan-300/50 hover:text-cyan-200"
            >
              Get In Touch
            </a>
          </div>

          <div className="mt-14 grid max-w-xl grid-cols-2 gap-7 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500">Field</p>
              <p className="mt-2 text-sm font-semibold text-slate-200">Engineering</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500">Specialization</p>
              <p className="mt-2 text-sm font-semibold text-slate-200">Electronics & Telecom</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500">Mindset</p>
              <p className="mt-2 text-sm font-semibold text-slate-200">Learn · Build · Innovate</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[440px] lg:ml-auto">
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-indigo-500/20 blur-3xl" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-cyan-200/20 bg-[#101a32] shadow-2xl shadow-blue-950/50">
            <Image
              src="/aktham.jpg"
              alt="Aktham Abdulhaleem Alkhairat"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 440px"
              className="object-cover object-center transition duration-700 hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/50 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="rounded-2xl border border-white/10 bg-[#071020]/75 p-5 backdrop-blur-xl">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300">
                  Professional Portfolio
                </p>
                <p className="mt-2 text-lg font-bold">Engineering the Future</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-y border-white/[0.06] bg-[#0a1022]/90 px-6 py-24 sm:py-28 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400">
              01 / About Me
            </p>
            <h2 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">
              Beyond
              <br />
              <span className="text-slate-500">Technology.</span>
            </h2>
          </div>

          <div className="max-w-3xl">
            <p className="text-xl font-medium leading-9 text-slate-200 sm:text-2xl sm:leading-10">
              Engineering is more than understanding how things work. It is
              about discovering how they can work better.
            </p>
            <p className="mt-7 text-base leading-8 text-slate-400 sm:text-[17px] sm:leading-9">
              I am Aktham Abdulhaleem Alkhairat, an Electronics and
              Telecommunications Engineer interested in electronic systems,
              communication technologies, and modern engineering applications.
              I believe that strong technical foundations, creative thinking,
              and continuous development are essential to meaningful progress.
            </p>
            <div className="mt-9 h-px w-full bg-gradient-to-r from-cyan-400/40 to-transparent" />
            <p className="mt-7 text-xs font-bold tracking-[0.2em] text-cyan-200">
              CURIOUS BY NATURE. ENGINEERING BY PASSION.
            </p>
          </div>
        </div>
      </section>

      <section id="expertise" className="scroll-mt-24 mx-auto max-w-7xl px-6 py-24 sm:py-28 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400">
              02 / Technical Expertise
            </p>
            <h2 className="mt-5 text-4xl font-black sm:text-5xl">
              Areas of <span className="text-cyan-300">Knowledge.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-8 text-slate-400">
            Technical disciplines and areas of interest that shape my
            engineering perspective.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => (
            <div
              key={skill}
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1.5 hover:border-cyan-300/40 hover:bg-cyan-300/[0.05]"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-xs font-bold tracking-widest text-cyan-400">
                  0{index + 1}
                </span>
                <span className="text-xl text-slate-600 transition group-hover:text-cyan-300">
                  ↗
                </span>
              </div>
              <h3 className="text-base font-bold leading-7 text-slate-200">
                {skill}
              </h3>
              <div className="mt-6 h-px w-10 bg-cyan-400/40 transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </section>

      <section id="focus" className="scroll-mt-24 border-y border-white/[0.06] bg-[#0a1022]/90 px-6 py-24 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400">
            03 / Engineering Focus
          </p>
          <h2 className="mt-5 text-4xl font-black sm:text-5xl">
            Exploring What <span className="text-slate-500">Matters.</span>
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {focusAreas.map((item) => (
              <article
                key={item.number}
                className="group rounded-3xl border border-white/[0.08] bg-[#101a32]/80 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-300/30 hover:shadow-2xl hover:shadow-blue-950/30 sm:p-9"
              >
                <span className="text-sm font-bold text-cyan-400">
                  {item.number}
                </span>
                <div className="my-9 h-px bg-gradient-to-r from-cyan-400/50 to-transparent" />
                <h3 className="text-2xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-5 text-sm leading-8 text-slate-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 relative z-10 px-6 py-28 text-center sm:py-32 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400">
            04 / Contact
          </p>
          <h2 className="mt-7 text-4xl font-black leading-tight sm:text-6xl">
            Let's Build
            <br />
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Something Great.
            </span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-slate-400">
            Open to meaningful conversations, engineering ideas, and
            opportunities to connect through technology and innovation.
          </p>
          <a
            href="mailto:"
            className="mt-10 inline-flex rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-9 py-4 text-sm font-bold text-[#04101f] shadow-lg shadow-cyan-500/10 transition duration-300 hover:-translate-y-1"
          >
            Get In Touch ↗
          </a>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] px-6 py-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <a href="#" className="text-xl font-black">
            AK<span className="text-cyan-400">.</span>
          </a>
          <p className="text-xs leading-6 text-slate-500">
            © {new Date().getFullYear()} AKTHAM ABDULHALEEM ALKHAIRAT. All rights reserved.
          </p>
          <a href="#" className="text-xs font-semibold text-slate-400 transition hover:text-cyan-300">
            Back to Top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
