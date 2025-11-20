export type Order = {
  id: string;
  namaPelanggan: string;
  menu: string;
  harga: number;
  status: "pending" | "completed";
  createdAt: string;
};