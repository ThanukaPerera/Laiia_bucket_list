import { Eyebrow } from "../../atoms";

type SectionHeadingProps = { eyebrow?: string; title: string; children?: React.ReactNode };

export function SectionHeading({ eyebrow, title, children }: SectionHeadingProps) {
  return (
    <div className="mb-[23px] flex flex-col items-start justify-between gap-[7px] tablet:flex-row tablet:items-center tablet:gap-5">
      <div>
        {eyebrow && (
          <Eyebrow className="mb-[7px] text-[8px] tracking-[1.5px] tablet:text-[9px] tablet:tracking-[2px]">
            {eyebrow}
          </Eyebrow>
        )}
        <h2 className="text-[30px] leading-[1.15] tablet:text-[32px]">{title}</h2>
      </div>
      {children}
    </div>
  );
}
