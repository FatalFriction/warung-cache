import { getPendingOrders } from "@/lib/db";
import { OrderCard } from "@/components/OrderCard";
import { StatsCard } from "@/components/StatsCard";

export default async function OrdersPage() {
  const orders = await getPendingOrders();

  const totalPendapatan = orders
  .reduce((sum, o) => sum + Number(o.harga), 0);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">WarungKuy – Pesanan Masuk</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <StatsCard title="Total Pesanan Hari Ini" value={orders.length} />
          <StatsCard title="Pendapatan Hari Ini" value={`$ ${totalPendapatan.toLocaleString("US")}`} />
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-600">Semua pesanan sudah selesai! 🎉</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export const fetchCache = "force-no-store";
export const revalidate = 0;