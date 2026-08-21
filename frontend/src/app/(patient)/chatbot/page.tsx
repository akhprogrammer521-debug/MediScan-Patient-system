"use client";

import { JSX, useState } from "react";
import {
  Bot,
  User,
  Image as ImageIcon,
  Pill,
  Stethoscope,
  AlertTriangle,
  Languages,
  Send,
} from "lucide-react";
import Button from "@/components/ui/button";

type Role = "user" | "assistant";

type MessageKind = "normal" | "interaction" | "translation" | "warning";

interface ChatMessage {
  id: string;
  role: Role;
  kind: MessageKind;
  content: string;
  createdAt: number;
}

const SUGGESTED_QUESTIONS: { label: string; prompt: string; icon: JSX.Element }[] = [
  {
    label: "تحليل تداخل دوائي",
    prompt: "هل يوجد تفاعل دوائي بين Paracetamol 500mg و Ibuprofen 400mg؟",
    icon: <Pill size={16} />,
  },
  {
    label: "ترجمة وصفة أجنبية",
    prompt:
      "لدي وصفة مكتوبة باللغة الإنجليزية، هل يمكنك ترجمتها للعربية وشرح كل دواء باختصار؟",
    icon: <Languages size={16} />,
  },
  {
    label: "شرح دواء معيّن",
    prompt: "اشرح لي دواء Metformin 850mg: الاستطبابات، الجرعة، والتحذيرات.",
    icon: <Stethoscope size={16} />,
  },
  {
    label: "سؤال عام عن حالة",
    prompt: "ما هي الأمور التي يجب الانتباه لها عند استخدام أدوية الضغط مع السكري؟",
    icon: <AlertTriangle size={16} />,
  },
];

export default function MedicalAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome-1",
      role: "assistant",
      kind: "normal",
      createdAt: Date.now(),
      content:
        "مرحباً 👋 أنا المساعد الطبي الذكي في MediScan.\n\n" +
        "أستطيع مساعدتك في:\n" +
        "• التحقق من التداخلات الدوائية بين أكثر من دواء.\n" +
        "• شرح الاستطبابات والجرعات والتحذيرات لدواء معيّن.\n" +
        "• قراءة وصفة أجنبية (عند ربط النظام بالذكاء الاصطناعي).\n" +
        "• تقديم نصائح دوائية عامة مبنية على مصادر موثوقة.\n\n" +
        "ابدأ بكتابة سؤالك أو اختر أحد الاقتراحات السريعة بالأسفل.",
    },
  ]);

  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [attachedImageName, setAttachedImageName] = useState<string | null>(null);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed && !attachedImageName) return;

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      kind: "normal",
      content:
        attachedImageName && !trimmed
          ? `أرفقتُ صورة (${attachedImageName}) لتحليلها.`
          : trimmed,
      createdAt: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsSending(true);

    // 👇 هنا لاحقاً تربط مع API فريق الذكاء الاصطناعي
    // مثال تخيّلي:
    // const response = await fetch("/api/assistant", { method: "POST", body: JSON.stringify({ ... }) })

    setTimeout(() => {
      const fakeReply: ChatMessage = buildFakeAssistantReply(userMessage);
      setMessages((prev) => [...prev, fakeReply]);
      setIsSending(false);
      setAttachedImageName(null);
    }, 900);
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLTextAreaElement> = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  const handleChooseSuggestion = (prompt: string) => {
    setInput(prompt);
  };

  const handleImageSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAttachedImageName(file.name);

    // ملاحظة مهمة:
    // لا نرسل الصورة الآن؛ فقط نعرض اسمها.
    // عند الربط مع الـ API سترسل كـ FormData مع الرسالة.
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-slate-50 dark:bg-slate-900 pt-3 md:pt-6 px-3 md:px-6"
    >
      <div className="max-w-5xl mx-auto space-y-4 md:space-y-6">
        {/* ===== العنوان أعلى الصفحة ===== */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 md:h-12 md:w-12 rounded-2xl bg-blue-600/10 dark:bg-blue-500/15 flex items-center justify-center text-blue-600 dark:text-blue-300">
              <Bot size={24} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-50">
                المساعد الطبي الذكي
              </h1>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300">
                استشر المساعد الذكي حول الأدوية، التداخلات الدوائية، والوصفات الطبية.
              </p>
            </div>
          </div>

          <div className="hidden md:flex flex-col items-end text-[11px] text-slate-500 dark:text-slate-400">
            <span>⚕️ منصة MediScan الطبية</span>
            <span>الردود للأغراض التوعوية ولا تغني عن مراجعة الطبيب.</span>
          </div>
        </header>

        {/* ===== كارد الدردشة الرئيسية ===== */}
        <section className="rounded-3xl bg-white dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[calc(100vh-9rem)] md:h-[70vh]">
          {/* منطقة الرسائل */}
          <div className="flex-1 overflow-y-auto px-3 md:px-6 py-4 space-y-3 md:space-y-4">
            {messages.map((msg) => (
              <ChatBubble key={msg.id} message={msg} />
            ))}

            {isSending && (
              <div className="flex justify-start">
                <div className="max-w-xs md:max-w-sm rounded-2xl md:rounded-3xl bg-slate-100 dark:bg-slate-800 px-3 py-2 text-xs text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-pulse" />
                  <span>جاري معالجة سؤالك…</span>
                </div>
              </div>
            )}
          </div>

          {/* خط فاصل خفيف */}
          <div className="border-t border-slate-200 dark:border-slate-800" />

          {/* منطقة الإدخال + المرفقات */}
          <div className="p-3 md:p-4 space-y-3">
            {/* شريحة مرفقات إن وُجدت */}
            {attachedImageName && (
              <div className="flex items-center justify-between rounded-2xl bg-blue-50 dark:bg-slate-900 border border-blue-100 dark:border-slate-700 px-3 py-2 text-[11px] text-slate-700 dark:text-slate-100">
                <div className="flex items-center gap-2">
                  <ImageIcon size={14} className="text-blue-500" />
                  <span>صورة مرفقة: {attachedImageName}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAttachedImageName(null)}
                  className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-50 text-xs"
                  aria-label="إزالة المرفق"
                  title="إزالة المرفق"
                >
                  إزالة
                </button>
              </div>
            )}

            {/* حقل الإدخال */}
            <div className="flex items-end gap-2">
              {/* زر رفع صورة وصفة / دواء */}
              <div className="flex flex-col items-center gap-1">
                <label
                  htmlFor="chatImageUpload"
                  className="h-10 w-10 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 cursor-pointer hover:bg-blue-50 dark:hover:bg-slate-800 transition"
                  title="رفع صورة وصفة أو علبة دواء لتحليلها"
                >
                  <ImageIcon size={18} className="text-slate-600 dark:text-slate-200" />
                </label>
                <span className="text-[9px] text-slate-500 dark:text-slate-400">
                  صورة
                </span>
                <label htmlFor="drugInput" className="sr-only">اختر صورة</label>
                <input
                  id="chatImageUpload"
                  type="file"
                  title="اختر صورة"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageSelected}
                />
              </div>

              <div className="flex-1 flex items-end gap-2">
                <label htmlFor="chatInput" className="sr-only">
                  اكتب سؤالك للمساعد الطبي
                </label>
                <textarea
                  id="chatInput"
                  className="flex-1 resize-none rounded-2xl md:rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 md:px-4 py-2.5 text-xs md:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent max-h-32"
                  placeholder="اكتب سؤالك هنا مثال: هل يوجد تعارض بين دواء الضغط ودواء السكري الذي أستخدمه؟"
                  title="حقل إدخال سؤال للمساعد الطبي"
                  aria-label="حقل إدخال سؤال للمساعد الطبي"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                />

                <Button
                  type="button"
                  onClick={handleSend}
                  className="h-10 px-4 flex items-center gap-1 text-xs md:text-sm bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed"
                  disabled={isSending || (!input.trim() && !attachedImageName)}
                >
                  <Send size={16} />
                  <span>إرسال</span>
                </Button>
              </div>
            </div>

            {/* اقتراحات سريعة */}
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleChooseSuggestion(item.prompt)}
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 text-[11px] text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-800 transition"
                  title={item.label}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* تنبيه طبي أسفل الصفحة */}
        <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center pb-2">
          تنبيه مهم: المساعد الطبي الذكي يقدم معلومات توعوية فقط ولا يغني عن استشارة
          طبيب أو صيدلي مختص، خصوصاً في الحالات الحرجة أو الجرعات العالية.
        </p>
      </div>
    </div>
  );
}

/* ============= مكوّن فقاعة الرسالة ============= */

function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  const baseBubble =
    "max-w-xs md:max-w-lg rounded-2xl md:rounded-3xl px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm whitespace-pre-wrap";

  const palette =
    message.role === "assistant"
      ? message.kind === "interaction"
        ? "bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 text-slate-900 dark:text-slate-50"
        : message.kind === "translation"
        ? "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 text-slate-900 dark:text-slate-50"
        : message.kind === "warning"
        ? "bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 text-amber-900 dark:text-amber-50"
        : "bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-50"
      : "bg-blue-600 text-white dark:bg-blue-500 border border-blue-500";

  return (
    <div
      className={`flex items-start gap-2 md:gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* أيقونة المرسل */}
      {!isUser && (
        <div className="mt-0.5 h-8 w-8 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xs">
          <Bot size={18} />
        </div>
      )}

      <div className={`${baseBubble} ${palette}`}>
        {message.kind === "interaction" && (
          <p className="mb-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
            <Pill size={14} />
            <span>تحليل تداخل دوائي</span>
          </p>
        )}

        {message.kind === "translation" && (
          <p className="mb-1 text-[11px] font-semibold text-blue-700 dark:text-blue-300 flex items-center gap-1">
            <Languages size={14} />
            <span>ترجمة وصفة طبية</span>
          </p>
        )}

        {message.kind === "warning" && (
          <p className="mb-1 text-[11px] font-semibold text-amber-800 dark:text-amber-200 flex items-center gap-1">
            <AlertTriangle size={14} />
            <span>تنبيه مهم</span>
          </p>
        )}

        <p>{message.content}</p>
      </div>

      {isUser && (
        <div className="mt-0.5 h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs text-slate-800 dark:text-slate-100">
          <User size={18} />
        </div>
      )}
    </div>
  );
}

/* ============= رد تجريبي (مكان ربط الـ API) ============= */

function buildFakeAssistantReply(userMessage: ChatMessage): ChatMessage {
  const text = userMessage.content.toLowerCase();

  if (text.includes("تفاعل") || text.includes("تداخل") || text.includes("interaction")) {
    return {
      id: `a-${Date.now()}`,
      role: "assistant",
      kind: "interaction",
      createdAt: Date.now(),
      content:
        "بناءً على المعلومات التجريبية الحالية، لا يظهر تداخل خطير بين الأدوية المذكورة، " +
        "لكن يجب دائماً مراجعة طبيبك أو صيدليتك خاصة في حال وجود أمراض مزمنة مثل القلب أو الكلى.\n\n" +
        "عند الربط مع نظام الذكاء الاصطناعي وقاعدة بيانات الأدوية، سيتم تحليل التفاعلات بدقة أكبر " +
        "مع الأخذ بعين الاعتبار الجرعات والحالات الخاصة.",
    };
  }

  if (text.includes("ترجمة") || text.includes("وصفة") || text.includes("english")) {
    return {
      id: `a-${Date.now()}`,
      role: "assistant",
      kind: "translation",
      createdAt: Date.now(),
      content:
        "عند رفع صورة وصفة أجنبية وربط النظام بالذكاء الاصطناعي، سيتم:\n" +
        "1. قراءة النص من الصورة (OCR).\n" +
        "2. التعرف على أسماء الأدوية بالإنجليزية.\n" +
        "3. ترجمة أسماء الأدوية وتعليمات الاستخدام إلى العربية.\n" +
        "4. عرض تحذيرات مختصرة لكل دواء إن توفّرت.\n\n" +
        "حالياً هذه رسالة تجريبية لعرض شكل الرد النهائي فقط.",
    };
  }

  if (text.includes("metformin") || text.includes("سكر") || text.includes("سكري")) {
    return {
      id: `a-${Date.now()}`,
      role: "assistant",
      kind: "normal",
      createdAt: Date.now(),
      content:
        "دواء Metformin يُستخدم غالباً لعلاج داء السكري من النمط الثاني.\n\n" +
        "• الاستطبابات: تحسين حساسية الجسم للإنسولين وخفض سكر الدم.\n" +
        "• الجرعة الشائعة: عادة بين 500–850 ملغ مرتين أو ثلاث مرات يومياً (تُحدّد بدقة من قبل الطبيب).\n" +
        "• أهم التحذيرات: يُفضّل تناوله بعد الطعام لتخفيف اضطرابات المعدة، ويجب إعلام الطبيب في حال وجود مشاكل في الكلى أو الكبد.\n\n" +
        "هذه المعلومات للتوعية فقط ولا تعتبر وصفة طبية.",
    };
  }

  return {
    id: `a-${Date.now()}`,
    role: "assistant",
    kind: "normal",
    createdAt: Date.now(),
    content:
      "شكرًا على سؤالك 🤍\n\n" +
      "حالياً هذه نسخة تجريبية من المساعد الطبي. سيتم لاحقاً ربط هذه الدردشة " +
      "بنموذج ذكاء اصطناعي طبي وقاعدة بيانات أدوية حقيقية لتحليل سؤالك بدقة أكبر.\n\n" +
      "إلى أن يتم ذلك، يمكنك استخدام هذه الواجهة لاختبار تجربة المستخدم وشكل الردود المتوقعة.",
  };
}
