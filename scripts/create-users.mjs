// Creates (or updates) the four accounts from the PINs in .env.local.
// Run it with: npm run create-users
// It is the only place that uses the Supabase secret key.
import { createClient } from "@supabase/supabase-js";

import { credentialsFromPin, normalizePin, PIN_PATTERN } from "../src/lib/pin-login.mjs";

const required = (name) => {
  const value = process.env[name];
  if (!value) {
    console.error(`Missing ${name}. Add it to .env.local (see .env.example).`);
    process.exit(1);
  }
  return value;
};

const people = [
  { person: "layya", role: "recipient" },
  { person: "tharundi", role: "friend" },
  { person: "kethmantha", role: "friend" },
  { person: "thanuka", role: "admin" },
].map((entry) => ({ ...entry, pin: normalizePin(required(`${entry.person.toUpperCase()}_PIN`)) }));

for (const { person, pin } of people) {
  if (!PIN_PATTERN.test(pin)) {
    console.error(`${person}'s PIN should be six digits and a letter.`);
    process.exit(1);
  }
}
if (new Set(people.map(({ pin }) => pin)).size < people.length) {
  console.error("Everyone needs a different PIN.");
  process.exit(1);
}

const secret = required("PIN_SECRET");
if (secret.length < 32) {
  console.error("PIN_SECRET should be at least 32 characters.");
  process.exit(1);
}
const supabase = createClient(required("NEXT_PUBLIC_SUPABASE_URL"), required("SUPABASE_SECRET_KEY"), {
  auth: { persistSession: false },
});

const { data, error } = await supabase.auth.admin.listUsers({ perPage: 1000 });
if (error) {
  console.error("Could not reach Supabase:", error.message);
  process.exit(1);
}

let failed = false;
for (const { person, role, pin } of people) {
  const attributes = {
    ...credentialsFromPin(pin, secret),
    email_confirm: true,
    app_metadata: { role, person },
  };
  // Matched by person, so changing a PIN keeps everything they have saved.
  const existing = data.users.find((user) => user.app_metadata.person === person);
  const result = existing
    ? await supabase.auth.admin.updateUserById(existing.id, attributes)
    : await supabase.auth.admin.createUser(attributes);
  if (result.error) {
    failed = true;
    console.error(`${person}: ${result.error.message}`);
  } else {
    console.log(`${person}: ${existing ? "updated" : "created"} (${role})`);
  }
}
process.exitCode = failed ? 1 : 0;
