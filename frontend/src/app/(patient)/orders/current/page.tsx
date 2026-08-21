"use client";

import { useRouter } from "next/navigation";
import { Clock, MapPin, Package, Truck, Store } from "lucide-react";
import Button from "@/components/ui/button";

type OrderStatus = "pending" | "preparing" | "onTheWay" | "ready";

interface CurrentOrder {
  id: string;
  pharmacyName: string;
  createdAt: string;
  eta: string;
  status: OrderStatus;
  itemsSummary: string;
  deliveryMethod: "delivery" | "pickup";
}

const MOCK_ORDERS: CurrentOrder[] = [
  {
    id: "ORD-1023",
    pharmacyName: "صيدلية الشفاء",
    createdAt: "2025-11-27T09:30:00Z",
    eta: "خلال 30 دقيقة",
    status: "onTheWay",
    itemsSummary: "Paracetamol 500mg (شريطين)، Vitamin D 1000 IU",
    deliveryMethod: "delivery",
  },
  {
    id: "ORD-1022",
    pharmacyName: "صيدلية المدينة",
    createdAt: "2025-11-27T08:15:00Z",
    eta: "جاهز للاستلام",
    status: "ready",
    itemsSummary: "Amoxicillin 500mg (علبة)، مرهم جلدي",
    deliveryMethod: "pickup",
  },
  {
    id: "ORD-1021",
    pharmacyName: "صيدلية الهدى",
    createdAt: "2025-11-27T07:50:00Z",
    eta: "قيد التجهيز",
    status: "preparing",
    itemsSummary: "دواء ضغط مزمن + دواء سكر",
    deliveryMethod: "delivery",
  },
];

function statusLabel(status: OrderStatus): string {
  switch (status) {
    case "pending":
      return "بانتظار المراجعة";
    case "preparing":
      return "قيد التجهيز";
    case "onTheWay":
      return "قيد التوصيل";
    case "ready":
      return "جاهز للاستلام";
    default:
      return "";
  }
}

function statusColor(status: OrderStatus): string {
  switch (status) {
    case "pending":
      return "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300";
    case "preparing":
      return "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300";
    case "onTheWay":
      return "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300";
    case "ready":
      return "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300";
    default:
      return "";
  }
}

export default function CurrentOrdersPage() {
  const router = useRouter();

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 dark:bg-slate-900 px-4 py-6"
    >
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              الطلبات الجارية
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              هنا تجد جميع طلبات الأدوية التي لم تكتمل بعد.
            </p>
          </div>

          <Button
            className="text-sm px-4 py-2"
            onClick={() => router.push("/orders/new/select-method")}
          >
            طلب دواء جديد
          </Button>
        </header>

        {/* Orders list */}
        <section className="space-y-4">
          {MOCK_ORDERS.map((order) => (
            <article
              key={order.id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col gap-3"
            >
              {/* Top row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="h-10 w-10 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                    <Package className="text-slate-700 dark:text-slate-200" size={20} />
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
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-medium ${statusColor(
                      order.status,
                    )}`}
                  >
                    <Clock size={13} />
                    {statusLabel(order.status)}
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

              {/* Items summary */}
              <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                {order.itemsSummary}
              </p>

              {/* Bottom row */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={13} />
                    تم الإنشاء في:{" "}
                    {new Date(order.createdAt).toLocaleString("ar-EG")}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={13} />
                    الوقت المتوقع: {order.eta}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    عرض التفاصيل
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1.5 rounded-xl border border-rose-300 text-rose-600 dark:border-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-900/30 transition"
                  >
                    إلغاء الطلب
                  </button>
                </div>
              </div>
            </article>
          ))}

          {MOCK_ORDERS.length === 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center mt-8">
              لا توجد طلبات جارية حالياً.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
