import { z } from "zod";

import { photoChangesSchema, type Photo } from "./photos";

export const collections = ["Our Little Adventures", "Everyday little joys"] as const;

export const memorySchema = photoChangesSchema.extend({
  id: z.uuid().nullable(),
  title: z.string().trim().min(1, "Give this memory a name.").max(140, "That name is a little long."),
  happenedOn: z.union([z.iso.date(), z.literal("")]),
  story: z.string().trim().max(10000, "That story is a little long."),
  collection: z.enum(collections),
});

export const memoryIdSchema = z.uuid();

export type Collection = (typeof collections)[number];
export type MemoryInput = z.infer<typeof memorySchema>;
export type Memory = {
  id: string;
  title: string;
  happenedOn: string | null;
  story: string;
  collection: Collection;
  photos: Photo[];
};
