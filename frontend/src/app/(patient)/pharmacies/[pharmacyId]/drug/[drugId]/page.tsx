// src/app/(patient)/pharmacies/[pharmacyId]/drug/[drugId]/page.tsx
"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { MOCK_PHARMACIES } from "@/data/mockPharmacies";
import Button from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function PharmacyDrugOrderPage() {
  const params = useParams();
  const router = useRouter();

  const pharmacyId = params?.pharmacyId as string;
  const drugId = params?.drugId as string;

  const { pharmacy, drug } = useMemo(() => {
    const ph = MOCK_PHARMACIES.find((p) => p.id === pharmacyId) ?? null;
    const d = ph?.drugs.find((dr) => dr.id === drugId) ?? null;
    return { pharmacy: ph, drug: d };
  }, [pharmacyId, drugId]);

  if (!pharmacy || !drug) {
    return (
      <div
        dir="rtl"
        className="min-h-screen flex items-center justify-center text-sm text-rose-600 dark:text-rose-300"
      >
        لم يتم العثور على الصيدلية أو الدواء المطلوب.
      </div>
    );
  }

  const handleConfirm = () => {
    // لاحقاً: إرسال الطلب إلى نظام الطلبات الحقيقي
    alert(
      `(تجريبي) تم إرسال طلب دواء ${drug.name} إلى ${pharmacy.name}. سيتم التواصل معك من قبل الصيدلية.`
    );
    router.push("/orders/current");
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex flex-col gap-6 bg-slate-50 dark:bg-slate-900"
    >
      <header className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-full border border-slate-300 dark:border-slate-700 p-1 text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          title="الرجوع"
        >
          <ArrowRight size={16} />
        </button>
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            تأكيد طلب الدواء
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            من {pharmacy.name}
          </p>
        </div>  
      </header>

      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3 max-w-xl">
        <div className="text-sm">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            {drug.name}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {drug.strength} • {drug.form}
          </p>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300">
          سيتم إرسال طلبك بشكل تجريبي إلى الصيدلية. في النسخة الحقيقية سيتم
          التواصل معك لتأكيد الطلب، طريقة الدفع، وخدمة التوصيل.
        </p>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 text-xs rounded-xl border border-slate-300 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            إلغاء
          </button>
          <Button className="px-4 py-2 text-xs" onClick={handleConfirm}>
            تأكيد الطلب
          </Button>
        </div>
      </section>
    </div>
  );
}
