import { Reveal } from "./Reveal";

export function SectionHeader({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="mt-4 font-display text-4xl md:text-5xl text-navy text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base md:text-lg leading-relaxed text-muted-foreground text-balance">
          {description}
        </p>
      )}
    </Reveal>
  );
}
