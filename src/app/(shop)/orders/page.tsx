import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { OrdersList } from "@/features/orders/OrdersList";

export const metadata = {
  title: "My Orders | NYFIO",
  description: "View your order history",
};

export default async function OrdersPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold mb-2">My Orders</h1>
        <p className="text-muted-foreground">View and track your orders</p>
      </div>
      <OrdersList userId={session.user.id} />
    </section>
  );
}
