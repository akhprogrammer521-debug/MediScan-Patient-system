"use client";

import { useState } from "react";
import { User, Mail, Phone, AtSign, ChevronRight } from "lucide-react";
import Button from "@/components/ui/button";
import  useToast from "@/components/ui/use-toast";


interface PersonalInfo {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  phone: string;
}

export default function EditPersonalInfoPage() {
  const { showToast } = useToast();

  const [data, setData] = useState<PersonalInfo>({
    firstName: "أحمد",
    lastName: "خالد",
    username: "ahmedk",
    email: "ahmed@example.com",
    phone: "0590000000",
  });

  const handleChange = <K extends keyof PersonalInfo>(key: K, value: PersonalInfo[K]) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // لاحقاً: إرسال للـ API
    showToast("تم حفظ المعلومات الشخصية بنجاح", "success");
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
              تعديل المعلومات الشخصية
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              قم بتحديث بيانات حسابك الأساسية.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 rounded-3xl shadow-md border border-slate-200 dark:border-slate-800 p-6 space-y-4"
        >
          <FormInput
            id="firstName"
            label="الاسم الأول"
            value={data.firstName}
            icon={<User size={18} />}
            onChange={(v) => handleChange("firstName", v)}
          />

          <FormInput
            id="lastName"
            label="الاسم الثاني"
            value={data.lastName}
            icon={<User size={18} />}
            onChange={(v) => handleChange("lastName", v)}
          />

          <FormInput
            id="username"
            label="اسم المستخدم"
            value={data.username}
            icon={<AtSign size={18} />}
            onChange={(v) => handleChange("username", v)}
          />

          <FormInput
            id="email"
            label="البريد الإلكتروني"
            type="email"
            value={data.email}
            icon={<Mail size={18} />}
            onChange={(v) => handleChange("email", v)}
          />

          <FormInput
            id="phone"
            label="رقم الموبايل"
            value={data.phone}
            icon={<Phone size={18} />}
            onChange={(v) => handleChange("phone", v)}
          />
          {/* <Link href="/profile" className="w-full py-3 text-sm font-semibold"> */}
            <Button className="w-full py-3 text-sm font-semibold" type="submit">
              حفظ التغييرات
            </Button>
          {/* </Link> */}
        </form>
      </div>
    </div>
  );
}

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
          value={value}
          placeholder={label}
          aria-label={label}
          title={label}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm"
        />
      </div>
    </div>
  );
}
