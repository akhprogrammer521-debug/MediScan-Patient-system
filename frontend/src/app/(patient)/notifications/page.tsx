"use client";

import { useState } from "react";
import { Bell } from "lucide-react";

interface NotificationItem {
  id: string;
  title: string;
  time: string;
  type: "order" | "medicine" | "warning" | "ai";
  read: boolean;
}

const filters = [
  { id: "all", name: "كل الإشعارات" },
  { id: "unread", name: "غير المقروءة" },
  { id: "medicine", name: "إشعارات الأدوية" },
  { id: "order", name: "إشعارات الطلبات" },
  { id: "warning", name: "التحذيرات" },
];

export default function NotificationsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const [notifications] = useState<NotificationItem[]>([
    {
      id: "1",
      title: "تذكير: تناول دواء Amoxicillin",
      time: "منذ 5 دقائق",
      type: "medicine",
      read: false,
    },
    {
      id: "2",
      title: "تم قبول طلبك من صيدلية الشفاء",
      time: "منذ 2 ساعة",
      type: "order",
      read: true,
    },
    {
      id: "3",
      title: "تحذير: لا تجمع هذا الدواء مع Ibuprofen!",
      time: "منذ 6 ساعات",
      type: "warning",
      read: true,
    },
  ]);

  const filtered = notifications.filter((n) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "unread") return !n.read;
    return n.type === activeFilter;
  });

  return (
    <div dir="rtl" className="space-y-6">
      <header className="flex items-center gap-3">
        <Bell size={26} className="text-primary-600 dark:text-primary-300" />
        <div>
          <h1 className="text-2xl font-bold">الإشعارات</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            جميع التنبيهات المهمة المتعلقة بأدويتك وطلباتها.
          </p>
        </div>
      </header>

      {/* الفلاتر */}
      <div className="flex gap-2 overflow-auto pb-2">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            className={`
              px-3 py-1.5 rounded-xl border text-xs transition
              ${
                activeFilter === f.id
                  ? "bg-primary-600 text-white border-primary-600"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700"
              }
            `}
          >
            {f.name}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((n) => (
          <NotificationCard
            key={n.id}
            title={n.title}
            time={n.time}
            color={
              n.type === "medicine"
                ? "blue"
                : n.type === "order"
                ? "emerald"
                : "rose"
            }
          />
        ))}

        {filtered.length === 0 && (
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-10">
            لا يوجد إشعارات ضمن هذا القسم.
          </p>
        )}
      </div>
    </div>
  );
}

function NotificationCard({
  title,
  time,
  color,
}: {
  title: string;
  time: string;
  color: "blue" | "emerald" | "rose";
}) {
  const colorClass = {
    blue: "border-blue-300 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800",
    emerald:
      "border-emerald-300 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-800",
    rose: "border-rose-300 bg-rose-50 dark:bg-rose-950/20 dark:border-rose-800",
  }[color];

  return (
    <div className={`rounded-2xl p-4 border ${colorClass} shadow-sm`}>
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{time}</p>
    </div>
  );
}
