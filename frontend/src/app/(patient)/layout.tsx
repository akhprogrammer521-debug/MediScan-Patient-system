"use client";

import React from "react";
import { ToastProvider } from "@/components/ui/use-toast";
import PatientSidebar from "@/components/patient/PatientSidebar";
import PatientNavbar from "@/components/layout/PatientNavbar";

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
        <ToastProvider>
          <div className="flex min-h-screen">
            <PatientNavbar />
            {/* المحتوى */}
            <main className="flex-1 md:mr-64 p-4 md:p-8 mt-[64px]">
              {children}
            </main>

            {/* الـ Sidebar الثابت */}
            <PatientSidebar />
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
