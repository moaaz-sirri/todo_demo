import type { Metadata } from "next";
import type { ReactNode } from "react";

// Metadata is optional, but it is a normal part of App Router projects.
// Even though this project focuses on the backend, keeping the app structure
// complete makes the project easier to understand.
export const metadata: Metadata = {
  title: "Todo API Backend Tutorial",
  description: "A beginner-friendly Next.js backend project with Prisma and SQLite"
};

type RootLayoutProps = {
  children: ReactNode;
};

// The root layout wraps every page in the app.
// App Router requires a layout file at the app root.
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "Arial, sans-serif",
          maxWidth: "800px",
          margin: "0 auto",
          padding: "40px 20px",
          lineHeight: 1.6
        }}
      >
        {children}
      </body>
    </html>
  );
}

