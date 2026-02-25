import "./globals.css";
import type { ReactNode } from "react";
import CosmicBadge from "@/components/CosmicBadge";

export const metadata = {
  title: "Resume Screening & Scoring Tool",
  description: "Score resumes against job roles with weighted skill matching."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG || "unknown";

  return (
    <html lang="en">
      <head>
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js"></script>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-slate-50 text-slate-900 font-sans">
        {children}
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  );
}