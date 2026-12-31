import { Flower2, Heart } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-5 flex flex-col items-center gap-2 border-t px-5 pt-[30px] pb-7 text-primary tablet:mt-[30px]">
      <Flower2 aria-hidden strokeWidth={1.2} className="size-6" />
      <p className="font-serif text-[23px] text-foreground">A little world, made just for you.</p>
      <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
        With all our love, your girls <Heart aria-hidden className="size-3" />
      </span>
    </footer>
  );
}
