"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Pill, Store, Search, ChevronLeft } from "lucide-react";
import Button from "@/components/ui/button";

interface PageProps {
  params: { pharmacyId: string };
}

interface PharmacyInfo {
  name: string;
  address: string;
}

interface PharmacyDrug {
  id: string;
  name: string;
  strength: string;
  form: string;
  price: string;
  inStock: boolean;
}

const PHARMACY_INFO: Record<string, PharmacyInfo> = {
  "pharmacy-1": {
    name: "صيدلية الشفاء",
    address: "شارع الملك، قرب المستشفى الوطني",
  },
  "pharmacy-2": {
    name: "صيدلية المدينة",
    address: "دوار المدينة، مقابل المول",
  },
  "pharmacy-3": {
    name: "صيدلية الهدى",
    address: "حي الهدى، جانب المسجد الكبير",
  },
};

const PHARMACY_DRUGS: PharmacyDrug[] = [
  {
    id: "paracetamol-500",
    name: "Paracetamol",
    strength: "500mg",
    form: "أقراص",
    price: "12.00 ريال",
    inStock: true,
  },
  {
    id: "ibuprofen-400",
    name: "Ibuprofen",
    strength: "400mg",
    form: "أقراص",
    price: "18.00 ريال",
    inStock: true,
  },
  {
    id: "cetirizine-10",
    name: "Cetirizine",
    strength: "10mg",
    form: "أقراص",
    price: "9.50 ريال",
    inStock: false,
  },
];

export default function PharmacyDrugsPage({ params }: PageProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedDrugId, setSelectedDrugId] = useState<string | null>(null);

  const pharmacy = useMemo(
    () =>
      PHARMACY_INFO[params.pharmacyId] ?? {
        name: "صيدلية غير معروفة",
        address: "",
      },
    [params.pharmacyId],
  );

  const filteredDrugs = useMemo(() => {
    if (!query.trim()) return PHARMACY_DRUGS;
    const q = query.toLowerCase();
    return PHARMACY_DRUGS.filter((d) =>
      d.name.toLowerCase().includes(q),
    );
  }, [query]);

  const selectedDrug = useMemo(
    () => PHARMACY_DRUGS.find((d) => d.id === selectedDrugId) || null,
    [selectedDrugId],
  );

  const handleContinue = () => {
    if (!selectedDrug) return;
    router.push("/orders/new/confirm");
  };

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
                أدوية {pharmacy.name}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                اختر الدواء الذي تريد طلبه من هذه الصيدلية.
              </p>
            </div>
          </div>
        </header>

        {/* Pharmacy summary */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex items-center gap-3">
          <span className="h-10 w-10 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
            <Store className="text-emerald-600 dark:text-emerald-300" size={20} />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              {pharmacy.name}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {pharmacy.address}
            </p>
          </div>
        </section>

        {/* Search */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-3">
          <label
            htmlFor="drug-search-pharmacy"
            className="block text-xs font-medium text-slate-700 dark:text-slate-200"
          >
            بحث عن دواء في هذه الصيدلية
          </label>
          <div className="relative">
            <input
              id="drug-search-pharmacy"
              title="بحث عن دواء"
              aria-label="بحث عن دواء"
              placeholder="اكتب اسم الدواء..."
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

        {/* Drugs list */}
        <section className="space-y-3">
          {filteredDrugs.map((drug) => {
            const isSelected = selectedDrugId === drug.id;
            return (
              <button
                key={drug.id}
                type="button"
                disabled={!drug.inStock}
                onClick={() => setSelectedDrugId(drug.id)}
                className={`w-full text-right rounded-3xl border p-4 shadow-sm flex flex-col gap-2 transition ${
                  isSelected
                    ? "border-primary-500 bg-primary-50/70 dark:bg-primary-900/20"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-primary-400 dark:hover:border-primary-500"
                } ${!drug.inStock ? "opacity-60 cursor-not-allowed" : ""}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                      <Pill className="text-blue-600 dark:text-blue-300" size={18} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                        {drug.name}{" "}
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {drug.strength}
                        </span>
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        الشكل الصيدلاني: {drug.form}
                      </p>
                    </div>
                  </div>

                  <div className="text-right text-xs">
                    <p className="font-semibold text-slate-900 dark:text-slate-50">
                      {drug.price}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {drug.inStock ? "متوفر" : "غير متوفر حالياً"}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}

          {filteredDrugs.length === 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center mt-6">
              لا توجد أدوية مطابقة لبحثك في هذه الصيدلية.
            </p>
          )}
        </section>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            رجوع
          </button>
          <Button
            type="button"
            className="px-6 py-2 text-sm"
            onClick={handleContinue}
            disabled={!selectedDrug}
          >
            متابعة لتأكيد الطلب
          </Button>
        </div>
      </div>
    </div>
  );
}
