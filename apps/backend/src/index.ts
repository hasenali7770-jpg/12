import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

dotenv.config();

const app = express();
const prisma = new PrismaClient();

const PORT = Number(process.env.PORT || 4000);
const CORS_ORIGIN = (process.env.CORS_ORIGIN || "").split(",").map(s => s.trim()).filter(Boolean);

app.use(cors({ origin: CORS_ORIGIN.length ? CORS_ORIGIN : true }));
app.use(express.json({ limit: "10mb" }));

app.get("/health", (_req, res) => res.json({ ok: true }));

// ----- Courses CRUD (minimal) -----
const courseCreateSchema = z.object({
  titleAr: z.string().min(2),
  titleEn: z.string().optional().nullable(),
  descriptionAr: z.string().optional().nullable(),
  descriptionEn: z.string().optional().nullable(),
  price: z.number().int().min(0).default(0),
  currency: z.string().default("IQD"),
  coverImageUrl: z.string().url().optional().nullable(),
  isPublished: z.boolean().default(false)
});

app.get("/api/courses", async (_req, res) => {
  const courses = await prisma.course.findMany({ orderBy: { createdAt: "desc" } });
  res.json(courses);
});

app.post("/api/courses", async (req, res) => {
  const parsed = courseCreateSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const created = await prisma.course.create({ data: parsed.data });
  res.json(created);
});

app.put("/api/courses/:id", async (req, res) => {
  const id = String(req.params.id);
  const parsed = courseCreateSchema.partial().safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const updated = await prisma.course.update({ where: { id }, data: parsed.data });
  res.json(updated);
});

app.delete("/api/courses/:id", async (req, res) => {
  const id = String(req.params.id);
  await prisma.course.delete({ where: { id } });
  res.json({ ok: true });
});

// ----- Site text -----
const siteTextSchema = z.object({ key: z.string().min(2), ar: z.string().min(1), en: z.string().optional().nullable() });

app.get("/api/site-text", async (_req, res) => {
  const items = await prisma.siteText.findMany({ orderBy: { key: "asc" } });
  res.json(items);
});

app.put("/api/site-text", async (req, res) => {
  const parsed = siteTextSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const item = await prisma.siteText.upsert({
    where: { key: parsed.data.key },
    update: { ar: parsed.data.ar, en: parsed.data.en ?? undefined },
    create: { key: parsed.data.key, ar: parsed.data.ar, en: parsed.data.en ?? undefined }
  });
  res.json(item);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
