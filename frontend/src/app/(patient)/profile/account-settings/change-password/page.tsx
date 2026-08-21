"use client";

import { useState } from "react";
import Button from "@/components/ui/button";
import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ChangePasswordPage() {
  const router = useRouter();

  const [current, setCurrent] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirm) {
      alert("كلمتا المرور غير متطابقتين");
      return;
    }

    // لاحقًا: API لتغيير كلمة المرور
    alert("تم تحديث كلمة المرور بنجاح");
    router.push("/profile/account-settings");
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 dark:bg-slate-900 px-4 pt-6"
    >
      <div className="max-w-lg mx-auto bg-white dark:bg-slate-900 rounded-3xl shadow p-6 md:p-8 border border-slate-200 dark:border-slate-800 space-y-6">
        
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <Lock className="text-slate-700 dark:text-slate-200" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold">تغيير كلمة المرور</h1>
            <p className="text-sm text-slate-500 dark:text-slate-300">
              قم بتحديث كلمة المرور الخاصة بحسابك.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div>
            <label className="block mb-1 text-slate-600">كلمة المرور الحالية</label>
            <input
              type="password"
              className="input"
              placeholder="••••••••"
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-slate-600">كلمة المرور الجديدة</label>
            <input
              type="password"
              className="input"
              placeholder="كلمة مرور جديدة"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-slate-600">تأكيد كلمة المرور</label>
            <input
              type="password"
              className="input"
              placeholder="إعادة كتابة كلمة المرور"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </div>

          <Button className="w-full py-2 mt-4" type="submit">
            حفظ كلمة المرور
          </Button>
        </form>

        <button
          onClick={() => router.back()}
          className="w-full text-center text-sm pt-2 text-slate-500 hover:text-slate-700"
        >
          العودة
        </button>
      </div>
    </div>
  );
}
