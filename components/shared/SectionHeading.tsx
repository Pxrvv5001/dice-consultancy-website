interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
  centered = false
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}`}>
      {subtitle && (
        <p className="text-primary-blue font-semibold mb-3 uppercase tracking-wide text-sm">
          {subtitle}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-navy mb-4">
        {title}
      </h2>
      {description && (
        <p className="text-lg text-text-grey leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
