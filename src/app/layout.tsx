import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f6f8fc",
};

export const metadata: Metadata = {
  title: "Sai Kumar Darisetti — React.js & Next.js Developer",
  description:
    "Portfolio of Sai Kumar Darisetti, React.js & Next.js Developer in Hyderabad with 3+ years of experience building Faceify, enterprise ERP modules, and AI-assisted web applications.",
  keywords: [
    "Sai Kumar Darisetti",
    "React.js Developer",
    "Next.js Developer",
    "TypeScript",
    "Tailwind CSS",
    "Shadcn UI",
    "Frontend Developer Hyderabad",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full`}>
      <body className="daylight-canvas min-h-full flex flex-col text-foreground">
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
