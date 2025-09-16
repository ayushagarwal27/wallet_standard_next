"use client"; // Required - marks this as a Client Component

import { createSolanaClient } from "gill";
import { SolanaProvider } from "@gillsdk/react";

const client = createSolanaClient({
  urlOrMoniker: "devnet",
});

export function SolanaProviderClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SolanaProvider client={client}>{children}</SolanaProvider>;
}
