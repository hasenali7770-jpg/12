export default function Dashboard() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-black/10 dark:border-white/10 p-4">
          <div className="font-semibold">Courses</div>
          <div className="mt-1 text-sm opacity-80">إدارة الكورسات (قريباً CRUD كامل).</div>
        </div>
        <div className="rounded-2xl border border-black/10 dark:border-white/10 p-4">
          <div className="font-semibold">Site Text</div>
          <div className="mt-1 text-sm opacity-80">تعديل النصوص والعبارات (AR/EN).</div>
        </div>
      </div>
    </main>
  );
}
