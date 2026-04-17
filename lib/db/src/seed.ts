import { db } from "./index";
import {
  surahsTable, versesTable, hadithsTable, duasTable, eventsTable
} from "./schema/index";

async function seed() {
  console.log("Seeding database...");

  // ─── Surahs ─────────────────────────────────────────────────────────────────
  const surahsData = [
    { number: 1, nameArabic: "الفاتحة", nameEnglish: "The Opening", nameTransliteration: "Al-Fatiha", verseCount: 7, revelationType: "Meccan" as const, pageStart: 1, juzStart: 1 },
    { number: 2, nameArabic: "البقرة", nameEnglish: "The Cow", nameTransliteration: "Al-Baqarah", verseCount: 286, revelationType: "Medinan" as const, pageStart: 2, juzStart: 1 },
    { number: 3, nameArabic: "آل عمران", nameEnglish: "Family of Imran", nameTransliteration: "Ali 'Imran", verseCount: 200, revelationType: "Medinan" as const, pageStart: 50, juzStart: 3 },
    { number: 4, nameArabic: "النساء", nameEnglish: "The Women", nameTransliteration: "An-Nisa", verseCount: 176, revelationType: "Medinan" as const, pageStart: 77, juzStart: 4 },
    { number: 5, nameArabic: "المائدة", nameEnglish: "The Table Spread", nameTransliteration: "Al-Ma'idah", verseCount: 120, revelationType: "Medinan" as const, pageStart: 106, juzStart: 6 },
    { number: 18, nameArabic: "الكهف", nameEnglish: "The Cave", nameTransliteration: "Al-Kahf", verseCount: 110, revelationType: "Meccan" as const, pageStart: 293, juzStart: 15 },
    { number: 36, nameArabic: "يس", nameEnglish: "Ya-Sin", nameTransliteration: "Ya-Sin", verseCount: 83, revelationType: "Meccan" as const, pageStart: 440, juzStart: 22 },
    { number: 55, nameArabic: "الرحمن", nameEnglish: "The Beneficent", nameTransliteration: "Ar-Rahman", verseCount: 78, revelationType: "Medinan" as const, pageStart: 531, juzStart: 27 },
    { number: 67, nameArabic: "الملك", nameEnglish: "The Sovereignty", nameTransliteration: "Al-Mulk", verseCount: 30, revelationType: "Meccan" as const, pageStart: 562, juzStart: 29 },
    { number: 112, nameArabic: "الإخلاص", nameEnglish: "The Sincerity", nameTransliteration: "Al-Ikhlas", verseCount: 4, revelationType: "Meccan" as const, pageStart: 604, juzStart: 30 },
    { number: 113, nameArabic: "الفلق", nameEnglish: "The Daybreak", nameTransliteration: "Al-Falaq", verseCount: 5, revelationType: "Meccan" as const, pageStart: 604, juzStart: 30 },
    { number: 114, nameArabic: "الناس", nameEnglish: "Mankind", nameTransliteration: "An-Nas", verseCount: 6, revelationType: "Meccan" as const, pageStart: 604, juzStart: 30 },
  ];

  const insertedSurahs = await db.insert(surahsTable).values(surahsData).onConflictDoNothing().returning();
  console.log(`Inserted ${insertedSurahs.length} surahs`);

  // Seed verses for Al-Fatiha
  const fatiha = insertedSurahs.find(s => s.number === 1);
  if (fatiha) {
    const versesData = [
      { surahId: fatiha.id, verseNumber: 1, arabicText: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", translationEn: "In the name of Allah, the Entirely Merciful, the Especially Merciful.", transliteration: "Bismillah ir-rahman ir-raheem" },
      { surahId: fatiha.id, verseNumber: 2, arabicText: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", translationEn: "All praise is due to Allah, Lord of the worlds.", transliteration: "Alhamdu lillahi rabb il-'alamin" },
      { surahId: fatiha.id, verseNumber: 3, arabicText: "الرَّحْمَٰنِ الرَّحِيمِ", translationEn: "The Entirely Merciful, the Especially Merciful.", transliteration: "Ar-rahman ir-raheem" },
      { surahId: fatiha.id, verseNumber: 4, arabicText: "مَالِكِ يَوْمِ الدِّينِ", translationEn: "Sovereign of the Day of Recompense.", transliteration: "Maliki yawm id-deen" },
      { surahId: fatiha.id, verseNumber: 5, arabicText: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", translationEn: "It is You we worship and You we ask for help.", transliteration: "Iyyaka na'budu wa iyyaka nasta'een" },
      { surahId: fatiha.id, verseNumber: 6, arabicText: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", translationEn: "Guide us to the straight path.", transliteration: "Ihdinas siratal mustaqeem" },
      { surahId: fatiha.id, verseNumber: 7, arabicText: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", translationEn: "The path of those upon whom You have bestowed favor, not of those who have earned anger nor of those who are astray.", transliteration: "Siratal ladhina an'amta 'alayhim, ghayril maghduubi 'alayhim wa lad-daalleen" },
    ];
    await db.insert(versesTable).values(versesData).onConflictDoNothing();
    console.log("Inserted Al-Fatiha verses");
  }

  // ─── Hadiths ────────────────────────────────────────────────────────────────
  const hadithsData = [
    { collection: "Sahih Bukhari", book: "Book of Revelation", hadithNumber: "1", narrator: "Umar ibn Al-Khattab (RA)", textEnglish: "Actions are judged by intentions, so each man will have what he intended. Whoever migrated for Allah and His Messenger, his migration will be for Allah and His Messenger.", grade: "sahih" as const, topic: "Intentions" },
    { collection: "Sahih Muslim", book: "Book of Faith", hadithNumber: "8", narrator: "Umar ibn Al-Khattab (RA)", textEnglish: "Islam is built on five pillars: testifying that there is no god worthy of worship except Allah and that Muhammad is the Messenger of Allah, establishing prayer, paying zakat, making pilgrimage to the House, and fasting Ramadan.", grade: "sahih" as const, topic: "Five Pillars" },
    { collection: "Sahih Bukhari", book: "Book of Knowledge", hadithNumber: "79", narrator: "Muawiyah (RA)", textEnglish: "Whoever Allah wants good for, He gives him understanding of the religion.", grade: "sahih" as const, topic: "Knowledge" },
    { collection: "Sahih Muslim", book: "Book of Virtue", hadithNumber: "2564", narrator: "Abu Hurairah (RA)", textEnglish: "When a person dies, his deeds come to an end except for three: ongoing charity, knowledge that is benefited from, and a righteous child who prays for him.", grade: "sahih" as const, topic: "Charity" },
    { collection: "Sunan Abu Dawud", book: "Book of Prayer", hadithNumber: "1297", narrator: "Abu Hurairah (RA)", textEnglish: "The nearest a servant comes to his Lord is when he is prostrating himself in prayer, so increase in supplication when in prostration.", grade: "sahih" as const, topic: "Prayer" },
    { collection: "Sahih Bukhari", book: "Book of Good Manners", hadithNumber: "6018", narrator: "Abu Hurairah (RA)", textEnglish: "The most complete of the believers in faith is the one with the best character among them, and the best of you are those who are best to their women.", grade: "sahih" as const, topic: "Character" },
    { collection: "Sahih Muslim", book: "Book of Dhikr", hadithNumber: "2675", narrator: "Abu Hurairah (RA)", textEnglish: "Allah the Almighty says: I am as My servant thinks I am, and I am with him when he mentions Me.", textArabic: "إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ", grade: "sahih" as const, topic: "Tawakkul" },
    { collection: "Sunan Ibn Majah", book: "Book of Zuhd", hadithNumber: "4102", narrator: "Ibn Umar (RA)", textEnglish: "Be in this world as if you were a stranger or a traveler along a path.", grade: "sahih" as const, topic: "Zuhd" },
  ];

  await db.insert(hadithsTable).values(hadithsData).onConflictDoNothing();
  console.log("Inserted hadiths");

  // ─── Duas ───────────────────────────────────────────────────────────────────
  const duasData = [
    { title: "Dua for Beginning Something", arabicText: "بِسْمِ اللَّهِ", transliteration: "Bismillah", translation: "In the name of Allah", category: "Daily", source: "Quran 1:1", isFeatured: true },
    { title: "Morning Remembrance", arabicText: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ", transliteration: "Asbahna wa asbahal mulku lillah", translation: "We have reached the morning and at this very time unto Allah belongs all sovereignty.", category: "Morning & Evening", source: "Sahih Muslim", isFeatured: true },
    { title: "Evening Remembrance", arabicText: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ", transliteration: "Amsayna wa amsal mulku lillah", translation: "We have reached the evening and at this very time unto Allah belongs all sovereignty.", category: "Morning & Evening", isFeatured: false },
    { title: "Dua Before Eating", arabicText: "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ", transliteration: "Allahumma barik lana fima razaqtana waqina 'adhab an-nar", translation: "O Allah, bless us in what You have provided for us and protect us from the punishment of the Fire.", category: "Food & Drink", source: "Ibn Al-Sunni", isFeatured: false },
    { title: "Dua When Anxious", arabicText: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", transliteration: "Hasbunallahu wa ni'mal wakeel", translation: "Allah is sufficient for us, and He is the best disposer of affairs.", category: "Hardship", source: "Quran 3:173", isFeatured: true },
    { title: "Dua for Forgiveness", arabicText: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ", transliteration: "Rabbighfir li wa tub 'alayya innaka antat-tawwab ur-raheem", translation: "My Lord, forgive me and accept my repentance. Surely You are the Most Repenting, Most Merciful.", category: "Forgiveness", source: "Sunan Abu Dawud", isFeatured: true },
    { title: "Dua for Entering Mosque", arabicText: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", transliteration: "Allahummaf-tah li abwaba rahmatik", translation: "O Allah, open the gates of Your mercy for me.", category: "Prayer", source: "Sahih Muslim", isFeatured: false },
    { title: "Dua for Knowledge", arabicText: "رَبِّ زِدْنِي عِلْمًا", transliteration: "Rabbi zidni 'ilma", translation: "My Lord, increase me in knowledge.", category: "Knowledge", source: "Quran 20:114", isFeatured: true },
    { title: "Dua for Parents", arabicText: "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", transliteration: "Rabbir hamhuma kama rabbayani sagheera", translation: "My Lord, have mercy upon them as they brought me up when I was small.", category: "Family", source: "Quran 17:24", isFeatured: true },
    { title: "Dua for Traveling", arabicText: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ", transliteration: "Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrineen", translation: "Glory be to the One who has subjected this to us, and we were not capable of doing so.", category: "Travel", source: "Quran 43:13", isFeatured: false },
  ];

  await db.insert(duasTable).values(duasData).onConflictDoNothing();
  console.log("Inserted duas");

  // ─── Events ─────────────────────────────────────────────────────────────────
  const eventsData = [
    { title: "Weekly Tafsir Circle: Surah Yusuf", description: "Join us for an in-depth study of Surah Yusuf, exploring the beautiful lessons of patience, resilience, and family dynamics.", date: "Every Friday", time: "7:00 PM - 8:30 PM EST", location: "Online via Zoom", type: "virtual" as const, attendeeCount: 120, isActive: true },
    { title: "Youth Halaqa: Navigating High School & College", description: "A safe space for Muslim youth to discuss challenges, seek Islamic guidance, and build community with peers.", date: "May 15, 2025", time: "3:00 PM - 5:00 PM EST", location: "Hablullah Community Center, NY", type: "in_person" as const, attendeeCount: 45, maxAttendees: 60, isActive: true },
    { title: "Sisters Quran Memorization Bootcamp", description: "An intensive weekend retreat focused on Quran memorization techniques, tajweed, and spiritual development for sisters.", date: "June 7-8, 2025", time: "9:00 AM - 6:00 PM", location: "Islamic Center of New Jersey", type: "in_person" as const, attendeeCount: 30, maxAttendees: 50, isActive: true },
    { title: "Ask the Scholar: Live Q&A Session", description: "Monthly live Q&A with qualified scholars. Submit your questions in advance or ask live during the session.", date: "Last Sunday of every month", time: "8:00 PM EST", location: "YouTube Live & Zoom", type: "virtual" as const, attendeeCount: 500, isActive: true },
  ];

  await db.insert(eventsTable).values(eventsData).onConflictDoNothing();
  console.log("Inserted events");

  console.log("Database seeding complete!");
  process.exit(0);
}

seed().catch(err => {
  console.error("Seed error:", err);
  process.exit(1);
});
