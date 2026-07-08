import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vishnu Variyamkandy — Senior Flutter Developer",
  description:
    "Senior Flutter Developer with 4+ years of experience shipping 10+ production mobile apps. Explore my projects, skills, and get in touch.",
  openGraph: {
    title: "Vishnu Variyamkandy — Senior Flutter Developer",
    description:
      "Senior Flutter Developer with 4+ years of experience shipping 10+ production mobile apps.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
