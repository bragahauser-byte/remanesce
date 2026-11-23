import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderView } from "@/components/checkout/order-view";

export const metadata: Metadata = { title: "Pedido recebido", robots: { index: false } };

export default function OrderPage() {
  return (
    <div className="px-[var(--pad)] pb-16 pt-[calc(var(--header-h)+2rem)] lg:pt-[calc(var(--header-h)+3rem)]">
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <OrderView />
      </Suspense>
    </div>
  );
}
