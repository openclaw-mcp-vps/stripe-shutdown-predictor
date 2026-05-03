import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Shutdown Predictor – Early Warning for Payment Account Risks",
  description: "Analyze your Stripe transaction patterns and get alerted before your account gets shut down. Risk scoring, dispute monitoring, and automated alerts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fe46296f-620e-48b4-a971-c42a27e22d58"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
