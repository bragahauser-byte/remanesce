import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/site-footer";
import { AccountView } from "@/components/shop/account-view";

export const metadata: Metadata = { title: "Conta" };

export default function AccountPage() {
  return (
    <>
      <div className="min-h-[70dvh] pb-16 pt-[calc(var(--header-h)+32px)] lg:pt-[calc(var(--header-h)+48px)]">
        <AccountView />
      </div>
      <SiteFooter />
    </>
  );
}
