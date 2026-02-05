export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">منصة اسراء النور</h1>
      <p className="mt-3 opacity-80">
        هذا قالب جاهز للربط مع لوحة التحكم والباك اند (API).
      </p>
      <div className="mt-8 rounded-2xl border border-black/10 dark:border-white/10 p-5">
        <h2 className="text-xl font-semibold">ملاحظة</h2>
        <p className="mt-2 opacity-80">
          الداتا هنا تجي من API: <code>/api/courses</code>
        </p>
      </div>
      <footer className="mt-14 text-sm opacity-70">
        Developed by <a className="underline" href={process.env.NEXT_PUBLIC_DEVELOPER_URL || "#"} target="_blank">
          {process.env.NEXT_PUBLIC_DEVELOPER_NAME || "Hassan Ali"}
        </a>
      </footer>
    </main>
  );
}
