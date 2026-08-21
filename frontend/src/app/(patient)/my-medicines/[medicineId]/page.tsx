"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Button from "@/components/ui/button";
import {
  Pill,
  Clock,
  CalendarDays,
  ChevronRight,
  CheckCircle2,
  XCircle,
} from "lucide-react";

type MedicineStatus = "active" | "paused" | "stopped";

interface MedicineDetails {
  id: string;
  name: string;
  status: MedicineStatus;
  dosage: string;
  description: string;
  type: "chronic" | "temporary" | "asNeeded";
  schedule: {
    id: string;
    time: string; // "08:00"
    days: string[]; // ["السبت","الأحد"]
  }[];
  lastTakenAt?: string;
  interactions?: string;
  warnings?: string;
}

const MOCK_DETAILS: MedicineDetails[] = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    status: "active",
    dosage: "قرص واحد كل 8 ساعات بعد الطعام.",
    description:
      "يستخدم لتخفيف الألم وخفض الحرارة. لا تتجاوز الجرعة القصوى اليومية حسب توصيات الطبيب.",
    type: "temporary",
    schedule: [
      { id: "t1", time: "08:00", days: ["كل الأيام"] },
      { id: "t2", time: "16:00", days: ["كل الأيام"] },
      { id: "t3", time: "00:00", days: ["كل الأيام"] },
    ],
    interactions: "تجنب تناوله مع أدوية تحتوي على مادة Paracetamol أيضاً.",
    warnings:
      "في حال استمرار الحمى أو الألم لأكثر من 3 أيام، يجب مراجعة الطبيب.",
  },
];

export default function MedicineDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const medicineId = params?.medicineId as string;

  const [details, setDetails] = useState<MedicineDetails | null>(() => {
    return MOCK_DETAILS.find((m) => m.id === medicineId) ?? null;
  });

  const statusLabel = useMemo(() => {
    if (!details) return "";
    switch (details.status) {
      case "active":
        return "دواء نشط";
      case "paused":
        return "موقوف مؤقتاً";
      case "stopped":
        return "موقوف نهائياً";
      default:
        return "";
    }
  }, [details]);

  const statusColor = useMemo(() => {
    if (!details) return "";
    if (details.status === "active")
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (details.status === "paused")
      return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-rose-50 text-rose-700 border-rose-200";
  }, [details]);


  const lastTakenText = useMemo(() => {
    if (!details || !details.lastTakenAt)
      return "لم يتم تسجيل تناول الجرعة بعد.";

    const d = new Date(details.lastTakenAt);
    return `آخر جرعة مسجّلة: ${d.toLocaleString("ar-EG")}`;
  }, [details]);



  if (!details) {
    return (
      <div
        dir="rtl"
        className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900"
      >
        <div className="text-center space-y-3">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            لا يوجد دواء مطابق لهذا المعرف.
          </p>
          <Button onClick={() => router.push("/my-medicines")}>
            العودة لقائمة الأدوية
          </Button>
        </div>
      </div>
    );
  }

  const handleMarkTaken = () => {
    setDetails((prev) =>
      prev ? { ...prev, lastTakenAt: new Date().toISOString() } : prev,
    );
  };

  const handleDelete = () => {
    if (confirm("هل تريد بالتأكيد حذف هذا الدواء من قائمتك؟")) {
      // لاحقاً سيتم ربطه مع API الحذف
      alert("تم حذف الدواء (محاكاة).");
      router.push("/my-medicines");
    }
  };


  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 dark:bg-slate-900 px-4 py-4 md:py-6"
    >
      <div className="max-w-4xl mx-auto space-y-5">
        {/* العودة */}
        <button
          type="button"
          onClick={() => router.push("/my-medicines")}
          className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300 mb-1"
        >
          <ChevronRight size={16} />
          <span>العودة إلى الأدوية الخاصة بي</span>
        </button>

        {/* رأس الصفحة */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center">
              <Pill className="text-blue-600 dark:text-blue-300" size={24} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-50">
                {details.name}
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {details.type === "chronic"
                  ? "دواء مزمن"
                  : details.type === "temporary"
                    ? "دواء مؤقت"
                    : "دواء عند الحاجة"}
              </p>
            </div>
          </div>

          <span
            className={`self-start md:self-auto text-[11px] px-3 py-1.5 rounded-full border ${statusColor}`}
          >
            {statusLabel}
          </span>
        </div>

        {/* التفاصيل */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {/* المعلومات الأساسية */}
          <section className="md:col-span-2 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4 shadow-sm">
            <Block title="الجرعة وطريقة الاستخدام" icon={<Clock size={16} />}>
              <p className="text-sm text-slate-800 dark:text-slate-200">
                {details.dosage}
              </p>
            </Block>

            <Block title="وصف الدواء" icon={<FileTextMini />}>
              <p className="text-sm text-slate-800 dark:text-slate-200">
                {details.description}
              </p>
            </Block>

            {details.interactions && (
              <Block title="التداخلات الدوائية المحتملة">
                <p className="text-sm text-slate-800 dark:text-slate-200">
                  {details.interactions}
                </p>
              </Block>
            )}

            {details.warnings && (
              <Block title="تحذيرات مهمة">
                <p className="text-sm text-rose-700 dark:text-rose-300">
                  {details.warnings}
                </p>
              </Block>
            )}
          </section>

          {/* الجدولة والحالة */}
          <section className="space-y-4">
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 mb-1">
                <CalendarDays size={18} />
                <h2 className="text-sm font-semibold">جدولة الجرعات</h2>
              </div>

              {details.schedule.length === 0 ? (
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  لا توجد أوقات مجدولة لهذا الدواء حالياً.
                </p>
              ) : (
                <ul className="space-y-2 text-xs">
                  {details.schedule.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-2 rounded-2xl bg-slate-50 dark:bg-slate-800 px-3 py-2"
                    >
                      <span className="inline-flex items-center gap-1">
                        <Clock size={14} />
                        <strong>{item.time}</strong>
                      </span>
                      <span className="text-[11px] text-slate-600 dark:text-slate-300">
                        {item.days.join("، ")}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-sm">
              <h2 className="text-sm font-semibold flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-500" />
                حالة الجرعة اليوم
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {lastTakenText}
              </p>

              <Button
                type="button"
                onClick={handleMarkTaken}
                className="w-full py-2 text-sm mt-1"
              >
                ✅ تم تناول الجرعة الآن
              </Button>
            </div>

            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2 shadow-sm text-xs">
              <h3 className="font-semibold mb-1">إجراءات سريعة</h3>

              <div className="flex flex-col gap-2">

                {/* تعديل ملاحظات الدواء والجدولة */}
                <button
                  type="button"
                  onClick={() => router.push(`/my-medicines/${details.id}/edit`)}
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-300 hover:text-blue-500 transition text-xs"
                  title="تعديل ملاحظات الدواء والجدولة"
                >
                  <Pill size={16} />
                  <span>تعديل الملاحظات وجدول أوقات الدواء</span>
                </button>

                {/* حذف الدواء */}
                <button
                  type="button"
                  onClick={() => handleDelete()}
                  className="inline-flex items-center gap-2 text-rose-600 dark:text-rose-400 hover:text-rose-500 transition text-xs"
                  title="حذف الدواء نهائياً"
                >
                  <XCircle size={16} />
                  <span>حذف الدواء من قائمتي</span>
                </button>
              </div>
            </div>

          </section>
        </div>
      </div>
    </div>
  );
}

/* === Components === */

function Block({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
        {icon}
        <span className="font-semibold">{title}</span>
      </div>
      {children}
    </div>
  );
}

function FileTextMini() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      className="text-slate-500"
      aria-hidden
    >
      <rect
        x="3"
        y="2"
        width="10"
        height="12"
        rx="2"
        ry="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <line
        x1="5"
        y1="6"
        x2="11"
        y2="6"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <line
        x1="5"
        y1="9"
        x2="11"
        y2="9"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

