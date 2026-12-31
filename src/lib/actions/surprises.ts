"use server";

import { revalidatePath } from "next/cache";

import { requireRole } from "@/lib/auth";
import { surpriseIdSchema, surpriseSchema, type ActionResult, type SurpriseInput } from "@/lib/schemas";
import { colomboInputToIso, formatColomboDateTime } from "@/lib/time";

import { failure, invalid, success } from "./helpers";

function refreshStudios() {
  revalidatePath("/studio");
  revalidatePath("/admin/studio");
}

export async function saveSurprise(input: SurpriseInput): Promise<ActionResult> {
  const { supabase } = await requireRole("friend", "admin");
  const parsed = surpriseSchema.safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { id, opensAt, ...values } = parsed.data;

  const opensAtIso = opensAt ? colomboInputToIso(opensAt) : null;
  if (opensAt && !opensAtIso) return { ok: false, message: "That date isn’t quite right." };
  if (values.status === "scheduled" && opensAtIso && Date.parse(opensAtIso) <= Date.now()) {
    return { ok: false, message: "Choose a day and time that’s still to come, in Sri Lankan time." };
  }

  const row = { ...values, opens_at: opensAtIso };
  const { data, error } = id
    ? await supabase.from("surprises").update(row).eq("id", id).select("id")
    : await supabase.from("surprises").insert(row).select("id");
  if (error) return failure("Could not save a surprise", error);
  if (data.length === 0) {
    return { ok: false, message: "This surprise has already opened, so it can’t be changed." };
  }

  refreshStudios();
  return success(
    values.status === "scheduled" && opensAtIso
      ? `Your surprise will open on ${formatColomboDateTime(opensAtIso)}, Sri Lankan time.`
      : "Your draft is saved.",
  );
}

export async function deleteSurprise(id: string): Promise<ActionResult> {
  const { supabase } = await requireRole("friend", "admin");
  const parsed = surpriseIdSchema.safeParse(id);
  if (!parsed.success) return invalid(parsed.error);

  const { data, error } = await supabase.from("surprises").delete().eq("id", parsed.data).select("id");
  if (error) return failure("Could not delete a surprise", error);
  if (data.length === 0) {
    return { ok: false, message: "This surprise has already opened, so it can’t be deleted." };
  }
  refreshStudios();
  return success("That surprise has been deleted.");
}

export async function openSurprise(id: string): Promise<ActionResult> {
  const { supabase } = await requireRole("recipient");
  const parsed = surpriseIdSchema.safeParse(id);
  if (!parsed.success) return invalid(parsed.error);

  const { error } = await supabase.rpc("open_surprise", { surprise_id: parsed.data });
  if (error) return failure("Could not mark a surprise as opened", error);
  revalidatePath("/flowers");
  return success("Opened with love.");
}
