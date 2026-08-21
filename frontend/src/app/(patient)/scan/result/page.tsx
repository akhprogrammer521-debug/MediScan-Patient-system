"use client";

//import { useState } from "react";
import {
  Pill,
  AlertTriangle,
  PlusCircle,
  Mic,
  Repeat,
  Store, // تم استبدال Pharmacy بهذه الأيقونة
} from "lucide-react";
import Button from "@/components/ui/button";

export default function DrugScanResultPage() {
  /* ======================================================
        بيانات الدواء (محاكاة OCR)
  ====================================================== */
  const drug = {
    name: "Paracetamol 500mg",
    composition: "باراسيتامول 500 ملغ",
    indications: "مسكن للألم، خافض للحرارة.",
    contraindications: "أمراض الكبد الشديدة، الحساسية للباراسيتامول.",
    dosage: "قرص واحد كل 8 ساعات، لا تتجاوز 3 غرام يومياً.",
    warnings: "تجنب الجرعات العالية – قد تسبب فشل كبدي.",
    sideEffects: "غثيان، نعاس، صداع خفيف.",
    interactions: "يزيد خطر السمية مع الكحول أو أدوية الكبد.",
    overdose: "جرعة عالية قد تؤدي إلى فشل كبدي حاد.",
  };

  /* ======================================================
        مقارنة دوائين (محاكاة)
  ====================================================== */
  const comparedDrug = {
    name: "Ibuprofen 400mg",
    interactionWarning: "خطر متوسط عند الاستخدام الطويل مع باراسيتامول.",
  };

  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) return alert("النظام لا يدعم تحويل النص إلى صوت");
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ar-SA";
    window.speechSynthesis.speak(utter);
  };

  const fullDrugText = `
${drug.name}.
التركيب: ${drug.composition}.
الاستطبابات: ${drug.indications}.
الجرعة: ${drug.dosage}.
التحذيرات: ${drug.warnings}.
الآثار الجانبية: ${drug.sideEffects}.
التداخلات: ${drug.interactions}.
  `;

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 dark:bg-slate-900 p-6 flex flex-col items-center"
    >
      <h1 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
        <Pill className="text-primary-600" />
        نتيجة تحليل الدواء
      </h1>

      {/* بطاقة معلومات الدواء */}
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-3xl p-6 shadow space-y-5">

        <h2 className="text-xl font-bold text-primary-700 dark:text-primary-300">
          {drug.name}
        </h2>

        <InfoBlock label="التركيب" value={drug.composition} />
        <InfoBlock label="الاستطبابات" value={drug.indications} />
        <InfoBlock label="مضادات الاستطباب" value={drug.contraindications} />
        <InfoBlock label="الجرعة" value={drug.dosage} />
        <InfoBlock label="تحذيرات" value={drug.warnings} highlight />
        <InfoBlock label="التأثيرات الجانبية" value={drug.sideEffects} />
        <InfoBlock label="التداخلات الدوائية" value={drug.interactions} highlight />
        <InfoBlock label="فرط الجرعة" value={drug.overdose} />

        {/* زر تشغيل الصوت */}
        <Button
          className="w-full flex items-center justify-center gap-2"
          onClick={() => speak(fullDrugText)}
        >
          <Mic size={18} />
          استمع للمعلومات صوتيًا
        </Button>
      </div>

      {/* مقارنة دوائين */}
      <div className="w-full max-w-2xl bg-amber-50 dark:bg-amber-900/30 border border-amber-300 dark:border-amber-700 rounded-3xl p-6 shadow mt-6">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="text-amber-600 dark:text-amber-300" />
          <h2 className="text-lg font-bold">تحذير تفاعل دوائي محتمل</h2>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300">
          <strong>{drug.name}</strong> قد يتفاعل مع{" "}
          <strong>{comparedDrug.name}</strong>.
        </p>

        <p className="text-sm mt-2 text-amber-700 dark:text-amber-200 font-medium">
          {comparedDrug.interactionWarning}
        </p>
      </div>

      {/* أزرار الإجراءات */}
      <div className="w-full max-w-2xl flex flex-col gap-3 mt-6">
        <Button
          className="flex items-center gap-2"
          onClick={() => alert("تمت إضافة الدواء إلى أدويتك")}
        >
          <PlusCircle size={18} />
          إضافة إلى أدويتي
        </Button>

        <Button
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700"
          onClick={() => (window.location.href = "/orders/new/by-drug/drugId" )}
        >
          <Store size={18} />
          طلب هذا الدواء من الصيدليات
        </Button>

        <button
          onClick={() => (window.location.href = "/scan/drug")}
          className="flex items-center gap-2 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <Repeat size={18} />
          مسح دواء جديد
        </button>
      </div>
    </div>
  );
}

/* ======================================
      مكوّن عرض المعلومات
====================================== */
function InfoBlock({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-4 rounded-xl border text-sm ${
        highlight
          ? "bg-red-50 border-red-200 dark:bg-red-900/30 dark:border-red-700 text-red-800 dark:text-red-200"
          : "bg-slate-50 border-slate-200 dark:bg-slate-800 dark:border-slate-700 text-slate-800 dark:text-slate-200"
      }`}
    >
      <h3 className="text-xs font-bold opacity-70 mb-1">{label}</h3>
      <p>{value}</p>
    </div>
  );
}
