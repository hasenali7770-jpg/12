async function getCourses() {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000";
  const res = await fetch(`${base}/api/courses`, { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export default async function CoursesPage() {
  const courses = await getCourses();
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-bold">الدورات</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c: any) => (
          <div key={c.id} className="rounded-2xl border border-black/10 dark:border-white/10 p-4">
            <div className="font-semibold">{c.titleAr}</div>
            <div className="mt-1 text-sm opacity-80">{c.price} {c.currency}</div>
            <div className="mt-2 text-xs opacity-60">{c.isPublished ? "منشور" : "غير منشور"}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
