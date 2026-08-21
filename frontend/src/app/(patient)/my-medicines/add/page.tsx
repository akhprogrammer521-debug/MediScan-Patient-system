"use client";

import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import Button from "@/components/ui/button";
import { Pill, Clock, X } from "lucide-react";
import { useState } from "react";

/* ----------------------- Schema ----------------------- */


const MedicineSchema = Yup.object({
  name: Yup.string()
    .required("اسم الدواء مطلوب")
    .min(3, "الاسم قصير جداً")
    .max(80, "الاسم طويل جداً"),

  dosage: Yup.string()
    .required("الجرعة مطلوبة")
    .matches(/^(?=.*\d)[\d\s\.\-\u0600-\u06FF\w]+$/, "يجب أن يحتوي الإدخال على رقم واحد على الأقل ويمكن أن يتضمن نصاً")
    .min(1, "الجرعة قصيرة جداً"),

  

  type: Yup.string()
    .oneOf(["chronic", "temporary", "asNeeded"])
    .required("نوع الدواء مطلوب"),

  timesPerDay: Yup.number()
    .required("عدد المرات مطلوب")
    .min(1, "يجب اختيار مرة واحدة على الأقل")
    .max(12, "لا يمكن تجاوز 12 مرة يومياً"),

  notes: Yup.string().max(200, "الحد الأقصى 200 حرف"),
});


/* ----------------------- UI Components ----------------------- */

function FormError({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] text-rose-500 font-medium mt-1">{children}</p>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-sm">
      <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1 text-sm">
      <label
        htmlFor={id}
        className="text-slate-700 dark:text-slate-200 text-xs md:text-sm"
      >
        {label}
      </label>

      {children}

      {error && <div>{error}</div>}
    </div>
  );
}

function TypeChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full border text-xs transition 
      ${active
          ? "border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-200"
          : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        }`}
    >
      {label}
    </button>
  );
}

/* ----------------------- Page ----------------------- */

export default function AddMedicinePage() {
  const router = useRouter();
  const [scheduleTimes, setScheduleTimes] = useState<string[]>([]);
  const [newTime, setNewTime] = useState<string>("");

  const formik = useFormik({
    initialValues: {
      name: "",
      dosage: "",
      type: "chronic",
      notes: "",
      timesPerDay: 1,
    },
    validationSchema: MedicineSchema,
    onSubmit: () => {
      alert("✓ تم حفظ الدواء بنجاح (محاكاة)");
      router.push("/my-medicines");
    },
  });

  /* ----------------------- Schedule Handlers ----------------------- */

  const addTime = () => {
    if (!newTime) return alert("يرجى اختيار الوقت أولاً");

    if (scheduleTimes.includes(newTime)) 
      return alert("هذا الوقت مضاف مسبقاً");

      
    setScheduleTimes([...scheduleTimes, newTime]);
    setNewTime("");
  };

  const removeTime = (time: string) => {
    setScheduleTimes(scheduleTimes.filter((t) => t !== time));
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 dark:bg-slate-900 px-4 py-6"
    >
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
            <Pill className="text-blue-600 dark:text-blue-300" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              إضافة دواء جديد
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              قم بإدخال تفاصيل الدواء وجدولة مواعيد تناوله بدقة.
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={formik.handleSubmit} className="space-y-6">
          {/* ----------- Section 1: Basic Info ----------- */}
          <Section title="المعلومات الأساسية">
            <Field
              label="اسم الدواء"
              id="name"
              error={
                formik.touched.name && formik.errors.name ? (
                  <FormError>{formik.errors.name}</FormError>
                ) : null
              }
            >
              <input
                id="name"
                name="name"
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="مثال: Paracetamol 500mg"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.name}
                required
              />
            </Field>

            <Field
              label="الجرعة وطريقة الاستخدام"
              id="dosage"
              
              error={
                formik.touched.dosage && formik.errors.dosage ? (
                  <FormError>{formik.errors.dosage}</FormError>
                ) : null
              }
            >
              <input
                id="dosage"
                name="dosage"
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="مثال: قرص واحد كل 8 ساعات"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.dosage}
              />
            </Field>

            <Field label="نوع الدواء" id="type">
              <div className="flex flex-wrap gap-2">
                <TypeChip
                  label="دواء مزمن"
                  active={formik.values.type === "chronic"}
                  onClick={() => formik.setFieldValue("type", "chronic")}
                />
                <TypeChip
                  label="دواء مؤقت"
                  active={formik.values.type === "temporary"}
                  onClick={() => formik.setFieldValue("type", "temporary")}
                />
                <TypeChip
                  label="عند الحاجة"
                  active={formik.values.type === "asNeeded"}
                  onClick={() => formik.setFieldValue("type", "asNeeded")}
                />
              </div>
            </Field>
          </Section>

          {/* ----------- Section 2: Schedule ----------- */}
          <Section title="الجدولة اليومية">
            <Field
              label="عدد مرات الاستخدام في اليوم"
              id="timesPerDay"
              error={
                formik.touched.timesPerDay && formik.errors.timesPerDay ? (
                  <FormError>{formik.errors.timesPerDay}</FormError>
                ) : null
              }
            >
              <input
                id="timesPerDay"
                name="timesPerDay"
                type="number"
                title="عدد المرات"
                placeholder="عدد المرات"
                required
                min={1}
                max={12}
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={formik.values.timesPerDay}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </Field>

            <Field label="أوقات تناول الدواء" id="schedule">
              <div className="flex items-center gap-2">
                <input
                  type="time"
                  title="اختر الوقت"
                  placeholder="اختر الوقت"
                  required
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                />

                <button
                  type="button"
                  onClick={addTime}
                  className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  إضافة
                </button>
              </div>

              {/* Times */}
              {scheduleTimes.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {scheduleTimes.map((time) => (
                    <span
                      key={time}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs border border-slate-200 dark:border-slate-700"
                    >
                      <Clock size={13} />
                      {time}
                      <button
                        type="button"
                        onClick={() => removeTime(time)}
                        className="hover:text-rose-500"
                        aria-label="حذف هذا الوقت"
                        title="حذف هذا الوقت"
                      >
                        <X size={13} />
                      </button>

                    </span>
                  ))}
                </div>
              )}
            </Field>
          </Section>

          {/* ----------- Section 3: Notes ----------- */}
          <Section title="ملاحظات إضافية (اختياري)">
            <Field
              label="ملاحظات"
              id="notes"
              error={
                formik.touched.notes && formik.errors.notes ? (
                  <FormError>{formik.errors.notes}</FormError>
                ) : null
              }
            >
              <textarea
                id="notes"
                name="notes"
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="أي تفاصيل إضافية تريد تذكرها..."
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.notes}
              />
            </Field>
          </Section>

          {/* ----------- Buttons ----------- */}
          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              إلغاء
            </button>
            <Button type="submit" className="px-6 py-2 text-sm">
              حفظ الدواء
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
