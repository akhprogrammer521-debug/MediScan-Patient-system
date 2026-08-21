"use client";

import { useRouter } from "next/navigation";
import { CheckCircle2, History, Package, Truck, Store } from "lucide-react";
import Button from "@/components/ui/button";

type PastStatus = "completed" | "cancelled";

interface PastOrder {
  id: string;
  pharmacyName: string;
  finishedAt: string;
  total: string;
  status: PastStatus;
  itemsSummary: string;
  deliveryMethod: "delivery" | "pickup";
}

const HISTORY: PastOrder[] = [
  {
    id: "ORD-990",
    pharmacyName: "صيدلية الشفاء",
    finishedAt: "2025-11-20T14:00:00Z",
    total: "65.00 ريال",
    status: "completed",
    itemsSummary: "دواء ضغط مزمن، دواء كوليسترول",
    deliveryMethod: "delivery",
  },
  {
    id: "ORD-981",
    pharmacyName: "صيدلية المدينة",
    finishedAt: "2025-11-15T18:45:00Z",
    total: "28.50 ريال",
    status: "completed",
    itemsSummary: "Paracetamol 500mg، بخاخ أنف",
    deliveryMethod: "pickup",
  },
];

export default function OrdersHistoryPage() {
  const router = useRouter();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 dark:bg-slate-900 px-4 py-6"
    >
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-10 w-10 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
              <History className="text-slate-700 dark:text-slate-200" size={20} />
            </span>
            <div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                سجل الطلبات
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                يمكنك مراجعة طلباتك السابقة وإعادة الطلب بسهولة.
              </p>
            </div>
          </div>

          <Button
            className="text-sm px-4 py-2"
            onClick={() => router.push("/orders/new/select-method")}
          >
            طلب دواء جديد
          </Button>
        </header>

        {/* History list */}
        <section className="space-y-4">
          {HISTORY.map((order) => (
            <article
              key={order.id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col gap-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center">
                    <Package className="text-emerald-700 dark:text-emerald-300" size={20} />
                  </span>
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                      طلب #{order.id}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {order.pharmacyName}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-[11px] text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 size={13} />
                    {order.status === "completed" ? "مكتمل" : "ملغي"}
                  </span>

                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-700 dark:text-slate-200">
                    {order.deliveryMethod === "delivery" ? (
                      <>
                        <Truck size={13} />
                        توصيل
                      </>
                    ) : (
                      <>
                        <Store size={13} />
                        استلام من الصيدلية
                      </>
                    )}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                {order.itemsSummary}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-4">
                  <span>
                    تم الانتهاء في:{" "}
                    {new Date(order.finishedAt).toLocaleString("ar-EG")}
                  </span>
                  <span>إجمالي الفاتورة: {order.total}</span>
                </div>

                <button
                  type="button"
                  className="px-3 py-1.5 rounded-xl border border-primary-400 text-primary-700 dark:text-primary-300 dark:border-primary-700 hover:bg-primary-50 dark:hover:bg-primary-900/30 text-xs transition"
                  onClick={() => router.push("/orders/new/select-method")}
                >
                  إعادة الطلب
                </button>
              </div>
            </article>
          ))}

          {HISTORY.length === 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center mt-8">
              لا يوجد سجل طلبات بعد.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
