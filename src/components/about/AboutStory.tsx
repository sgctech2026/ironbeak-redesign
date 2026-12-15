import { FileText } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { DraftBadge } from "@/components/DraftBadge";
import { ABOUT } from "@/config/draft-content";

export function AboutStory() {
  return (
    <div className="w-full bg-[color:var(--ib-surface)]">
      <Section>
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <ImagePlaceholder label="[Larawan ng brand — idadagdag]" aspect="4/5" />
          </div>
          <div className="md:col-span-6">
            {ABOUT.storyDraft ? (
              <div
                className="rounded-[var(--ib-radius)] border border-dashed border-[color:var(--ib-border)] bg-[color:var(--ib-bg)] p-7 text-center"
              >
                <FileText size={32} className="mx-auto text-[color:var(--ib-muted)]" aria-hidden />
                <p className="mt-[14px] text-[16px] text-[color:var(--ib-muted)]">{ABOUT.story}</p>
                <div className="mt-3 flex justify-center">
                  <DraftBadge />
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-[16px] leading-[1.7] text-[color:var(--ib-text)] md:text-[18px]">
                {ABOUT.story.split("\n\n").map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}

export default AboutStory;