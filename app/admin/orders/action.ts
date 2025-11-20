"use server";
import { updateTag } from "next/cache";

const API_URL = "https://691d50a2d58e64bf0d35bbfc.mockapi.io/api/order/orders";

export async function tandaiSelesai(id: string) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "completed" }),
  });
  
  if (!res.ok) throw new Error("Gagal update");
  updateTag("orders");

}

export async function batalkanPesanan(id: string) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "pending" }),
  });

  if (!res.ok) throw new Error("Gagal batal");

  updateTag("orders");
}