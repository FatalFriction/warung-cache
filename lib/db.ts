import { Order } from "@/types";

const API_URL = "https://691d50a2d58e64bf0d35bbfc.mockapi.io/api/order/orders";

export const getPendingOrders = async (): Promise<Order[]> => {
  const res = await fetch(API_URL, {
    next: { tags: ["orders"] },
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Gagal ambil data");

  const orders: Order[] = await res.json();
  return orders.filter((o) => o.status === "pending");
};