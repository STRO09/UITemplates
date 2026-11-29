"use client";

import { useRouter } from "next/navigation";

export default function ServerUnavailable() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Server Unavailable</h1>

      <p>We couldn't connect to our server. Please try again later.</p>

      <button
        onClick={() => router.back()}
        className="rounded-lg bg-primary px-5 py-2 text-white"
      >
        Go Back
      </button>
    </main>
  );
}
