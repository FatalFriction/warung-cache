export async function fetcher<T = any>(url: string): Promise<T> {
  const res = await fetch(url, {
    next: { tags: ["orders"] },
  });
  if (!res.ok) throw new Error("Gagal Fetch");
  return res.json();
}
