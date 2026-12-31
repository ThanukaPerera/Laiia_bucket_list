import { z } from "zod";

export const flowerChoices = [
  "Pink tulips",
  "White roses",
  "Daisies",
  "Baby’s breath",
  "Sunflowers",
  "Orchids",
] as const;
export const ribbons = ["Dusty rose", "Sage green", "Warm ivory"] as const;
export const MAX_STEMS = 12;

export const flowersSchema = z.partialRecord(
  z.enum(flowerChoices),
  z.number().int().min(0).max(MAX_STEMS),
);

export const surpriseSchema = z
  .object({
    id: z.uuid().nullable(),
    title: z.string().trim().max(140, "That title is a little long."),
    letter: z.string().trim().max(20000, "That letter is a little long."),
    signature: z.string().trim().max(80, "That name is a little long."),
    flowers: flowersSchema,
    ribbon: z.enum(ribbons),
    /** Colombo time, as typed: "2027-01-15T09:00", or "" when not chosen yet. */
    opensAt: z.union([z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/), z.literal("")]),
    status: z.enum(["draft", "scheduled"]),
  })
  .superRefine((value, context) => {
    if (value.status === "draft") return;
    const missing = [
      !value.title && "a title",
      !value.letter && "a letter",
      !value.signature && "your name",
      !value.opensAt && "a day to open it",
    ].filter((item) => item !== false);
    if (missing.length > 0) {
      context.addIssue({ code: "custom", message: `Before scheduling, add ${missing.join(", ")}.` });
    }
  });

export const surpriseIdSchema = z.uuid();

export type Flowers = z.infer<typeof flowersSchema>;
export type Ribbon = (typeof ribbons)[number];
export type SurpriseInput = z.infer<typeof surpriseSchema>;
export type Letter = {
  id: string;
  title: string;
  letter: string;
  signature: string;
  flowers: Flowers;
  ribbon: Ribbon;
};
export type OpenSurprise = Letter & { opened: boolean };
export type LockedSurprise = { id: string; opensAt: string };
export type StudioSurprise = Letter & {
  opensAt: string | null;
  state: "draft" | "scheduled" | "ready" | "opened";
  canEdit: boolean;
};
