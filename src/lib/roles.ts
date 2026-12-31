const roles = ["recipient", "friend", "admin"] as const;

/** `recipient` is Layya, `friend` writes in the studio, and `admin` looks after the site. */
export type Role = (typeof roles)[number];

/** Reads the role from verified JWT claims. Users cannot edit `app_metadata`. */
export function roleFromClaims(claims: { app_metadata?: unknown } | undefined): Role | null {
  const metadata = claims?.app_metadata;
  if (typeof metadata !== "object" || metadata === null || !("role" in metadata)) return null;
  return roles.find((role) => role === metadata.role) ?? null;
}

const homes = { recipient: "/", friend: "/studio", admin: "/admin" } as const;

export const homeFor = (role: Role | null) => (role ? homes[role] : "/login");

export function canVisit(role: Role | null, pathname: string) {
  const isAdminPage = pathname === "/admin" || pathname.startsWith("/admin/");
  if (role === "admin") return isAdminPage;
  if (role === "recipient") return !isAdminPage && pathname !== "/login" && !pathname.startsWith("/studio");
  return pathname === homeFor(role);
}
