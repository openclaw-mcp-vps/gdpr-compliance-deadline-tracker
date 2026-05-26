import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Compliance Deadline Tracker — Never Miss a Data Deletion Deadline",
  description: "Track GDPR data deletion requests, automate compliance deadline reminders, and maintain audit trails. Built for EU-facing SaaS companies and agencies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="bda8330d-a809-48d2-8eef-5268fd1d9530"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
