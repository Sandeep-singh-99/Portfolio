import React from "react";
import Footer from "@/components/Footer";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div id="top" className="min-h-screen bg-transparent relative flex flex-col items-center">
      <main className="w-full max-w-3xl px-4 sm:px-6 lg:px-8 pt-24 pb-8 flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
