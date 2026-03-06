"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { orderService } from "@/services/orders";
import { formatPrice, formatDate } from "@/utils/format";
import { Button } from "@/components/ui/Button";

interface Order {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  items?: Array<{
    id: string;
    productId: string;
    quantity: number;
    price: number;
    product?: {
      name: string;
      imageUrl?: string | null;
    };
  }>;
}

interface OrdersListProps {
  userId: string;
}

export function OrdersList({ userId }: OrdersListProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderService
      .getOrders(userId)
      .then((data) => setOrders(data as Order[]))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Loading orders...</div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-muted-foreground mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>
        <h3 className="text-lg font-semibold mb-2">No orders yet</h3>
        <p className="text-muted-foreground mb-4">
          Start shopping to see your orders here.
        </p>
        <Link href="/products">
          <Button>Browse Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div
          key={order.id}
          className="rounded-lg border bg-card p-6 hover:shadow-md transition-shadow"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-semibold">Order #{order.id.slice(0, 8)}</h3>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                    order.status === "delivered"
                      ? "bg-green-100 text-green-800"
                      : order.status === "shipped"
                      ? "bg-blue-100 text-blue-800"
                      : order.status === "processing"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Placed on {formatDate(order.createdAt)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold">{formatPrice(order.total)}</p>
              <p className="text-sm text-muted-foreground">
                {order.items?.reduce((acc, item) => acc + item.quantity, 0) || 0} items
              </p>
            </div>
          </div>

          {order.items && order.items.length > 0 && (
            <div className="border-t pt-4 space-y-2">
              {order.items.slice(0, 3).map((item) => (
                <div key={item.id} className="flex items-center gap-3 text-sm">
                  {item.product?.imageUrl && (
                    <div className="relative h-10 w-10 rounded overflow-hidden bg-muted shrink-0">
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">
                      {item.product?.name || `Product ${item.productId}`}
                    </p>
                    <p className="text-muted-foreground">
                      Qty: {item.quantity} × {formatPrice(item.price)}
                    </p>
                  </div>
                </div>
              ))}
              {order.items.length > 3 && (
                <p className="text-sm text-muted-foreground pt-2">
                  +{order.items.length - 3} more items
                </p>
              )}
            </div>
          )}

          <div className="mt-4 pt-4 border-t flex gap-2">
            <Link href={`/orders/${order.id}`}>
              <Button variant="outline" size="sm">View Details</Button>
            </Link>
            {order.status === "pending" && (
              <Button variant="outline" size="sm">
                Cancel Order
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
