const SectionHeading = ({
  subtitle,
  title,
  description,
  align = "center",
  theme = "dark",
  className = "",
  headingLevel = "h2",
}) => {
  const isLeft = align === "left";
  const isLight = theme === "light";
  const HeadingTag = headingLevel;

  return (
    <div
      className={`
        w-full max-w-3xl
        ${isLeft ? "text-left" : "text-center mx-auto"}
        ${isLight ? "text-white" : "text-brown"}
        ${className}
      `}
    >
      {subtitle && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-brand-orange">
          {subtitle}
        </p>
      )}

      <HeadingTag className="brand-serif mb-4 text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">
        {title}
      </HeadingTag>

      {description && (
        <p
          className={`text-base leading-relaxed md:text-lg ${
            isLight ? "text-gray-300" : "text-muted-brown"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
