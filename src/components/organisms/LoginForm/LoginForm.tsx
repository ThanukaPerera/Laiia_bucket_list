"use client";

import { ArrowRight } from "lucide-react";
import { useActionState } from "react";

import { signIn } from "@/lib/actions/auth";

import { InlineFeedback, JoyButton, JoyField, JoyInput } from "../../atoms";

export function LoginForm() {
  const [result, formAction, pending] = useActionState(signIn, { ok: false, message: "" });

  return (
    <form action={formAction}>
      <JoyField>
        Your PIN
        <JoyInput
          name="pin"
          type="password"
          autoComplete="current-password"
          autoCapitalize="characters"
          required
          className="tracking-[3px]"
        />
      </JoyField>
      <JoyButton type="submit" pending={pending} className="mt-2 w-full">
        Come on in <ArrowRight aria-hidden />
      </JoyButton>
      <div className="mt-3">
        <InlineFeedback result={result} />
      </div>
    </form>
  );
}
