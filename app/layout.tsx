import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PuzzleCraft – Create and Share Custom Puzzle Types",
  description: "Platform for puzzle creators to design, test, and monetize new puzzle formats with a built-in solving interface."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b15c4dc9-4044-4d73-be14-cfc36a8fa3a5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
