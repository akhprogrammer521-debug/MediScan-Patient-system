"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Store, Clock, ChevronLeft, Pill } from "lucide-react";
import Button from "@/components/ui/button";

interface PageProps {
  params: { drugId: string };
}

interface PharmacyOption {
  id: string;
  name: string;
  distanceKm: number;
  eta: string;
  price: string;
  inStock: boolean;
}

const DRUG_INFO = {
  "paracetamol-500": {
    name: "Paracetamol 500mg",
    desc: "مسكن وخافض للحرارة",
  },
  "amoxicillin-500": {
    name: "Amoxicillin 500mg",
    desc: "مضاد حيوي واسع الطيف",
  },
  "metformin-850": {
    name: "Metformin 850mg",
    desc: "لعلاج السكري من النوع الثاني",
  },
  "atorvastatin-20": {
    name: "Atorvastatin 20mg",
    desc: "لتخفيض الكوليسترول",
  },
} as const;

const PHARMACIES: PharmacyOption[] = [
  {
    id: "pharmacy-1",
    name: "صيدلية الشفاء",
    distanceKm: 0.8,
    eta: "20-30 دقيقة",
    price: "15.00 ريال",
    inStock: true,
  },
  {
    id: "pharmacy-2",
    name: "صيدلية المدينة",
    distanceKm: 1.5,
    eta: "30-45 دقيقة",
    price: "14.50 ريال",
    inStock: true,
  },
  {
    id: "pharmacy-3",
    name: "صيدلية الهدى",
    distanceKm: 3.2,
    eta: "45-60 دقيقة",
    price: "13.80 ريال",
    inStock: false,
  },
];

export default function ByDrugPharmacySelectionPage({ params }: PageProps) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const drug = useMemo(() => {
    return DRUG_INFO[params.drugId as keyof typeof DRUG_INFO] ?? {
      name: "دواء غير معروف",
      desc: "",
    };
  }, [params.drugId]);

  const selectedPharmacy = useMemo(
    () => PHARMACIES.find((p) => p.id === selectedId) || null,
    [selectedId],
  );

  const handleContinue = () => {
    if (!selectedPharmacy) return;
    // لاحقاً: تمرير البيانات أو استدعاء API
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
                اختيار صيدلية للدواء
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                اختر الصيدلية الأنسب لطلب{" "}
                <span className="font-semibold">{drug.name}</span>.
              </p>
            </div>
          </div>
        </header>

        {/* Drug summary */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-10 w-10 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
              <Pill className="text-blue-600 dark:text-blue-300" size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                {drug.name}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {drug.desc}
              </p>
            </div>
          </div>
        </section>

        {/* Pharmacies list */}
        <section className="space-y-3">
          {PHARMACIES.map((pharmacy) => {
            const isSelected = selectedId === pharmacy.id;
            return (
              <button
                key={pharmacy.id}
                type="button"
                disabled={!pharmacy.inStock}
                onClick={() => setSelectedId(pharmacy.id)}
                className={`w-full text-right rounded-3xl border p-4 shadow-sm flex flex-col gap-2 transition ${isSelected
                    ? "border-primary-500 bg-primary-50/70 dark:bg-primary-900/20"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-primary-400 dark:hover:border-primary-500"
                  } ${!pharmacy.inStock ? "opacity-60 cursor-not-allowed" : ""}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                      <Store
                        className="text-slate-700 dark:text-slate-200"
                        size={18}
                      />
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
                          <Clock size={12} />
                          {pharmacy.eta}
                        </span>
                      </p>
                    </div>
                  </div>
                  {/* زر عرض على الخريطة */}
                 <button
  type="button"
  onClick={() => router.push(`/orders/map/${params.drugId}/${pharmacy.id}`)}
  className="px-3 py-1 text-[11px] rounded-xl border border-primary-500 text-primary-600 
    dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/40 transition"
>
  عرض على الخريطة
</button>



                  <div className="text-right text-xs">
                    <p className="font-semibold text-slate-900 dark:text-slate-50">
                      {pharmacy.price}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {pharmacy.inStock ? "متوفر" : "غير متوفر حالياً"}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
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
            disabled={!selectedPharmacy}
          >
            متابعة لتأكيد الطلب
          </Button>
        </div>
      </div>
    </div>
  );
}
