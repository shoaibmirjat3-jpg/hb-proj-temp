import { Router } from "express";
import { db } from "@workspace/db";
import { hadithsTable } from "@workspace/db/schema";
import { ilike, or, eq } from "drizzle-orm";

const router = Router();

// GET /api/hadiths
router.get("/hadiths", async (req, res) => {
  try {
    const { q, collection, topic, limit = "20", offset = "0" } = req.query as Record<string, string>;
    let query = db.select().from(hadithsTable);
    const conditions = [];
    if (q) conditions.push(or(ilike(hadithsTable.textEnglish, `%${q}%`), ilike(hadithsTable.narrator, `%${q}%`)));
    if (collection) conditions.push(eq(hadithsTable.collection, collection));
    if (topic) conditions.push(ilike(hadithsTable.topic, `%${topic}%`));
    const hadiths = await db.select().from(hadithsTable)
      .where(conditions.length ? (conditions.length === 1 ? conditions[0] : or(...conditions)) : undefined)
      .limit(parseInt(limit))
      .offset(parseInt(offset));
    res.json({ hadiths });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/hadiths/:id
router.get("/hadiths/:id", async (req, res) => {
  try {
    const [hadith] = await db.select().from(hadithsTable).where(eq(hadithsTable.id, parseInt(req.params.id)));
    if (!hadith) return res.status(404).json({ error: "Hadith not found" });
    res.json({ hadith });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
