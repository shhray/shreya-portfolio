import { GiftIcon, LinkIcon, Mail, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="soft-grid px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#6f4e37]/20 bg-[#fff8ec]/80 px-4 py-2 text-sm font-semibold text-[#6f4e37]">
            <Sparkles size={16} />
            frontend · support-driven tech · project coordination · developer advocacy
          </div>

          <h1 className="pixel-font max-w-3xl text-4xl leading-tight text-[#3f3028] md:text-6xl">
            Hi, I&apos;m Shreya.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6f4e37]">
        I build web experiences, workflow tools, and student-centered tech projects
        that are actually useful. This is my little corner of the internet for the
        things I’m building, learning, leading, and slowly figuring out.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-xl bg-[#6f4e37] px-5 py-3 text-sm font-bold text-[#fff8ec] shadow-[4px_4px_0_rgba(63,48,40,0.25)] transition-transform hover:-translate-y-1"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="rounded-xl border-2 border-[#6f4e37]/25 bg-[#fff8ec] px-5 py-3 text-sm font-bold text-[#6f4e37] shadow-[4px_4px_0_rgba(63,48,40,0.15)] transition-transform hover:-translate-y-1"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8 flex gap-4 text-[#6f4e37]">
            <a href="#" aria-label="GitHub" className="hover:text-[#3f3028]">
              <GiftIcon />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-[#3f3028]">
              <LinkIcon />
            </a>
            <a href="#" aria-label="Email" className="hover:text-[#3f3028]">
              <Mail />
            </a>
          </div>
        </div>

       {/*} <div className="desk-card rounded-3xl p-6">
          <div className="rounded-2xl border-2 border-[#6f4e37]/20 bg-[#fff8ec] p-5">
            <div className="mb-4 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-[#d8a7a7]" />
              <span className="h-3 w-3 rounded-full bg-[#f0c987]" />
              <span className="h-3 w-3 rounded-full bg-[#9caf88]" />
            </div>

            <div className="space-y-3 font-mono text-sm text-[#6f4e37]">
              <p>
                <span className="text-[#9a7658]">const</span> portfolio = {"{"}
              </p>
              <p className="pl-4">name: "Shreya Rameshwar",</p>
              <p className="pl-4">major: "Computer Science",</p>
              <p className="pl-4">focus: "frontend + TPM",</p>
              <p className="pl-4">vibe: "lo-fi desk energy"</p>
              <p>{"}"}</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs font-bold text-[#6f4e37]">
            <div className="rounded-xl bg-[#d8a7a7]/30 p-3">Projects</div>
            <div className="rounded-xl bg-[#9caf88]/30 p-3">Courses</div>
            <div className="rounded-xl bg-[#f0c987]/40 p-3">Experience</div>
          </div>
        </div>*/}
      </div>
    </section>
  );
}