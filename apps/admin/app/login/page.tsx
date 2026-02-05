"use client";

import { useState } from "react";

export default function LoginPage() {
  const [mode, setMode] = useState<"email" | "phone">("email");

  return (
    <main className="mx-auto max-w-md px-4 py-14">
      <h1 className="text-2xl font-bold">تسجيل الدخول</h1>
      <p className="mt-2 opacity-80">إيميل/باسورد أو رقم هاتف (OTP عبر Firebase لاحقاً).</p>

      <div className="mt-6 flex gap-2">
        <button onClick={() => setMode("email")} className={`rounded-xl px-3 py-2 text-sm border ${mode==="email" ? "opacity-100" : "opacity-60"}`}>
          Email
        </button>
        <button onClick={() => setMode("phone")} className={`rounded-xl px-3 py-2 text-sm border ${mode==="phone" ? "opacity-100" : "opacity-60"}`}>
          Phone
        </button>
      </div>

      <div className="mt-6 rounded-2xl border border-black/10 dark:border-white/10 p-4">
        {mode === "email" ? (
          <form className="grid gap-3">
            <input className="rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3 py-2" placeholder="Email" />
            <input className="rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3 py-2" placeholder="Password" type="password" />
            <button className="rounded-xl px-3 py-2 border border-black/10 dark:border-white/10">Login</button>
          </form>
        ) : (
          <form className="grid gap-3">
            <input className="rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3 py-2" placeholder="Phone +964..." />
            <button className="rounded-xl px-3 py-2 border border-black/10 dark:border-white/10">Send OTP</button>
          </form>
        )}
      </div>

      <p className="mt-6 text-xs opacity-60">
        ملاحظة: هذا قالب جاهز، نربطه بالباك اند + Firebase Auth بالخطوة التالية.
      </p>
    </main>
  );
}
