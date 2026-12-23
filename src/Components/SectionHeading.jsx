const SectionHeading = ({
  subtitle,
  title,
  description,
  align = "center",
  theme = "dark",
  className = "",
}) => {
  const isLeft = align === "left";
  const isLight = theme === "light";

  return (
    <div
      className={`
        w-full max-w-3xl
        ${isLeft ? "text-left" : "text-center mx-auto"}
        ${isLight ? "text-white" : "text-gray-900"}
        ${className}
      `}
    >
      {subtitle && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-amber-500">
          {subtitle}
        </p>
      )}

      <h2 className="mb-4 text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p
          className={`text-base leading-relaxed md:text-lg ${
            isLight ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
