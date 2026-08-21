"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/button";
import { z } from "zod";

interface LoginForm {
  identifier: string;
  password: string;
}

const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "هذا الحقل مطلوب")
    .refine(
      (val) =>
        /^\S+@\S+\.\S+$/.test(val) || /^09\d{8}$/.test(val),
      "يجب إدخال بريد إلكتروني صالح أو رقم هاتف يبدأ بـ 09 ويتكون من 10 أرقام"
    ),
  password: z.string().min(8, "الحد الأدنى 8 أحرف"),
});

export default function LoginPage() {
  const [form, setForm] = useState<LoginForm>({
    identifier: "",
    password: "",
  });

  const [errors, setErrors] = useState<{ identifier?: string; password?: string }>({});
  const handleChange = <K extends keyof LoginForm>(field: K, value: LoginForm[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogin = () => {
    const validation = loginSchema.safeParse(form);

    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors;
      setErrors({
        identifier: fieldErrors.identifier?.[0],
        password: fieldErrors.password?.[0],
      });
      return;
    }

    // لا توجد أخطاء → تابع
    setErrors({});
    // لاحقاً: تحقق عبر API + JWT
    window.location.href = "/dashboard";
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-950 px-4"
    >
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 dark:bg-slate-800/60 shadow-sm border border-slate-200/70 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 mb-3">
            مرحباً بعودتك إلى MediScan
          </p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
            تسجيل الدخول للمريض
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            سجّل دخولك لإدارة أدويتك وطلب الأدوية من الصيدليات.
          </p>
        </div>

        <div className="bg-white/90 dark:bg-slate-900/80 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 p-6 md:p-7 space-y-5 backdrop-blur">
          <div className="space-y-1">
            <label
              htmlFor="identifier"
              className="text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              البريد الإلكتروني أو رقم الهاتف
            </label>
            <input
              id="identifier"
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="example@mail.com أو 05XXXXXXXX"
              title="الإيميل أو رقم الهاتف"
              aria-label="الإيميل أو رقم الهاتف"
              value={form.identifier}
              onChange={(e) => {
                handleChange("identifier", e.target.value);
                setErrors((prev) => ({ ...prev, identifier: undefined }));
              }}
            />
            {errors.identifier && (
              <p className="text-xs text-red-500 mt-1">{errors.identifier}</p>
            )}
          </div>

          <div className="space-y-1">
            <label
              htmlFor="password"
              className="text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              كلمة المرور
            </label>
            <input
              id="password"
              type="password"
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="••••••••"
              title="كلمة المرور"
              aria-label="كلمة المرور"
              value={form.password}
              onChange={(e) => {
                handleChange("password", e.target.value);
                setErrors((prev) => ({ ...prev, password: undefined }));
              }} />
              {errors.password && (
              <p className="text-xs text-red-500 mt-1">{errors.password}</p>
            )}
          </div>

          <div className="flex items-center justify-between text-xs mt-1">
            <span className="text-slate-500 dark:text-slate-400">
              تأكد من عدم مشاركة بيانات الدخول مع أي شخص.
            </span>
          </div>

          <Button className="w-full mt-2 py-3 text-sm font-semibold" onClick={handleLogin}>
            تسجيل الدخول
          </Button>

          <Link
            href="/auth/forgot-password"
            className="block text-center text-sm text-primary-600 dark:text-primary-400 mt-2"
          >
            نسيت كلمة المرور؟
          </Link>

          <p className="text-center text-sm text-slate-600 dark:text-slate-300">
            لا تمتلك حساباً؟
            <Link
              href="/auth/register/step1"
              className="text-primary-600 dark:text-primary-400 font-medium"
            >
              &nbsp;إنشاء حساب جديد
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
