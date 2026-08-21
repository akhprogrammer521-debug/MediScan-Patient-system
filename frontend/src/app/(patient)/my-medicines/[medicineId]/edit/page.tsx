"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Button from "@/components/ui/button";
import { Pill, Clock, X, ChevronRight } from "lucide-react";

/* ====== Types ====== */
type MedicineType = "chronic" | "temporary" | "asNeeded";

interface MedicineDetails {
  id: string;
  name: string;
  dosage: string;
  notes: string;
  type: MedicineType;
  scheduleTimes: string[];
}

/* Mock temporary data */
const MOCK_MEDICINE: MedicineDetails = {
  id: "1",
  name: "Paracetamol 500mg",
  dosage: "قرص واحد بعد الطعام",
  notes: "دواء مسكن خفيف.",
  type: "temporary",
  scheduleTimes: ["08:00", "16:00"],
};

export default function EditMedicinePage() {
  const params = useParams();
  const router = useRouter();
  const medicineId = params?.medicineId as string;

  const [loading, setLoading] = useState(true);
  const [newTime, setNewTime] = useState<string>("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState<MedicineDetails>({
    id: "",
    name: "",
    dosage: "",
    notes: "",
    type: "chronic",
    scheduleTimes: [],
  });

  useEffect(() => {
  let mounted = true;

  // محاكاة جلب بيانات من API
  const fetchData = async () => {
    // delay بسيط لمحاكاة التحميل
    await new Promise((r) => setTimeout(r, 10));

    if (mounted) {
      setForm(MOCK_MEDICINE);
      setLoading(false);
    }
  };

  fetchData();

  return () => {
    mounted = false;
  };
}, [medicineId]);
  /* ====== Validation ====== */
  const validate = () => {
    const temp: Record<string, string> = {};

    if (!form.name.trim()) temp.name = "اسم الدواء مطلوب.";
    if (!form.dosage.trim()) temp.dosage = "الجرعة مطلوبة.";
    if (form.scheduleTimes.length === 0)
      temp.schedule = "يجب إضافة وقت واحد على الأقل.";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  /* ====== Add time ====== */
  const addTime = () => {
    if (!newTime) return;
    if (form.scheduleTimes.includes(newTime)) return;

    setForm((prev) => ({
      ...prev,
      scheduleTimes: [...prev.scheduleTimes, newTime],
    }));

    setNewTime("");
  };

  /* ====== Remove time ====== */
  const removeTime = (time: string) => {
    setForm((prev) => ({
      ...prev,
      scheduleTimes: prev.scheduleTimes.filter((t) => t !== time),
    }));
  };

  /* ====== Submit ====== */
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // later: send to API
    alert("تم تعديل بيانات الدواء بنجاح (محاكاة)");
    router.push("/my-medicines");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        جاري تحميل بيانات الدواء...
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 dark:bg-slate-900 px-4 py-6"
    >
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Back button */}
        <button
          type="button"
          onClick={() => router.push(`/my-medicines/${medicineId}`)}
          className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300"
        >
          <ChevronRight size={16} />
          الرجوع لتفاصيل الدواء
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center">
            <Pill className="text-blue-600 dark:text-blue-300" size={24} />
          </div>

          <div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-50">
              تعديل بيانات الدواء
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              قم بتحديث معلومات الدواء حسب الحاجة
            </p>
          </div>
        </div>

        {/* Card */}
        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-3xl bg-white dark:bg-slate-900 p-6 shadow-sm border border-slate-200 dark:border-slate-800"
        >
          {/* Name */}
          <div className="space-y-1">
            <label className="text-sm font-medium">اسم الدواء</label>
            <input
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
              placeholder="مثال: Ibuprofen 400mg"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <p className="text-xs text-rose-500">{errors.name}</p>}
          </div>

          {/* Dosage */}
          <div className="space-y-1">
            <label className="text-sm font-medium">الجرعة</label>
            <input
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
              placeholder="مثال: قرص واحد مرتين يومياً"
              value={form.dosage}
              onChange={(e) => setForm({ ...form, dosage: e.target.value })}
            />
            {errors.dosage && (
              <p className="text-xs text-rose-500">{errors.dosage}</p>
            )}
          </div>

          {/* Type */}
          <div className="space-y-1">
            <label className="text-sm font-medium">نوع الدواء</label>

            <div className="flex flex-wrap gap-2">
              {[
                { label: "دواء مزمن", value: "chronic" },
                { label: "دواء مؤقت", value: "temporary" },
                { label: "عند الحاجة", value: "asNeeded" },
              ].map((t) => (
                <button
                  type="button"
                  key={t.value}
                  onClick={() =>
                    setForm((prev) => ({ ...prev, type: t.value as MedicineType }))
                  }
                  className={`px-3 py-1.5 rounded-full border text-xs transition ${
                    form.type === t.value
                      ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/30"
                      : "border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1">
            <label className="text-sm font-medium">ملاحظات (اختياري)</label>
            <textarea
              className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm min-h-[90px]"
              placeholder="أي تفاصيل إضافية..."
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>

          {/* Times */}
          <div className="space-y-1">
            <label className="text-sm font-medium">أوقات تناول الدواء</label>

            <div className="flex items-center gap-2">
              <input
                type="time"
                title="أوقات تناول الدواء"
                className="rounded-2xl border border-slate-300 dark:border-slate-700 
                           bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
              />

              <button
                type="button"
                onClick={addTime}
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 
                           text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                إضافة
              </button>
            </div>

            {errors.schedule && (
              <p className="text-xs text-rose-500">{errors.schedule}</p>
            )}

            {/* Times List */}
            {form.scheduleTimes.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {form.scheduleTimes.map((time) => (
                  <span
                    key={time}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full 
                               bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 
                               text-xs border border-slate-200 dark:border-slate-700"
                  >
                    <Clock size={13} />
                    {time}
                    <button type="button" title="حذف الدوء" onClick={() => removeTime(time)}>
                      <X size={13} className="text-rose-500" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-between items-center pt-4">

            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 
                         text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              إلغاء
            </button>

            <Button type="submit" className="px-6 py-2 text-sm">
              حفظ التعديلات
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
