"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  User,
  Stethoscope,
  HeartPulse,
  Calendar,
  Ruler,
  Weight,
  Shield,
} from "lucide-react";

/* ====================== Types ====================== */

interface PersonalInfo {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phone: string;
}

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

/* ====================== Main Page ====================== */

export default function PatientProfilePage() {
  // بيانات افتراضية — تربط لاحقاً مع Backend
  const [personalInfo] = useState<PersonalInfo>({
    firstName: "أحمد",
    lastName: "خالد",
    username: "ahmedk",
    email: "ahmed@example.com",
    phone: "0590000000",
  });

  const [medicalInfo] = useState<MedicalInfo>({
    gender: "male",
    birthDate: "1995-05-18",
    heightCm: "175",
    weightKg: "72",
    chronicDiseases: "ارتفاع ضغط الدم",
    chronicMeds: "Atenolol 50mg",
    currentMeds: "Paracetamol، Vitamin D",
    allergies: "حساسية من البنسلين",
  });

  // حساب العمر
  const age = useMemo(() => {
    if (!medicalInfo.birthDate) return "";
    const today = new Date();
    const birth = new Date(medicalInfo.birthDate);
    if (Number.isNaN(birth.getTime())) return "";
    let years = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      years -= 1;
    }
    return years > 0 ? `${years} سنة` : "-";
  }, [medicalInfo.birthDate]);

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-2 md:pt-4">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* ========= Header ========= */}
        <header className="flex items-center gap-3 mt-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
            <User size={26} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              الملف الشخصي
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              عرض معلوماتك العامة والصحية وإعدادات حسابك.
            </p>
          </div>
        </header>

        {/* ========= Card: معلومات عامة ========= */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6 md:p-7 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <User className="text-slate-700 dark:text-slate-200" size={22} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  المعلومات العامة
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  بيانات حسابك الأساسية.
                </p>
              </div>
            </div>
            <Link
              href="/profile/edit"
              className="px-4 py-2 text-sm rounded-xl bg-primary-600 text-white hover:bg-primary-700"
            >
              تعديل
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <InfoRow label="الاسم الأول" value={personalInfo.firstName} />
            <InfoRow label="الاسم الثاني" value={personalInfo.lastName} />
            <InfoRow label="اسم المستخدم" value={personalInfo.username} />
            <InfoRow label="البريد الإلكتروني" value={personalInfo.email} />
            <InfoRow label="رقم الموبايل" value={personalInfo.phone} />
          </div>
        </section>

        {/* ========= Card: معلومات صحية ========= */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6 md:p-7 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center">
                <Stethoscope className="text-emerald-700 dark:text-emerald-300" size={22} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  المعلومات الصحية
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  حالتك الصحية الحالية.
                </p>
              </div>
            </div>

            <Link
              href="/profile/medical-info"
              className="px-4 py-2 text-sm rounded-xl bg-primary-600 text-white hover:bg-primary-700"
            >
              تعديل
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <InfoRow
              label="الجنس"
              value={medicalInfo.gender === "male" ? "ذكر" : "أنثى"}
              icon={<HeartPulse size={16} />}
            />
            <InfoRow
              label="تاريخ الميلاد"
              value={medicalInfo.birthDate}
              icon={<Calendar size={16} />}
            />
            <InfoRow label="العمر" value={age} icon={<Calendar size={16} />} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <InfoRow label="الطول" value={`${medicalInfo.heightCm} سم`} icon={<Ruler size={16} />} />
            <InfoRow label="الوزن" value={`${medicalInfo.weightKg} كغ`} icon={<Weight size={16} />} />
          </div>

          <InfoBlock label="الأمراض المزمنة" value={medicalInfo.chronicDiseases} />
          <InfoBlock label="الأدوية المزمنة" value={medicalInfo.chronicMeds} />
          <InfoBlock label="الأدوية الحالية" value={medicalInfo.currentMeds} />
          <InfoBlock label="الحساسية" value={medicalInfo.allergies} />
        </section>

        {/* ========= Card: الأمان ========= */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6 md:p-7 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <Shield className="text-slate-700 dark:text-slate-200" size={22} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  إعدادات الأمان
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  الخصوصية وحماية الحساب.
                </p>
              </div>
            </div>

            <Link
              href="/profile/account-settings"
              className="px-4 py-2 text-sm rounded-xl bg-primary-600 text-white hover:bg-primary-700"
            >
              إدارة الإعدادات
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ====================== UI Components ====================== */

function InfoRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3 py-2 flex flex-col gap-1">
      <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
        {icon}
        {label}
      </div>
      <span className="text-sm text-slate-900 dark:text-slate-100">{value}</span>
    </div>
  );
}

function InfoBlock({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 px-3 py-2">
      <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-1">{label}</div>
      <p className="text-sm text-slate-800 dark:text-slate-200">{value}</p>
    </div>
  );
}
