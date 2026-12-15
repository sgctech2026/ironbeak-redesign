const TAGLINE_ITEMS = ["TAMANG SUKAT", "TAMANG ALAGA", "TAMANG KONDISYON"];

function TaglineSequence({ hidden = false }: { hidden?: boolean }) {
  return (
    <span className="ib-tag-seq" aria-hidden={hidden}>
      {TAGLINE_ITEMS.map((item) => (
        <span className="ib-tag-item" key={item}>
          <span className="ib-tag-text">{item}</span>
          <span className="ib-tag-dot" aria-hidden="true">
            •
          </span>
        </span>
      ))}
    </span>
  );
}

export function TaglineMarquee() {
  return (
    <section
      className="w-full overflow-hidden bg-[color:var(--ib-bg)] py-5 md:py-6"
      aria-label="Tamang sukat, tamang alaga, tamang kondisyon"
    >
      <div className="ib-tag-marquee w-full" role="presentation">
        <div className="ib-tag-track">
          <TaglineSequence />
          <TaglineSequence hidden />
        </div>
      </div>
    </section>
  );
}

export default TaglineMarquee;
