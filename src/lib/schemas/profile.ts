import { z } from "zod";

export const DEFAULT_NAME = "Layya";
export const DEFAULT_NOTE = "There are still so many beautiful things waiting for me.";

export const profileSchema = z.object({
  displayName: z.string().trim().min(1, "Tell us what to call you.").max(40, "That name is a little long."),
  note: z.string().trim().max(2000, "That note is a little long."),
});

export type Profile = z.infer<typeof profileSchema>;
