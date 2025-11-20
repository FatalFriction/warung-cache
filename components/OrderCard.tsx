import { tandaiSelesai, batalkanPesanan } from "@/app/admin/orders/action";
import { Order } from "@/types";
import { SubmitButton } from "./SubmitButton";

export async function OrderCard({ order }: { order: Order }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex justify-between items-center hover:shadow-md transition-shadow">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">{order.namaPelanggan}</h3>
        <p className="text-gray-600">{order.menu}</p>
        <p className="text-xl font-bold text-green-600 mt-1">
          $ {order.harga.toLocaleString("US")}
        </p>
      </div>

      <div className="flex gap-3">
        <form action={tandaiSelesai.bind(null, order.id)}>
          <SubmitButton label="Selesai" />
        </form>

        <form action={batalkanPesanan.bind(null, order.id)}>
          <SubmitButton label="Batalkan" />
        </form>
      </div>
    </div>
  );
}
