"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Store, Search, ChevronLeft, Star } from "lucide-react";

interface PharmacyCard {
  id: string;
  name: string;
  rating: number;
  distanceKm: number;
  isOpen: boolean;
  address: string;
}

const PHARMACIES: PharmacyCard[] = [
  {
    id: "pharmacy-1",
    name: "صيدلية الشفاء",
    rating: 4.7,
    distanceKm: 0.8,
    isOpen: true,
    address: "شارع الملك، قرب المستشفى الوطني",
  },
  {
    id: "pharmacy-2",
    name: "صيدلية المدينة",
    rating: 4.4,
    distanceKm: 1.3,
    isOpen: true,
    address: "دوار المدينة، مقابل المول",
  },
  {
    id: "pharmacy-3",
    name: "صيدلية الهدى",
    rating: 4.1,
    distanceKm: 2.5,
    isOpen: false,
    address: "حي الهدى، جانب المسجد الكبير",
  },
];

export default function ByPharmacySearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const filteredPharmacies = useMemo(() => {
    if (!query.trim()) return PHARMACIES;
    const q = query.toLowerCase();
    return PHARMACIES.filter((p) => p.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 dark:bg-slate-900 px-4 py-6"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="h-9 w-9 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800"
              title="رجوع"
            >
              <ChevronLeft size={18} />
            </button>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                اختيار صيدلية
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                اختر صيدلية أولاً، ثم حدد الأدوية المتاحة لديك.
              </p>
            </div>
          </div>
        </header>

        {/* Search */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3">
          <label
            htmlFor="pharmacy-search"
            className="block text-xs font-medium text-slate-700 dark:text-slate-200"
          >
            بحث عن صيدلية
          </label>
          <div className="relative">
            <input
              id="pharmacy-search"
              title="بحث عن صيدلية"
              aria-label="بحث عن صيدلية"
              placeholder="اكتب اسم الصيدلية..."
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
          </div>
        </section>

        {/* List */}
        <section className="space-y-3">
          {filteredPharmacies.map((pharmacy) => (
            <button
              key={pharmacy.id}
              type="button"
              onClick={() =>
                router.push(`/orders/new/by-pharmacy/${pharmacy.id}`)
              }
              className="w-full text-right rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm hover:shadow-md hover:border-primary-400 dark:hover:border-primary-500 transition flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
                    <Store className="text-emerald-600 dark:text-emerald-300" size={18} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                      {pharmacy.name}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={12} />
                        على بعد {pharmacy.distanceKm.toFixed(1)} كم
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Star size={12} className="text-amber-400" />
                        {pharmacy.rating.toFixed(1)}
                      </span>
                    </p>
                  </div>
                </div>

                <span
                  className={`text-[11px] px-2 py-1 rounded-full ${
                    pharmacy.isOpen
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {pharmacy.isOpen ? "مفتوحة الآن" : "مغلقة حالياً"}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300">
                {pharmacy.address}
              </p>
            </button>
          ))}

          {filteredPharmacies.length === 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center mt-6">
              لا توجد صيدليات مطابقة لبحثك.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
