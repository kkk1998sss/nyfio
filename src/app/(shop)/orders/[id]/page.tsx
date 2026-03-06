import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { OrderDetails } from "@/features/orders/OrderDetails";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return {
    title: `Order ${id.slice(0, 8)} | NYFIO`,
  };
}

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  const { id } = await params;

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <section className="container mx-auto px-4 py-8">
      <OrderDetails orderId={id} userId={session.user.id} />
    </section>
  );
}
