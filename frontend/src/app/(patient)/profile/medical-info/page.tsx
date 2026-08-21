"use client";

import { useState } from "react";
import { Calendar, HeartPulse, Ruler, Weight, ChevronRight } from "lucide-react";
import Button from "@/components/ui/button";
import useToast from "@/components/ui/use-toast";

interface MedicalInfo {
  gender: "male" | "female" | "";
  birthDate: string;
  heightCm: string;
  weightKg: string;
  chronicDiseases: string;
  chronicMeds: string;
  currentMeds: string;
  allergies: string;
}

export default function EditMedicalInfoPage() {
  const { showToast } = useToast();

  const [data, setData] = useState<MedicalInfo>({
    gender: "male",
    birthDate: "1995-05-18",
    heightCm: "175",
    weightKg: "72",
    chronicDiseases: "ارتفاع ضغط الدم",
    chronicMeds: "Atenolol 50mg",
    currentMeds: "Paracetamol",
    allergies: "حساسية من البنسلين",
  });

  const handleChange = <K extends keyof MedicalInfo>(key: K, value: MedicalInfo[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // لاحقاً: API
    showToast("تم حفظ المعلومات الصحية بنجاح ", "success");
    window.history.back();
  };

  return (
    <div dir="rtl" className="min-h-screen px-4 py-6 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            onClick={() => history.back()}
            className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800"
          >
            <ChevronRight size={22} />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              تعديل المعلومات الصحية
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              حدّث بياناتك الصحية لتحسين التوصيات الدوائية.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800 p-6 space-y-4"
        >
          <SelectField
            id="gender"
            label="الجنس"
            value={data.gender}
            options={[
              { value: "", label: "اختر الجنس" },
              { value: "male", label: "ذكر" },
              { value: "female", label: "أنثى" },
            ]}
            icon={<HeartPulse size={18} />}
            onChange={(v) => handleChange("gender", v as MedicalInfo["gender"])}
          />

          <FormInput
            id="birthDate"
            label="تاريخ الميلاد"
            type="date"
            value={data.birthDate}
            icon={<Calendar size={18} />}
            onChange={(v) => handleChange("birthDate", v)}
          />

          <FormInput
            id="height"
            label="الطول (سم)"
            value={data.heightCm}
            icon={<Ruler size={18} />}
            onChange={(v) => handleChange("heightCm", v)}
          />

          <FormInput
            id="weight"
            label="الوزن (كغ)"
            value={data.weightKg}
            icon={<Weight size={18} />}
            onChange={(v) => handleChange("weightKg", v)}
          />

          <TextAreaField
            id="chronicDiseases"
            label="الأمراض المزمنة"
            value={data.chronicDiseases}
            onChange={(v) => handleChange("chronicDiseases", v)}
          />

          <TextAreaField
            id="chronicMeds"
            label="الأدوية المزمنة"
            value={data.chronicMeds}
            onChange={(v) => handleChange("chronicMeds", v)}
          />

          <TextAreaField
            id="currentMeds"
            label="الأدوية الحالية"
            value={data.currentMeds}
            onChange={(v) => handleChange("currentMeds", v)}
          />

          <TextAreaField
            id="allergies"
            label="الحساسية"
            value={data.allergies}
            onChange={(v) => handleChange("allergies", v)}
          />

          <Button className="w-full py-3 text-sm font-semibold" type="submit">
            حفظ المعلومات الصحية
          </Button>
        </form>
      </div>
    </div>
  );
}

/* -------- Components -------- */

function FormInput({
  id,
  label,
  value,
  type = "text",
  icon,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  type?: string;
  icon?: React.ReactNode;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <div className="flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-800">
        {icon}
        <input
          id={id}
          type={type}
          placeholder={label}
          aria-label={label}
          title={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm"
        />
      </div>
    </div>
  );
}

function TextAreaField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <textarea
        id={id}
        placeholder={label}
        aria-label={label}
        title={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm bg-white dark:bg-slate-800 min-h-[80px] outline-none focus:ring-2 focus:ring-primary-500"
      />
    </div>
  );
}

function SelectField({
  id,
  label,
  options,
  value,
  icon,
  onChange,
}: {
  id: string;
  label: string;
  options: { value: string; label: string }[];
  value: string;
  icon?: React.ReactNode;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-sm text-slate-700 dark:text-slate-300">
        {label}
      </label>

      <div className="flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-800">
        {icon}
        <select
          id={id}
          aria-label={label}
          title={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
