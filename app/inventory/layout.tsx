import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | Smart Inventory",
  description: "The dashboard for the Smart Inventory system.",
};

export default function InventoryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {children}
    </>
  );
}
