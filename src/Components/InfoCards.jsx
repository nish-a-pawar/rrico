function InfoCards({ number, title, description }) {
  return (
    <article className="min-h-52 rounded-2xl border border-[#4b281e]/10 bg-ivory p-6">
      <p className="brand-serif text-lg text-brand-gold">{number}</p>
      <h3 className="brand-serif mt-5 text-xl font-semibold text-brown">
        {title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-brown">
        {description}
      </p>
    </article>
  );
}

export default InfoCards;
