interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  background?: string;
}

export default function PageHero({
  title,
  subtitle,
  description,
  background = 'bg-gradient-to-br from-primary-navy to-deep-navy'
}: PageHeroProps) {
  return (
    <section className={`${background} text-white pt-32 pb-20`}>
      <div className="max-width-container container-padding">
        <div className="max-w-4xl">
          {subtitle && (
            <p className="text-electric-blue font-semibold mb-4 uppercase tracking-wide text-sm">
              {subtitle}
            </p>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            {title}
          </h1>
          {description && (
            <p className="text-xl text-gray-300 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
