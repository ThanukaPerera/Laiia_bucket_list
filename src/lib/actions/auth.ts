"use server";

import { createHmac } from "node:crypto";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { credentialsFromPin, normalizePin, PIN_PATTERN } from "@/lib/pin-login.mjs";
import { homeFor, roleFromClaims } from "@/lib/roles";
import type { ActionResult } from "@/lib/schemas";
import { createClient } from "@/lib/supabase/server";

const pinSchema = z.string().transform(normalizePin).pipe(z.string().regex(PIN_PATTERN));
const wrongPin: ActionResult = { ok: false, message: "That PIN isn’t right. Please try again." };
const tooManyTries: ActionResult = {
  ok: false,
  message: "That’s a lot of tries. Please wait a little while, then try again.",
};
const unavailable: ActionResult = {
  ok: false,
  message: "We couldn’t sign you in just now. Please try again in a moment.",
};

export async function signIn(_previous: ActionResult, formData: FormData): Promise<ActionResult> {
  const parsed = pinSchema.safeParse(formData.get("pin"));
  if (!parsed.success) return wrongPin;

  const secret = process.env.PIN_SECRET;
  if (!secret) throw new Error("Set PIN_SECRET in .env.local (see .env.example).");

  const supabase = await createClient();
  const address = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const attempt = await supabase.rpc("allow_sign_in", {
    visitor_id: createHmac("sha256", secret).update(`visitor:${address}`).digest("hex"),
  });
  if (attempt.error) {
    console.error("Could not count a sign-in attempt", attempt.error);
    return unavailable;
  }
  if (!attempt.data) return tooManyTries;

  const { data, error } = await supabase.auth.signInWithPassword(credentialsFromPin(parsed.data, secret));
  if (error) {
    if (error.code === "invalid_credentials") return wrongPin;
    if (error.status === 429) return tooManyTries;
    console.error("Sign-in failed", error);
    return unavailable;
  }

  const role = roleFromClaims(data.user);
  if (!role) {
    await supabase.auth.signOut();
    return wrongPin;
  }
  redirect(homeFor(role));
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/login");
}
