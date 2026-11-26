type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange">
        {eyebrow}
      </span>

      <h2
        className={`mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl ${
          light ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-2xl leading-7 ${
            light ? "text-white/65" : "text-charcoal/65"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
