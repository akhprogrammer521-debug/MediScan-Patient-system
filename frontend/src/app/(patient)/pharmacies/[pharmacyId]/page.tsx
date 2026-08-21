// src/app/(patient)/pharmacies/[pharmacyId]/page.tsx
"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { MOCK_PHARMACIES } from "@/data/mockPharmacies";
import PharmacyCard from "@/components/map/PharmacyCard";
import Button from "@/components/ui/button";
import { Pill, ArrowRight } from "lucide-react";

export default function PharmacyDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const pharmacyId = params?.pharmacyId as string;

  const pharmacy = useMemo(
    () => MOCK_PHARMACIES.find((p) => p.id === pharmacyId) ?? null,
    [pharmacyId]
  );

  if (!pharmacy) {
    return (
      <div
        dir="rtl"
        className="min-h-screen flex items-center justify-center text-sm text-rose-600 dark:text-rose-300"
      >
        لم يتم العثور على الصيدلية المطلوبة.
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col gap-6 bg-slate-50 dark:bg-slate-900"
    >
      {/* العنوان */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-full border border-slate-300 dark:border-slate-700 p-1 text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            title="الرجوع"
          >
            <ArrowRight size={16} />
          </button>
          <div>
            <h1 className="text-lg md:text-xl font-bold text-slate-900 dark:text-slate-100">
              {pharmacy.name}
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              تفاصيل الصيدلية والأدوية المتوفرة لديك.
            </p>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] gap-6 items-start">
        {/* معلومات الصيدلية */}
        <div className="space-y-3">
          <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
            <PharmacyCard pharmacy={pharmacy} showDistance />

            <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                خدمات إضافية:
              </p>
              <ul className="list-disc pr-4 space-y-0.5">
                {pharmacy.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* الأدوية المتوفرة */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-8 w-8 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-700 dark:text-primary-300">
              <Pill size={18} />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                الأدوية المتوفرة في هذه الصيدلية
              </h2>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                يمكنك اختيار دواء لطلبه مباشرة.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {pharmacy.drugs.map((drug) => (
              <div
                key={drug.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-700 px-3 py-2 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    {drug.name}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    {drug.strength} • {drug.form}
                  </p>
                  {drug.price != null && (
                    <p className="text-[11px] text-slate-600 dark:text-slate-300">
                      سعر تقريبي: {drug.price} ₪
                    </p>
                  )}
                  {!drug.available && (
                    <p className="text-[11px] text-rose-600 dark:text-rose-300">
                      قد لا يكون متوفراً حالياً، تواصل مع الصيدلية للتأكيد.
                    </p>
                  )}
                </div>

                <Button
                  className="px-3 py-1 text-[11px]"
                  onClick={() =>
                    router.push(
                      `/pharmacies/${pharmacy.id}/drug/${encodeURIComponent(
                        drug.id
                      )}`
                    )
                  }
                >
                  طلب هذا الدواء
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
