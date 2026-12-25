import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vault",
  description:
    "Scripts, AI tools, and GovCon resources planned for the JShaner Ventures library. Coming soon.",
  alternates: {
    canonical: "https://jshaner.ventures/vault",
  },
};

export default function VaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
