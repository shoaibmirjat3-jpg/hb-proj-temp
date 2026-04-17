import {
  pgTable, serial, text, integer, timestamp, boolean,
  decimal, pgEnum, varchar
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

// ─── Enums ────────────────────────────────────────────────────────────────────
export const userRoleEnum = pgEnum("user_role", ["user", "admin", "scholar"]);
export const revelationTypeEnum = pgEnum("revelation_type", ["Meccan", "Medinan"]);
export const eventTypeEnum = pgEnum("event_type", ["virtual", "in_person", "hybrid"]);
export const donationFrequencyEnum = pgEnum("donation_frequency", ["one_time", "monthly"]);
export const hadithGradeEnum = pgEnum("hadith_grade", ["sahih", "hasan", "daif", "maudu"]);

// ─── Users ────────────────────────────────────────────────────────────────────
export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  avatar: text("avatar"),
  role: userRoleEnum("role").default("user").notNull(),
  isVerified: boolean("is_verified").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export const insertUserSchema = createInsertSchema(usersTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof usersTable.$inferSelect;

// ─── Surahs ───────────────────────────────────────────────────────────────────
export const surahsTable = pgTable("surahs", {
  id: serial("id").primaryKey(),
  number: integer("number").notNull().unique(),
  nameArabic: text("name_arabic").notNull(),
  nameEnglish: text("name_english").notNull(),
  nameTransliteration: text("name_transliteration").notNull(),
  verseCount: integer("verse_count").notNull(),
  revelationType: revelationTypeEnum("revelation_type").notNull(),
  pageStart: integer("page_start"),
  juzStart: integer("juz_start"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const insertSurahSchema = createInsertSchema(surahsTable).omit({ id: true, createdAt: true });
export type InsertSurah = z.infer<typeof insertSurahSchema>;
export type Surah = typeof surahsTable.$inferSelect;

// ─── Verses ───────────────────────────────────────────────────────────────────
export const versesTable = pgTable("verses", {
  id: serial("id").primaryKey(),
  surahId: integer("surah_id").notNull().references(() => surahsTable.id),
  verseNumber: integer("verse_number").notNull(),
  arabicText: text("arabic_text").notNull(),
  translationEn: text("translation_en").notNull(),
  transliteration: text("transliteration"),
  audioUrl: text("audio_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const insertVerseSchema = createInsertSchema(versesTable).omit({ id: true, createdAt: true });
export type InsertVerse = z.infer<typeof insertVerseSchema>;
export type Verse = typeof versesTable.$inferSelect;

// ─── Hadiths ──────────────────────────────────────────────────────────────────
export const hadithsTable = pgTable("hadiths", {
  id: serial("id").primaryKey(),
  collection: varchar("collection", { length: 100 }).notNull(),
  book: varchar("book", { length: 150 }),
  hadithNumber: varchar("hadith_number", { length: 30 }),
  narrator: text("narrator"),
  textArabic: text("text_arabic"),
  textEnglish: text("text_english").notNull(),
  grade: hadithGradeEnum("grade").default("sahih"),
  topic: varchar("topic", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const insertHadithSchema = createInsertSchema(hadithsTable).omit({ id: true, createdAt: true });
export type InsertHadith = z.infer<typeof insertHadithSchema>;
export type Hadith = typeof hadithsTable.$inferSelect;

// ─── Duas ─────────────────────────────────────────────────────────────────────
export const duasTable = pgTable("duas", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  arabicText: text("arabic_text").notNull(),
  transliteration: text("transliteration").notNull(),
  translation: text("translation").notNull(),
  category: varchar("category", { length: 80 }).notNull(),
  source: text("source"),
  isFeatured: boolean("is_featured").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const insertDuaSchema = createInsertSchema(duasTable).omit({ id: true, createdAt: true });
export type InsertDua = z.infer<typeof insertDuaSchema>;
export type Dua = typeof duasTable.$inferSelect;

// ─── Events ───────────────────────────────────────────────────────────────────
export const eventsTable = pgTable("events", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description").notNull(),
  date: varchar("date", { length: 30 }).notNull(),
  time: varchar("time", { length: 50 }),
  location: text("location"),
  type: eventTypeEnum("type").default("virtual").notNull(),
  attendeeCount: integer("attendee_count").default(0),
  maxAttendees: integer("max_attendees"),
  imageUrl: text("image_url"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const insertEventSchema = createInsertSchema(eventsTable).omit({ id: true, createdAt: true });
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type Event = typeof eventsTable.$inferSelect;

// ─── Event Registrations ──────────────────────────────────────────────────────
export const eventRegistrationsTable = pgTable("event_registrations", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id").notNull().references(() => eventsTable.id),
  userId: integer("user_id").references(() => usersTable.id),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const insertEventRegistrationSchema = createInsertSchema(eventRegistrationsTable).omit({ id: true, createdAt: true });
export type InsertEventRegistration = z.infer<typeof insertEventRegistrationSchema>;
export type EventRegistration = typeof eventRegistrationsTable.$inferSelect;

// ─── Donations ────────────────────────────────────────────────────────────────
export const donationsTable = pgTable("donations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => usersTable.id),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  frequency: donationFrequencyEnum("frequency").default("one_time").notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const insertDonationSchema = createInsertSchema(donationsTable).omit({ id: true, createdAt: true });
export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type Donation = typeof donationsTable.$inferSelect;
