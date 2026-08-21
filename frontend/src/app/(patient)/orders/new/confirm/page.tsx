"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Package, Store, MapPin, CreditCard } from "lucide-react";
import Button from "@/components/ui/button";

type DeliveryMethod = "delivery" | "pickup";

export default function ConfirmOrderPage() {
  const router = useRouter();
  const [method, setMethod] = useState<DeliveryMethod>("delivery");

  const handleConfirm = () => {
    // لاحقاً: استدعاء API لإنشاء الطلب الفعلي
    alert("تم إرسال طلبك بنجاح (محاكاة).");
    router.push("/orders/current");
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 dark:bg-slate-900 px-4 py-6"
    >
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <header className="space-y-2 text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
            تأكيد الطلب
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            راجع تفاصيل طلبك قبل الإرسال إلى الصيدلية.
          </p>
        </header>

        {/* Summary Card */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
          {/* Medicine */}
          <div className="flex items-start gap-3">
            <span className="h-10 w-10 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <Package className="text-slate-700 dark:text-slate-200" size={20} />
            </span>
            <div className="flex-1">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                Paracetamol 500mg – أقراص
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                الكمية: شريطان (20 قرص) — الاستخدام: قرص واحد كل 8 ساعات عند الحاجة.
              </p>
            </div>
          </div>

          {/* Pharmacy */}
          <div className="flex items-start gap-3">
            <span className="h-10 w-10 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
              <Store className="text-emerald-600 dark:text-emerald-300" size={20} />
            </span>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                صيدلية الشفاء
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} />
                  شارع الملك، قرب المستشفى الوطني
                </span>
              </p>
            </div>
          </div>

          {/* Delivery method */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              طريقة الاستلام
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              

              <button
                type="button"
                onClick={() => setMethod("pickup")}
                className={`rounded-2xl border p-3 flex items-center gap-2 text-right transition ${
                  method === "pickup"
                    ? "border-primary-500 bg-primary-50/70 dark:bg-primary-900/20"
                    : "border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-primary-400 dark:hover:border-primary-500"
                }`}
              >
                <span className="h-8 w-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <Store size={16} />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold text-slate-900 dark:text-slate-50">
                    استلام من الصيدلية
                  </span>
                  <span className="block text-[11px] text-slate-600 dark:text-slate-300">
                    جاهز للاستلام خلال 20 دقيقة من الآن.
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Payment summary */}
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 p-4 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
              <CreditCard size={14} />
              <span className="font-semibold">ملخص الأسعار</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600 dark:text-slate-300">
                سعر الدواء
              </span>
              <span className="font-medium text-slate-900 dark:text-slate-50">
                15.00 ريال
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600 dark:text-slate-300">
                رسوم التوصيل
              </span>
              <span className="font-medium text-slate-900 dark:text-slate-50">
                {method === "delivery" ? "10.00 ريال" : "0.00 ريال"}
              </span>
            </div>
            <div className="h-px bg-slate-200 dark:bg-slate-700 my-1" />
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900 dark:text-slate-50">
                الإجمالي
              </span>
              <span className="font-semibold text-primary-700 dark:text-primary-300">
                {method === "delivery" ? "25.00 ريال" : "15.00 ريال"}
              </span>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            تعديل البيانات
          </button>
          <Button
            type="button"
            className="px-6 py-2 text-sm"
            onClick={handleConfirm}
          >
            تأكيد وإرسال الطلب
          </Button>
        </div>
      </div>
    </div>
  );
}
