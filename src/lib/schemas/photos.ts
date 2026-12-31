import { z } from "zod";

export const MAX_PHOTOS = 12;

export const photoCountSchema = z.number().int().min(1).max(MAX_PHOTOS);

/** Paths look like "<user id>/<uuid>.jpg". Ownership is checked in the action and the database. */
export const photoChangesSchema = z.object({
  newPhotoPaths: z.array(z.string().regex(/^[0-9a-f-]{36}\/[0-9a-f-]{36}\.jpg$/)).max(MAX_PHOTOS),
  removedPhotoIds: z.array(z.uuid()).max(100),
});

export type PhotoChanges = z.infer<typeof photoChangesSchema>;
export type Photo = { id: string; url: string };
