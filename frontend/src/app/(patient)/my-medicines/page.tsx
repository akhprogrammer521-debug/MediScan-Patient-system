"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button";
import { Pill, CheckCircle2, Clock } from "lucide-react";

type MedicineStatus = "active" | "paused" | "stopped";

interface Medicine {
  id: string;
  name: string;
  status: MedicineStatus;
  dosage: string;
  timesPerDay: number;
  nextDoseTime?: string;
  notes?: string;
  lastTakenAt?: string;
}

const MOCK_MEDICINES: Medicine[] = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    status: "active",
    dosage: "قرص واحد بعد الطعام",
    timesPerDay: 3,
    nextDoseTime: "14:30",
    notes: "يُفضّل مع كوب ماء كبير.",
  },
  {
    id: "2",
    name: "Paracetamol 50mg",
    status: "active",
    dosage: "نصف قرص صباحاً",
    timesPerDay: 1,
    nextDoseTime: "08:00",
    notes: "يُفضّل مع كوب ماء كبير.",
  },
  {
    id: "3",
    name: "Vitamin D 1000 IU",
    status: "paused",
    dosage: "كبسولة مرة أسبوعياً",
    timesPerDay: 1,
    notes: "موقوف مؤقتاً حتى مراجعة الطبيب.",
  },
  {
    id: "4",
    name: "Ibuprofen 400mg",
    status: "stopped",
    dosage: "عند اللزوم، لا يزيد عن 3 مرات في اليوم",
    timesPerDay: 3,
    notes: "تم إيقافه بسبب الحساسية.",
  },
];

export default function MyMedicinesPage() {
  const router = useRouter();

  /** 🔍 البحث */
  const [search, setSearch] = useState("");

  /** 🧪 الفلتر */
  const [statusFilter, setStatusFilter] = useState<MedicineStatus | "all">(
    "active"
  );

  const [medicines, setMedicines] = useState<Medicine[]>(MOCK_MEDICINES);

  /** دمج البحث + الفلترة */
  const filtered = useMemo(() => {
    return medicines.filter((m) => {
      const matchesFilter =
        statusFilter === "all" ? true : m.status === statusFilter;

      const matchesSearch = m.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [medicines, statusFilter, search]);

  const handleMarkTaken = (id: string) => {
    setMedicines((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, lastTakenAt: new Date().toISOString() } : m
      )
    );
  };

  const getStatusLabel = (status: MedicineStatus) => {
    switch (status) {
      case "active":
        return "دواء نشط";
      case "paused":
        return "موقوف مؤقتاً";
      case "stopped":
        return "موقوف نهائياً";
      default:
        return "";
    }
  };

  const getStatusColor = (status: MedicineStatus) => {
    if (status === "active")
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (status === "paused")
      return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-rose-50 text-rose-700 border-rose-200";
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 dark:bg-slate-900 px-4 py-4 md:py-6"
    >
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              الأدوية الخاصة بي
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              هنا يمكنك إدارة جميع أدويتك، حالتها، وجدولة الجرعات اليومية.
            </p>
          </div>

          <Button
            className="px-5 py-2.5 text-sm"
            onClick={() => router.push("/my-medicines/add")}
          >
            + إضافة دواء جديد
          </Button>
        </header>

        {/* 🔍 محرك البحث */}
        <div className="flex justify-center w-full mb-3">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث عن دواء…"
              className="w-full rounded-2xl px-4 py-2 text-sm border border-slate-300 dark:border-slate-700
                 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100
                 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />

            {/* أيقونة البحث */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z"
              />
            </svg>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 text-sm">
          <FilterChip
            label="الأدوية النشطة"
            active={statusFilter === "active"}
            onClick={() => setStatusFilter("active")}
          />
          <FilterChip
            label="موقوفة مؤقتاً"
            active={statusFilter === "paused"}
            onClick={() => setStatusFilter("paused")}
          />
          <FilterChip
            label="موقوفة نهائياً"
            active={statusFilter === "stopped"}
            onClick={() => setStatusFilter("stopped")}
          />
          <FilterChip
            label="كل الأدوية"
            active={statusFilter === "all"}
            onClick={() => setStatusFilter("all")}
          />
        </div>

        {/* List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((med) => (
            <div
              key={med.id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-4 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 rounded-2xl bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center">
                    <Pill className="text-blue-600 dark:text-blue-300" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                      {med.name}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {med.dosage}
                    </p>
                  </div>
                </div>

                <span
                  className={`text-[11px] px-2.5 py-1 rounded-full border ${getStatusColor(
                    med.status
                  )}`}
                >
                  {getStatusLabel(med.status)}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Clock size={14} />
                  <span>
                    مرات الاستخدام:{" "}
                    <strong className="font-semibold">
                      {med.timesPerDay} × يومياً
                    </strong>
                  </span>
                </div>
                {med.nextDoseTime && (
                  <span className="text-[11px]">
                    الجرعة القادمة:{" "}
                    <strong className="font-semibold">
                      {med.nextDoseTime}
                    </strong>
                  </span>
                )}
              </div>

              {med.notes && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {med.notes}
                </p>
              )}

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleMarkTaken(med.id)}
                  className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl border border-emerald-300 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 transition"
                >
                  <CheckCircle2 size={14} />
                  تم تناول الجرعة
                </button>

                <button
                  type="button"
                  onClick={() => router.push(`/my-medicines/${med.id}`)}
                  className="text-xs text-primary-600 dark:text-primary-400 hover:underline"
                >
                  عرض التفاصيل
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full text-center text-sm text-slate-500 dark:text-slate-400 py-10">
              لا توجد أدوية مطابقة لهذا الفلتر حالياً.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full border text-xs md:text-sm transition ${
        active
          ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-200"
          : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
      }`}
    >
      {label}
    </button>
  );
}
