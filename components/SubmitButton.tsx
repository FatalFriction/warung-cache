"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      className={`px-6 py-3 rounded-lg font-medium transition ${
        label === "Selesai"
          ? "bg-emerald-600 hover:bg-emerald-700 text-white"
          : "bg-red-600 hover:bg-red-700 text-white"
      } disabled:opacity-70`}
    >
      {pending ? "Loading…" : label}
    </button>
  );
}
