import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Andrea Smith",
  description:
    "Get in touch with Andrea Smith to inquire about purchasing original artwork, prints, or commissions.",
  openGraph: {
    title: "Contact — Andrea Smith",
    description:
      "Get in touch with Andrea Smith to inquire about purchasing original artwork, prints, or commissions.",
    type: "website",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
