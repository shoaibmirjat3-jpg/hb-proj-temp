import { Router } from "express";
import { db } from "@workspace/db";
import { eventsTable, eventRegistrationsTable, insertEventRegistrationSchema } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router = Router();

// GET /api/events
router.get("/events", async (req, res) => {
  try {
    const events = await db.select().from(eventsTable).where(eq(eventsTable.isActive, true));
    res.json({ events });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/events/:id
router.get("/events/:id", async (req, res) => {
  try {
    const [event] = await db.select().from(eventsTable).where(eq(eventsTable.id, parseInt(req.params.id)));
    if (!event) return res.status(404).json({ error: "Event not found" });
    res.json({ event });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

// POST /api/events/:id/register
router.post("/events/:id/register", async (req, res) => {
  try {
    const eventId = parseInt(req.params.id);
    const [event] = await db.select().from(eventsTable).where(eq(eventsTable.id, eventId));
    if (!event) return res.status(404).json({ error: "Event not found" });

    const parsed = insertEventRegistrationSchema
      .omit({ userId: true })
      .safeParse({ ...req.body, eventId });

    if (!parsed.success) return res.status(400).json({ error: "Invalid input", details: parsed.error.issues });

    const [registration] = await db.insert(eventRegistrationsTable).values(parsed.data).returning();

    // Increment attendee count
    await db.update(eventsTable)
      .set({ attendeeCount: (event.attendeeCount ?? 0) + 1 })
      .where(eq(eventsTable.id, eventId));

    res.status(201).json({ registration });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
