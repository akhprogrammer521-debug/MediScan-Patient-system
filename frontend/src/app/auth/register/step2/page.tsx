"use client";

import { useState } from "react";
import Button from "@/components/ui/button";
import { Calendar, HeartPulse, Pill, FileText, AlertTriangle } from "lucide-react";


export default function SignUpStep2() {
  const [form, setForm] = useState({
    gender: "",
    birthdate: "",
    height: "",
    weight: "",
    currentMedications: "",
    chronicMedications: "",
    chronicDiseases: "",
    allergies: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const finishSignup = () => {
    localStorage.setItem("signup_step2", JSON.stringify(form));
    window.location.href = "/auth/register/success";
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-950 px-4"
    >
      <div className="w-full max-w-2xl space-y-6">

        {/* Header */}
        <div className="text-center">
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 dark:bg-slate-800/60 shadow-sm border border-slate-200/70 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 mb-3">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            خطوة 3 من 3 • المعلومات الصحية
          </p>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
            لنخصص ملفك الصحي
          </h1>

          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            تساعد هذه المعلومات في تحسين دقة التوصيات الطبية وتنبيهك للتفاعلات الدوائية.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/90 dark:bg-slate-900/80 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 p-6 md:p-7 space-y-6 backdrop-blur">

          {/* Row 1: gender + birthdate */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="gender-select" className="text-sm font-medium text-slate-700 dark:text-slate-200">
                الجنس
              </label>
              <select
                id="gender-select"
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 
                bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm focus:outline-none
                focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={form.gender}
                onChange={(e) => handleChange("gender", e.target.value)}
              >
                <option value="">اختر الجنس</option>
                <option value="ذكر">ذكر</option>
                <option value="أنثى">أنثى</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                تاريخ الميلاد
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="date"
                  className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 
                  bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm pl-10
                  focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  title="تاريخ الميلاد"
                  aria-label="تاريخ الميلاد"
                  value={form.birthdate}
                  onChange={(e) => handleChange("birthdate", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Row 2: height + weight */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Height */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                الطول (سم)
              </label>
              <input
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 
                bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm focus:outline-none
                focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="مثال: 175"
                inputMode="decimal"
                required
              />
            </div>

            {/* Weight */}
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
                الوزن (كغ)
              </label>
              <input
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 
                bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm focus:outline-none
                focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="مثال: 70"
                // value={form.weight}
                inputMode="decimal" 
                required
              />
            </div>
          </div>

          {/* Text fields section */}
          <div className="space-y-5">

            {/* Current Medications */}
            <FieldArea
              icon={<Pill size={18} />}
              title="الأدوية الحالية"
              placeholder="إن كنت تتناول أدوية حالياً، اذكرها هنا…"
              value={form.currentMedications}
              onChange={(v) => handleChange("currentMedications", v)}
            />

            {/* Chronic medications */}
            <FieldArea
              icon={<FileText size={18} />}
              title="الأدوية المزمنة"
              placeholder="الأدوية التي تتناولها بشكل دائم…"
              value={form.chronicMedications}
              onChange={(v) => handleChange("chronicMedications", v)}
            />

            {/* Chronic diseases */}
            <FieldArea
              icon={<HeartPulse size={18} />}
              title="الأمراض المزمنة"
              placeholder="مثل: السكري، الضغط، الربو…"
              value={form.chronicDiseases}
              onChange={(v) => handleChange("chronicDiseases", v)}
            />

            {/* Allergies */}
            <FieldArea
              icon={<AlertTriangle size={18} />}
              title="الحساسية من الأدوية"
              placeholder="اذكر أي حساسية دوائية لديك…"
              value={form.allergies}
              onChange={(v) => handleChange("allergies", v)}
            />

          </div>

          {/* Button */}
          <Button className="w-full mt-3 py-3 text-sm font-semibold" onClick={finishSignup}>
            إنشاء الحساب والانتقال للوحة المريض
          </Button>
        </div>
      </div>
    </div>
  );
}

/* Component for textarea rows */
function FieldArea({
  title,
  placeholder,
  value,
  onChange,
  icon,
}: {
  title: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  icon: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-slate-700 dark:text-slate-200 flex items-center gap-2">
        <span className="text-primary-600 dark:text-primary-400">{icon}</span>
        {title}
      </label>
      <textarea
        rows={3}
        className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 
        bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm focus:outline-none
        focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
