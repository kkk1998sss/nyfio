import { CheckoutForm } from "@/features/checkout/CheckoutForm";

export const metadata = {
  title: "Checkout | NYFIO",
  description: "Complete your order",
};

export default function CheckoutPage() {
  return (
    <section className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <CheckoutForm />
    </section>
  );
}