"use client";

import { Bell } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

interface NotificationItem {
  id: string;
  title: string;
  time: string;
  type: "order" | "medicine" | "warning" | "ai";
  read: boolean;
}

export default function NavbarNotifications() {
  const [open, setOpen] = useState(false);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "1",
      title: "تذكير: تناول جرعة الدواء Paracetamol الآن",
      time: "منذ 10 دقائق",
      type: "medicine",
      read: false,
    },
    {
      id: "2",
      title: "تحذير: تداخل دوائي محتمل بين دوائين!",
      time: "منذ 1 ساعة",
      type: "warning",
      read: false,
    },
    {
      id: "3",
      title: "تم تجهيز طلبك من صيدلية السلام",
      time: "منذ 3 ساعات",
      type: "order",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  /** ▪ إغلاق الفقاعة عند النقر خارجها */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, read: true }))
    );
  };

  const getTypeColor = (type: NotificationItem["type"]) => {
    switch (type) {
      case "medicine":
        return "text-blue-600 dark:text-blue-300";
      case "order":
        return "text-emerald-600 dark:text-emerald-300";
      case "warning":
        return "text-rose-600 dark:text-rose-300";
      case "ai":
        return "text-purple-600 dark:text-purple-300";
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* زر الجرس */}
      <button
        onClick={() => {
          setOpen((p) => !p);
          markAllAsRead(); // ← يصبح كل شيء "مقروء" عند فتح القائمة
        }}
        className="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
        title="الإشعارات"
      >
        <Bell className="text-slate-700 dark:text-slate-200" size={22} />
        {unreadCount > 0 && (
          <span
            className="
            absolute -top-1 -right-1 
            bg-rose-600 text-white 
            text-[10px] font-bold 
            px-1.5 py-0.5 
            rounded-full
          "
          >
            {unreadCount}
          </span>
        )}
      </button>

      {/* الفقاعة */}
      {open && (
        <div
          className="
          absolute left-0 mt-2 w-72
          bg-white dark:bg-slate-900
          border border-slate-200 dark:border-slate-700
          rounded-2xl shadow-xl p-3
          z-50
        "
        >
          <p className="text-sm font-semibold mb-2 text-slate-800 dark:text-slate-100">
            الإشعارات
          </p>

          <div className="space-y-2 max-h-72 overflow-y-auto">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`
                  p-3 rounded-xl border transition
                  ${
                    n.read
                      ? "border-slate-200 dark:border-slate-700"
                      : "border-blue-300 dark:border-blue-700 bg-blue-50/60 dark:bg-blue-900/20"
                  }
                `}
              >
                <p
                  className={`text-sm font-medium ${getTypeColor(n.type)}`}
                >
                  {n.title}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {n.time}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/notifications"
            className="block text-center mt-3 text-xs text-primary-600 dark:text-primary-400 hover:underline"
          >
            عرض كل الإشعارات
          </Link>
        </div>
      )}
    </div>
  );
}
