"use client";

import React, { useState } from "react";
import Button from "@/components/ui/button";
import { Lock, Smartphone, Trash2 } from "lucide-react";
import  useToast  from "@/components/ui/use-toast";
import Link from "next/link";

// مودال بسيط:
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ConfirmModal({ open, onClose, title, message, onConfirm }: any) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl w-full max-w-md space-y-4 border border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">{message}</p>

        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600"
          >
            إلغاء
          </button>

          <Button onClick={onConfirm} className="bg-red-600 hover:bg-red-700">
            نعم، تأكيد
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function AccountSettingsPage() {
  const { showToast } = useToast();

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  /* ========== وظائف الأزرار ========== */

  // فتح تغيير كلمة المرور
  const handleOpenPasswordChange = () => {
    setShowPasswordModal(true);
  };

  // تسجيل الخروج من جميع الأجهزة
  const handleLogoutAllDevices = () => {
    // لاحقًا API
    showToast("تم تسجيل الخروج من جميع الأجهزة بنجاح ");
  };

  // حذف الحساب نهائيًا
  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    setShowDeleteModal(false);

    // لاحقًا API
    showToast("تم إرسال طلب حذف الحساب بنجاح ");
  };

  // تسجيل الخروج العادي
  const handleLogout = () => {
    localStorage.clear();
    showToast("تم تسجيل الخروج بنجاح");
    window.location.href = "/auth/login";
  };

  return (
    <div dir="rtl" className="space-y-6 max-w-3xl mx-auto pt-6">

      <h1 className="text-xl font-bold text-center">إعدادات الحساب</h1>

      {/* ========== الأمان والخصوصية ========== */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">

        {/* تغيير كلمة المرور */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Lock size={20} />
            <Link href="/change-password"><span className="font-semibold">تغيير كلمة المرور</span></Link>
          </div>
          <Button onClick={handleOpenPasswordChange}>تعديل كلمة المرور</Button>
        </div>

        {/* تسجيل الخروج من جميع الأجهزة */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Smartphone size={20} />
            <span className="font-semibold">الأجهزة النشطة</span>
          </div>
          <Button onClick={handleLogoutAllDevices}>تسجيل الخروج من جميع الأجهزة</Button>
        </div>

        {/* حذف الحساب */}
        <div className="bg-rose-50 dark:bg-rose-950/40 rounded-2xl p-4 flex justify-between items-center border border-rose-300">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-300">
            <Trash2 size={20} />
            <span className="font-semibold">حذف الحساب نهائيًا</span>
          </div>
          <button
            onClick={handleDeleteAccount}
            className="px-4 py-2 rounded-xl border border-rose-400 text-rose-700 dark:text-rose-200"
          >
            طلب حذف الحساب
          </button>
        </div>
      </div>

      {/* زر تسجيل الخروج */}
      <div className="flex justify-center">
        <button
          onClick={handleLogout}
          className="px-6 py-3 rounded-2xl bg-red-600 text-white hover:bg-red-700 flex items-center gap-2"
        >
          تسجيل الخروج
        </button>
      </div>

      {/* مودال تغيير كلمة المرور */}
      <ConfirmModal
        open={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
        title="تغيير كلمة المرور"
        message="هذه مجرد نافذة عرض. سيتم ربطها بالـ API لاحقًا."
        onConfirm={() => {
          showToast("تم تحديث كلمة المرور بنجاح ");
          setShowPasswordModal(false);
        }}
      />

      {/* مودال حذف الحساب */}
      <ConfirmModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="هل أنت متأكد من حذف الحساب؟"
        message="سيتم حذف جميع بياناتك نهائيًا ولا يمكن التراجع عن هذا الإجراء."
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}
