import { Mail, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import ExperienceCard from "@/components/ExperienceCard";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { courses } from "@/data/courses";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      <section id="about" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="About Me"
            title="A little bit technical, a little bit people-oriented."
            description="I’m interested in bridging the gap between technical teams
             and clients through developer advocacy, client support, product education, and workflow-focused problem solving."
          />
          <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
            <div className="desk-card rounded-3xl p-6">
              <p className="pixel-font mb-4 text-sm text-[#9a7658]">
                My background
              </p>

              <ul className="space-y-4 text-[#6f4e37]">
                <li> - Computer Science student at SFSU</li>
                <li> - Interested in frontend, TPM, and workflow tools</li>
                <li> - Experience in project coordination, client support, and incident documentation</li>
                <li> - Committed to building practical projects with real-world use cases</li>
              </ul>
            </div>

            <div className="desk-card rounded-3xl p-6">
             

              <div className="mt-6 flex flex-wrap gap-2">
                {["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "HTML", "CSS", "REST APIs",
  "Python", "C++", "C", "MATLAB", "Algorithms", "Data Structures", "Git", "GitHub", "Jira",
  "Notion", "Salesforce", "Excel/Sheets", "Google Workspace", "Microsoft Office"].map(
                  (skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#9caf88]/25 px-3 py-1 text-sm font-bold text-[#6f4e37]"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Projects"
            title="Useful things I’m building."
            description="The goal is to show practical, workflow-based projects instead of generic clone apps."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                type={project.type}
                description={project.description}
                tech={project.tech}
                status={project.status}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Experience"
            title="Leadership, support, and coordination."
            description="This section can show that you have people-facing experience, documentation skills, and project coordination instincts."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {experience.map((item) => (
              <ExperienceCard
                key={item.role}
                role={item.role}
                organization={item.organization}
                date={item.date}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="Courses"
            title="Coursework that supports the story."
            description="Keep this section clean. You do not need to list every class, only the ones that support your technical direction."
          />

          <div className="desk-card rounded-3xl p-6">
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {courses.map((course) => (
                <div
                  key={course}
                  className="rounded-2xl border border-[#6f4e37]/15 bg-[#fff8ec] p-4 font-semibold text-[#6f4e37]"
                >
                  {course}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="desk-card rounded-3xl p-8">
            <SectionHeader
              eyebrow="Contact"
              title="Let’s connect."
              description="This can eventually become a contact form, but for now we’ll keep it simple and professional."
            />

            <div className="grid gap-4 md:grid-cols-2">
              <a
                href="mailto: srameshwar@sfsu.edu"
                className="flex items-center gap-3 rounded-2xl bg-[#fff8ec] p-5 font-bold text-[#6f4e37] transition-transform hover:-translate-y-1"
              >
                <Mail />
                srameshwar@sfsu.edu
              </a>

              <div className="flex items-center gap-3 rounded-2xl bg-[#fff8ec] p-5 font-bold text-[#6f4e37]">
                <MapPin />
                San Francisco, CA
              </div>
            </div>
          </div>
        </div>
      </section>

      
    </main>
  );
}