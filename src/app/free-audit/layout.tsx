import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Website Audit",
  description:
    "Get a free check of your website's SEO and AI visibility. No commitment. Results within 48 hours.",
  alternates: {
    canonical: "https://jshaner.ventures/free-audit",
  },
};

export default function FreeAuditLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
