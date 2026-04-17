import { Router } from "express";
import { db } from "@workspace/db";
import { surahsTable, versesTable } from "@workspace/db/schema";
import { eq, ilike, or } from "drizzle-orm";

const router = Router();

// GET /api/surahs
router.get("/surahs", async (req, res) => {
  try {
    const { q } = req.query;
    let surahs;
    if (q && typeof q === "string") {
      surahs = await db.select().from(surahsTable).where(
        or(
          ilike(surahsTable.nameEnglish, `%${q}%`),
          ilike(surahsTable.nameTransliteration, `%${q}%`)
        )
      );
    } else {
      surahs = await db.select().from(surahsTable).orderBy(surahsTable.number);
    }
    res.json({ surahs });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/surahs/:number
router.get("/surahs/:number", async (req, res) => {
  try {
    const number = parseInt(req.params.number);
    const [surah] = await db.select().from(surahsTable).where(eq(surahsTable.number, number));
    if (!surah) return res.status(404).json({ error: "Surah not found" });
    const verses = await db.select().from(versesTable).where(eq(versesTable.surahId, surah.id));
    res.json({ surah, verses });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
