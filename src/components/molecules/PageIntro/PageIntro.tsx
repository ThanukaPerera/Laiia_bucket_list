import { Eyebrow } from "../../atoms";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: React.ReactNode;
};

export function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <div className="mb-7 flex flex-col items-start justify-between gap-5 tablet:flex-row tablet:items-center">
      <div>
        <Eyebrow className="text-[8px] tablet:text-[9px]">{eyebrow}</Eyebrow>
        <h1 className="my-3 text-[44px] leading-[1.04] tablet:text-[53px]">{title}</h1>
        <p className="text-xs tablet:text-[13px]">{description}</p>
      </div>
      {children}
    </div>
  );
}
