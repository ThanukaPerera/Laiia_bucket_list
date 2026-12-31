import { ArrowRight, MoveUpRight } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type WorldCardProps = {
  href: string;
  title: string;
  description: React.ReactNode;
  label: string;
  icon: React.ReactNode;
  /** The picture area. */
  children: React.ReactNode;
  visualClassName?: string;
};

export function WorldCard({
  href,
  title,
  description,
  label,
  icon,
  children,
  visualClassName,
}: WorldCardProps) {
  return (
    <Link
      href={href}
      className="overflow-hidden rounded-[8px] border bg-card transition-[transform,box-shadow] duration-250 hover:-translate-y-[5px] hover:shadow-paper"
    >
      <div
        className={cn(
          "relative h-[235px] overflow-hidden bg-secondary tablet:h-[190px] desktop:h-[212px] wide:h-[235px]",
          visualClassName,
        )}
      >
        {children}
        <span
          aria-hidden
          className="absolute right-3.5 bottom-[13px] grid size-9 place-items-center rounded-full bg-background text-primary"
        >
          {icon}
        </span>
      </div>
      <div className="p-[23px] tablet:p-5 desktop:px-6 desktop:pt-[23px] desktop:pb-[21px]">
        <div className="flex items-center justify-between">
          <h3 className="text-[29px] leading-[1.5] tablet:text-2xl desktop:text-[27px]">{title}</h3>
          <ArrowRight aria-hidden className="size-[19px] text-primary" />
        </div>
        <p className="mt-2 mb-[19px] text-xs leading-[1.85] tablet:text-[11px]">{description}</p>
        <span className="flex items-center gap-[7px] text-[9px] tracking-[1.5px] text-primary tablet:text-[8px]">
          {label} <MoveUpRight aria-hidden className="size-3" />
        </span>
      </div>
    </Link>
  );
}
