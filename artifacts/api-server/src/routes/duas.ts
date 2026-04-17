import { Router } from "express";
import { db } from "@workspace/db";
import { duasTable } from "@workspace/db/schema";
import { eq, ilike, or } from "drizzle-orm";

const router = Router();

// GET /api/duas
router.get("/duas", async (req, res) => {
  try {
    const { q, category } = req.query as Record<string, string>;
    let duas;
    if (category) {
      duas = await db.select().from(duasTable).where(eq(duasTable.category, category));
    } else if (q) {
      duas = await db.select().from(duasTable).where(
        or(ilike(duasTable.title, `%${q}%`), ilike(duasTable.translation, `%${q}%`))
      );
    } else {
      duas = await db.select().from(duasTable).orderBy(duasTable.category);
    }
    res.json({ duas });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/duas/:id
router.get("/duas/:id", async (req, res) => {
  try {
    const [dua] = await db.select().from(duasTable).where(eq(duasTable.id, parseInt(req.params.id)));
    if (!dua) return res.status(404).json({ error: "Dua not found" });
    res.json({ dua });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
