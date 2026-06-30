type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-8">
      <p className="pixel-font mb-3 text-xs uppercase tracking-[0.25em] text-[#9a7658]">
        {eyebrow}
      </p>

      <h2 className="pixel-font text-2xl text-[#3f3028] md:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-[#6f4e37]">
          {description}
        </p>
      )}
    </div>
  );
}