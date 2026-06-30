import { Briefcase } from "lucide-react";

type ExperienceCardProps = {
  role: string;
  organization: string;
  date: string;
  description: string;
};

export default function ExperienceCard({
  role,
  organization,
  date,
  description,
}: ExperienceCardProps) {
  return (
    <article className="pixel-border rounded-2xl bg-[#fff8ec]/80 p-5">
      <div className="mb-4 flex items-start gap-4">
        <div className="rounded-xl bg-[#9caf88]/35 p-3 text-[#6f4e37]">
          <Briefcase size={20} />
        </div>

        <div>
          <h3 className="font-bold text-[#3f3028]">{role}</h3>
          <p className="text-sm font-semibold text-[#9a7658]">
            {organization}
          </p>
          <p className="mt-1 text-xs text-[#6f4e37]/80">{date}</p>
        </div>
      </div>

      <p className="text-sm leading-6 text-[#6f4e37]">
        {description}
      </p>
    </article>
  );
}