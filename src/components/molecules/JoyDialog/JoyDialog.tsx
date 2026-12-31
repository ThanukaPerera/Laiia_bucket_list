"use client";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

import { Eyebrow } from "../../atoms";

type JoyDialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  eyebrow?: string;
  /** A picture above the title. */
  media?: React.ReactNode;
  children: React.ReactNode;
};

export function JoyDialog({
  open,
  onClose,
  title,
  description,
  eyebrow,
  media,
  children,
}: JoyDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        // A stray tap outside shouldn't throw away something she was writing.
        onInteractOutside={(event) => event.preventDefault()}
        className="max-h-[90dvh] max-w-[calc(100%-30px)] grid-cols-[minmax(0,1fr)] gap-[15px] overflow-auto rounded-lg bg-background p-[25px] shadow-paper sm:max-w-[590px] tablet:gap-[18px] tablet:p-8"
      >
        {eyebrow && <Eyebrow className="pr-8 uppercase">{eyebrow}</Eyebrow>}
        {media}
        <DialogTitle className="pr-6 text-[29px] leading-[1.15] font-medium wrap-anywhere tablet:text-[32px]">
          {title}
        </DialogTitle>
        <DialogDescription>{description}</DialogDescription>
        {children}
      </DialogContent>
    </Dialog>
  );
}
