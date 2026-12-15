export function FaqHeader() {
  return (
    <div
      className="relative w-full"
      style={{
        background:
          "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(179,13,13,0.22), transparent 70%), var(--ib-bg)",
      }}
    >
      <div className="mx-auto max-w-[720px] px-5 pb-11 pt-12 text-center md:px-8 md:pb-14 md:pt-16">
        <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[color:var(--ib-gold)] md:text-[14px]">
          MADALAS ITANONG
        </p>
        <h1 className="mt-3 text-[30px] font-black uppercase leading-[1.05] tracking-tight text-[color:var(--ib-text)] md:text-[50px]">
          Mga Tanong at Sagot
        </h1>
        <p className="mx-auto mt-4 max-w-[560px] text-[16px] text-[color:var(--ib-muted)] md:text-[18px]">
          Kung wala rito ang tanong mo, message mo lang kami — sasagutin ka namin agad.
        </p>
      </div>
    </div>
  );
}

export default FaqHeader;