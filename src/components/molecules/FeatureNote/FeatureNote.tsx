import { Sparkles } from "lucide-react";

export function FeatureNote({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-[23px] mb-[30px] flex items-start gap-[9px] rounded-[7px] border bg-sage-light p-3.5 tablet:gap-[11px] tablet:px-[18px] tablet:py-[15px]">
      <Sparkles aria-hidden className="mt-[3px] size-[17px] shrink-0 text-sage" />
      <p className="text-[10px] leading-[1.8] tablet:text-[11px]">
        <strong className="font-medium text-foreground">{title}</strong> {children}
      </p>
    </div>
  );
}
