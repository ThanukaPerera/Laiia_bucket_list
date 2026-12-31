import { z } from "zod";

import { photoChangesSchema, type Photo } from "./photos";

export const categories = [
  "Self-love",
  "Friendship",
  "Little escapes",
  "Cozy moments",
  "In bloom",
  "Music & me",
] as const;

export const newAdventureSchema = z.object({
  title: z.string().trim().min(1, "Give your adventure a name.").max(140, "That name is a little long."),
  description: z.string().trim().max(1000, "That description is a little long."),
  category: z.enum(categories),
});

export const adventureEntrySchema = photoChangesSchema.extend({
  adventureId: z.number().int().positive(),
  reflection: z.string().max(10000, "That reflection is a little long."),
  completed: z.boolean(),
});

export const adventureIdSchema = z.number().int().positive();

export type Category = (typeof categories)[number];
export type NewAdventure = z.infer<typeof newAdventureSchema>;
export type AdventureEntry = z.infer<typeof adventureEntrySchema>;
export type Adventure = {
  id: number;
  number: number;
  title: string;
  description: string;
  category: Category;
  isCustom: boolean;
  completed: boolean;
  reflection: string;
  photos: Photo[];
};
