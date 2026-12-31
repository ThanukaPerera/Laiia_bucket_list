import { SiteFooter, SiteHeader } from "@/components";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader audience="admin" />
      <main className="mx-auto max-w-[1120px] px-5 wide:max-w-[1200px]">{children}</main>
      <SiteFooter />
    </>
  );
}
