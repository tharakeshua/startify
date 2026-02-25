type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, description, align = "left" }: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex max-w-3xl flex-col gap-3 ${alignClass}`}>
      {eyebrow ? <p className="text-xs font-semibold tracking-[0.2em] text-brand-accent">{eyebrow}</p> : null}
      <h2 className="text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl">{title}</h2>
      {description ? <p className="text-base leading-7 text-brand-muted">{description}</p> : null}
    </div>
  );
}
