import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Random Landing Page Generator",
  description:
    "A landing page for a startup that doesn't exist. Reroll the dice to get a new one.",
};

export default function RandomLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
