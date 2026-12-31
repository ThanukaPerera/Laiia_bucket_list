import "server-only";

import { requireRole } from "@/lib/auth";
import {
  flowersSchema,
  type LockedSurprise,
  type OpenSurprise,
  type Ribbon,
  type StudioSurprise,
} from "@/lib/schemas";

/** What Layya sees: full letters once they open, and only the date before then. */
export async function getFlowerCollection(): Promise<{
  open: OpenSurprise[];
  locked: LockedSurprise[];
}> {
  const { supabase } = await requireRole("recipient");
  const [open, locked] = await Promise.all([
    supabase
      .from("surprises")
      .select("id, title, letter, signature, flowers, ribbon, opened_at")
      .order("opens_at", { ascending: false }),
    supabase.rpc("upcoming_surprises"),
  ]);
  if (open.error) throw open.error;
  if (locked.error) throw locked.error;

  return {
    open: open.data.map(({ opened_at, ...row }) => ({
      ...row,
      flowers: flowersSchema.parse(row.flowers),
      ribbon: row.ribbon as Ribbon,
      opened: opened_at !== null,
    })),
    locked: locked.data.map((row) => ({ id: row.id, opensAt: row.opens_at })),
  };
}

/** What the studio shows: every draft and surprise, editable by its author or the admin. */
export async function getStudioSurprises(): Promise<StudioSurprise[]> {
  const { supabase, userId, role } = await requireRole("friend", "admin");
  const { data, error } = await supabase
    .from("surprises")
    .select("id, author_id, title, letter, signature, flowers, ribbon, status, opens_at, opened_at")
    .order("created_at", { ascending: false });
  if (error) throw error;

  const now = Date.now();
  return data.map((row) => {
    const isOut = row.status === "scheduled" && row.opens_at !== null && Date.parse(row.opens_at) <= now;
    const state = row.opened_at ? "opened" : isOut ? "ready" : row.status === "scheduled" ? "scheduled" : "draft";
    return {
      id: row.id,
      title: row.title,
      letter: row.letter,
      signature: row.signature,
      flowers: flowersSchema.parse(row.flowers),
      ribbon: row.ribbon as Ribbon,
      opensAt: row.opens_at,
      state,
      canEdit: (role === "admin" || row.author_id === userId) && !isOut,
    };
  });
}
