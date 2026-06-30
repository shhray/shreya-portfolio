import { Folder, ArrowUpRight } from "lucide-react";

type ProjectCardProps = {
  title: string;
  type: string;
  description: string;
  tech: string[];
  status: string;
};

export default function ProjectCard({
  title,
  type,
  description,
  tech,
  status,
}: ProjectCardProps) {
  return (
    <article className="desk-card rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-1">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#d8a7a7]/40 p-3 text-[#6f4e37]">
            <Folder size={22} />
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a7658]">
              {type}
            </p>
            <h3 className="mt-1 text-lg font-bold text-[#3f3028]">
              {title}
            </h3>
          </div>
        </div>

        <ArrowUpRight size={20} className="text-[#9a7658]" />
      </div>

      <p className="mb-5 text-sm leading-6 text-[#6f4e37]">
        {description}
      </p>

      <div className="mb-5 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full border border-[#6f4e37]/20 bg-[#fff8ec] px-3 py-1 text-xs font-semibold text-[#6f4e37]"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="inline-flex rounded-md bg-[#9caf88]/30 px-3 py-1 text-xs font-bold text-[#3f3028]">
        {status}
      </div>
    </article>
  );
}