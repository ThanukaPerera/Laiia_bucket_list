# Layya's Little Joys

A private little website for Layya, with a studio where her two friends write letters and make bouquets for her. Built with Next.js, Tailwind CSS, shadcn/ui and Supabase.

## Who can do what

Everyone signs in with their own PIN: six digits and a letter.

| Page | Layya | Tharundi and Kethmantha | Thanuka (admin) |
| --- | --- | --- | --- |
| Home, adventures, flowers, memories, profile | Yes | No | Can read them all at `/admin`, but not change them |
| Studio | No | Yes | Yes, at `/admin/studio` |

- Reflections, photographs, memories and the profile note can be read only by Layya and the admin. The site tells her so.
- Until a surprise opens, Layya can see only that it exists, and its date.
- Both friends can read every letter. Only its writer or the admin can change it, and only until it opens.
- After 10 tries in 15 minutes, a visitor has to wait before trying another PIN.

The database enforces these rules (`supabase/migrations`). Anyone with access to the Supabase dashboard can still see everything there.

## Set it up

1. Create a project at [supabase.com](https://supabase.com).
2. Copy `.env.example` to `.env.local` and fill it in.
3. Create the tables, rules and photo storage. Either paste the file in `supabase/migrations` into the dashboard's SQL Editor and run it once, or run:

   ```bash
   npx supabase login
   npx supabase link
   npx supabase db push
   ```

4. In the dashboard, under Authentication > Sign In / Providers, turn off "Allow new users to sign up". Leave the Email provider on: the PINs use it behind the scenes.
5. Create the four accounts. Run this again whenever you change a PIN; nobody loses what they have saved:

   ```bash
   npm run create-users
   ```

6. Start the site with `npm run dev` and open http://localhost:3000.

When you host the site, add the two `NEXT_PUBLIC_` variables and `PIN_SECRET` there. Never add `SUPABASE_SECRET_KEY` or the PINs.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site locally |
| `npm run build` | Checks that it builds for production |
| `npm run lint` | Checks code style |
| `npx tsc --noEmit` | Checks types |

## Changing the database

This needs Docker. Add a new file with `npx supabase migration new <name>`, try it on a local copy with `npx supabase start` and `npx supabase db reset`, then update the types:

```bash
npx supabase gen types typescript --local > src/lib/supabase/database.types.ts
```
