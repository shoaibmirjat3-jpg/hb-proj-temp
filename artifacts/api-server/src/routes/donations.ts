import { Router } from "express";
import { db } from "@workspace/db";
import { donationsTable, insertDonationSchema } from "@workspace/db/schema";

const router = Router();

// POST /api/donations
router.post("/donations", async (req, res) => {
  try {
    const parsed = insertDonationSchema.omit({ userId: true }).safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid input", details: parsed.error.issues });

    const [donation] = await db.insert(donationsTable).values(parsed.data).returning({
      id: donationsTable.id,
      name: donationsTable.name,
      amount: donationsTable.amount,
      frequency: donationsTable.frequency,
      createdAt: donationsTable.createdAt,
    });

    res.status(201).json({ donation, message: "JazakAllah Khayran! Your donation has been recorded." });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/donations/stats
router.get("/donations/stats", async (req, res) => {
  try {
    const donations = await db.select().from(donationsTable);
    const total = donations.reduce((sum, d) => sum + parseFloat(d.amount), 0);
    res.json({ totalDonations: donations.length, totalAmount: total.toFixed(2) });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
