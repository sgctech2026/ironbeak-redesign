import { MessageCircle, Users } from "lucide-react";
import { MESSENGER_URL, TRIBE_GROUP_URL } from "@/config/official-pages";

/** Invite to the Iron Beak Sabungeros' Tribe Facebook group, with a message option for the main account. */
export function TribeInvite() {
  return (
    <div className="ib-sec w-full bg-[color:var(--ib-bg)]">
      <section className="mx-auto max-w-[1240px] px-5 pb-14 md:px-8 md:pb-20">
        <div className="relative overflow-hidden rounded-[24px] border border-[rgba(255,193,7,0.45)] bg-[linear-gradient(135deg,rgba(120,14,10,0.9)_0%,rgba(40,8,6,0.95)_60%,rgba(14,6,6,1)_100%)] px-5 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:px-10 md:py-10">
          <div className="relative flex flex-col items-center gap-6 text-center lg:flex-row lg:justify-between lg:text-left">
            <div className="flex flex-col items-center gap-4 lg:flex-row lg:gap-6">
              <span aria-hidden className="flex size-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#ffd84a] to-[#f5a300] text-black shadow-[0_0_24px_rgba(255,190,40,0.35)] md:size-[72px]">
                <Users size={32} strokeWidth={2.2} />
              </span>
              <div>
                <h2 className="text-[24px] font-black uppercase leading-[1.1] tracking-tight text-white md:text-[32px] lg:text-[36px]">
                  Sumali sa <span className="ib-text-gold whitespace-nowrap">Sabungeros' Tribe</span>
                </h2>
                <p className="mt-2 max-w-[560px] text-[15px] leading-[1.5] text-white/85 md:text-[17px]">
                  6.8k+ Ka-IBgan na nagpapalitan ng tips at kuwento sa aming Facebook group.
                </p>
              </div>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={TRIBE_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ib-cta-gold inline-flex min-h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-[15px] font-extrabold uppercase tracking-[0.04em] text-black transition-transform hover:-translate-y-px"
              >
                <Users size={20} strokeWidth={2.5} aria-hidden />
                Sumali sa Group
              </a>
              <a
                href={MESSENGER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-white/30 px-7 text-[15px] font-extrabold uppercase tracking-[0.04em] text-white transition-colors hover:border-[color:var(--ib-gold)] hover:text-[color:var(--ib-gold)]"
              >
                <MessageCircle size={20} strokeWidth={2.5} aria-hidden />
                I-message Kami
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default TribeInvite;
