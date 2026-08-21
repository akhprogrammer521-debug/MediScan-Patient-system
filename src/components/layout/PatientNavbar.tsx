"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Sun, Moon, User, LogOut } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";

import NavbarNotifications from "@/components/patient/NavbarNotifications";


export default function PatientNavbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { setOpen } = useSidebar();





  // تبديل الثيم
  const toggleTheme = () => {
    const html = document.documentElement;
    html.classList.toggle("dark");
    setDarkMode(!darkMode);



  };
  const menuRef = useRef<HTMLDivElement>(null);

  // إغلاق القائمة عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);




  return (
    <header
      dir="rtl"
      className="
        w-full fixed top-0 right-0 z-40
        bg-white/90 dark:bg-slate-900/90
        backdrop-blur border-b
        border-slate-200 dark:border-slate-800
        px-4 md:px-8 py-3
        flex items-center justify-between
      "
    >



      {/* زر القائمة (الموبايل فقط) */}
      <Button
        onClick={() => setOpen(true)}
        className={`
          md:hidden mr-2 h-11 w-11 flex items-center justify-center rounded-xl
          shadow-sm active:scale-95 transition border
          
        `}
      >
        <Menu size={24} className="text-slate-700 dark:text-slate-200" />
      </Button>
      <Link href="/">
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png" // ضع صورة اللوغو هنا
            alt="logo"
            width={35}
            height={35}
            className="rounded-lg"
          />

          <span className="text-lg font-bold text-slate-800 dark:text-slate-100">
            mediScan
          </span>

        </div>
      </Link>
      {/* ------------------ Left Section: Actions ------------------ */}
      <div className="flex items-center gap-4">

        {/* 🔔 Notifications */}
        <NavbarNotifications />

        {/* 🌗 Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          {darkMode ? (
            <Sun size={22} className="text-yellow-400" />
          ) : (
            <Moon size={22} className="text-slate-700 dark:text-slate-200" />
          )}
        </button>

        {/* 👤 User Menu */}
        <div className="relative" ref={menuRef}>
          <Button
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              p-1 rounded-full bg-primary-600 dark:bg-slate-700
              w-10 h-10 flex items-center justify-center
            "
          >
            <User size={24} />
          </Button>

          {menuOpen && (
            <div
              className="
                absolute top-12 left-0 w-40
                bg-white dark:bg-slate-900
                rounded-2xl shadow-xl border
                border-slate-200 dark:border-slate-700
                py-2 text-sm
              "
            >
              <Link
                href="/profile"
                className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                الملف الشخصي
              </Link>

              <Link
                href="/settings"
                className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                الإعدادات
              </Link>
              <Link href="/auth/login">
                <button
                  className="
                  w-full text-right px-4 py-2
                  text-red-500 hover:bg-red-50
                  dark:hover:bg-red-900/30
                  flex items-center gap-2
                "
                >

                  <LogOut size={18} />
                  تسجيل الخروج
                </button>
              </Link>
            </div>
          )}

        </div>
      </div>
    </header>
  );
}
