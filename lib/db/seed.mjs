import pg from "pg";

const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function seed() {
  const client = await pool.connect();
  try {
    console.log("Seeding database...");

    // Surahs
    const surahs = [
      [1, "الفاتحة", "The Opening", "Al-Fatiha", 7, "Meccan", 1, 1],
      [2, "البقرة", "The Cow", "Al-Baqarah", 286, "Medinan", 2, 1],
      [3, "آل عمران", "Family of Imran", "Ali 'Imran", 200, "Medinan", 50, 3],
      [4, "النساء", "The Women", "An-Nisa", 176, "Medinan", 77, 4],
      [5, "المائدة", "The Table Spread", "Al-Ma'idah", 120, "Medinan", 106, 6],
      [18, "الكهف", "The Cave", "Al-Kahf", 110, "Meccan", 293, 15],
      [36, "يس", "Ya-Sin", "Ya-Sin", 83, "Meccan", 440, 22],
      [55, "الرحمن", "The Beneficent", "Ar-Rahman", 78, "Medinan", 531, 27],
      [67, "الملك", "The Sovereignty", "Al-Mulk", 30, "Meccan", 562, 29],
      [112, "الإخلاص", "The Sincerity", "Al-Ikhlas", 4, "Meccan", 604, 30],
      [113, "الفلق", "The Daybreak", "Al-Falaq", 5, "Meccan", 604, 30],
      [114, "الناس", "Mankind", "An-Nas", 6, "Meccan", 604, 30],
    ];

    for (const [num, ar, en, tr, vc, rt, ps, js] of surahs) {
      await client.query(
        `INSERT INTO surahs (number, name_arabic, name_english, name_transliteration, verse_count, revelation_type, page_start, juz_start)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT (number) DO NOTHING`,
        [num, ar, en, tr, vc, rt, ps, js]
      );
    }
    console.log("✓ Surahs inserted");

    // Verses for Al-Fatiha
    const { rows: [fatiha] } = await client.query("SELECT id FROM surahs WHERE number = 1");
    if (fatiha) {
      const verses = [
        [1, "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", "In the name of Allah, the Entirely Merciful, the Especially Merciful.", "Bismillah ir-rahman ir-raheem"],
        [2, "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", "All praise is due to Allah, Lord of the worlds.", "Alhamdu lillahi rabb il-alamin"],
        [3, "الرَّحْمَٰنِ الرَّحِيمِ", "The Entirely Merciful, the Especially Merciful.", "Ar-rahman ir-raheem"],
        [4, "مَالِكِ يَوْمِ الدِّينِ", "Sovereign of the Day of Recompense.", "Maliki yawm id-deen"],
        [5, "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", "It is You we worship and You we ask for help.", "Iyyaka na'budu wa iyyaka nasta'een"],
        [6, "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", "Guide us to the straight path.", "Ihdinas siratal mustaqeem"],
        [7, "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", "The path of those upon whom You have bestowed favor, not of those who have earned anger nor of those who are astray.", "Siratal ladhina an'amta alayhim, ghayril maghduubi alayhim wa lad-daalleen"],
      ];
      for (const [vn, at, te, tl] of verses) {
        await client.query(
          `INSERT INTO verses (surah_id, verse_number, arabic_text, translation_en, transliteration)
           VALUES ($1,$2,$3,$4,$5) ON CONFLICT DO NOTHING`,
          [fatiha.id, vn, at, te, tl]
        );
      }
      console.log("✓ Al-Fatiha verses inserted");
    }

    // Hadiths
    const hadiths = [
      ["Sahih Bukhari", "Book of Revelation", "1", "Umar ibn Al-Khattab (RA)", "Actions are judged by intentions, so each man will have what he intended.", "sahih", "Intentions"],
      ["Sahih Muslim", "Book of Faith", "8", "Umar ibn Al-Khattab (RA)", "Islam is built on five pillars: testifying there is no god but Allah, establishing prayer, paying zakat, making pilgrimage, and fasting Ramadan.", "sahih", "Five Pillars"],
      ["Sahih Bukhari", "Book of Knowledge", "79", "Muawiyah (RA)", "Whoever Allah wants good for, He gives him understanding of the religion.", "sahih", "Knowledge"],
      ["Sahih Muslim", "Book of Virtue", "2564", "Abu Hurairah (RA)", "When a person dies, his deeds come to an end except for three: ongoing charity, knowledge that is benefited from, and a righteous child who prays for him.", "sahih", "Charity"],
      ["Sunan Abu Dawud", "Book of Prayer", "1297", "Abu Hurairah (RA)", "The nearest a servant comes to his Lord is when he is prostrating himself in prayer, so increase in supplication when in prostration.", "sahih", "Prayer"],
      ["Sahih Bukhari", "Book of Good Manners", "6018", "Abu Hurairah (RA)", "The most complete of the believers in faith is the one with the best character among them.", "sahih", "Character"],
      ["Sahih Muslim", "Book of Dhikr", "2675", "Abu Hurairah (RA)", "Allah the Almighty says: I am as My servant thinks I am, and I am with him when he mentions Me.", "sahih", "Tawakkul"],
      ["Sunan Ibn Majah", "Book of Zuhd", "4102", "Ibn Umar (RA)", "Be in this world as if you were a stranger or a traveler along a path.", "sahih", "Zuhd"],
    ];
    for (const [col, book, num, narrator, text, grade, topic] of hadiths) {
      await client.query(
        `INSERT INTO hadiths (collection, book, hadith_number, narrator, text_english, grade, topic)
         VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [col, book, num, narrator, text, grade, topic]
      );
    }
    console.log("✓ Hadiths inserted");

    // Duas
    const duas = [
      ["Dua for Beginning Something", "بِسْمِ اللَّهِ", "Bismillah", "In the name of Allah", "Daily", "Quran 1:1", true],
      ["Morning Remembrance", "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ", "Asbahna wa asbahal mulku lillah", "We have reached the morning and at this very time unto Allah belongs all sovereignty.", "Morning & Evening", "Sahih Muslim", true],
      ["Evening Remembrance", "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ", "Amsayna wa amsal mulku lillah", "We have reached the evening and at this very time unto Allah belongs all sovereignty.", "Morning & Evening", null, false],
      ["Dua Before Eating", "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا", "Allahumma barik lana fima razaqtana", "O Allah, bless us in what You have provided for us and protect us from the punishment of the Fire.", "Food & Drink", "Ibn Al-Sunni", false],
      ["Dua When Anxious", "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", "Hasbunallahu wa ni'mal wakeel", "Allah is sufficient for us, and He is the best disposer of affairs.", "Hardship", "Quran 3:173", true],
      ["Dua for Forgiveness", "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ", "Rabbighfir li wa tub alayya", "My Lord, forgive me and accept my repentance. Surely You are the Most Repenting, Most Merciful.", "Forgiveness", "Sunan Abu Dawud", true],
      ["Dua for Entering Mosque", "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ", "Allahummaf-tah li abwaba rahmatik", "O Allah, open the gates of Your mercy for me.", "Prayer", "Sahih Muslim", false],
      ["Dua for Knowledge", "رَبِّ زِدْنِي عِلْمًا", "Rabbi zidni ilma", "My Lord, increase me in knowledge.", "Knowledge", "Quran 20:114", true],
      ["Dua for Parents", "رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", "Rabbir hamhuma kama rabbayani sagheera", "My Lord, have mercy upon them as they brought me up when I was small.", "Family", "Quran 17:24", true],
      ["Dua for Traveling", "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا", "Subhanal-ladhi sakhkhara lana hadha", "Glory be to the One who has subjected this to us.", "Travel", "Quran 43:13", false],
    ];
    for (const [title, ar, tl, tr, cat, src, feat] of duas) {
      await client.query(
        `INSERT INTO duas (title, arabic_text, transliteration, translation, category, source, is_featured)
         VALUES ($1,$2,$3,$4,$5,$6,$7)`,
        [title, ar, tl, tr, cat, src, feat]
      );
    }
    console.log("✓ Duas inserted");

    // Events
    const events = [
      ["Weekly Tafsir Circle: Surah Yusuf", "Join us for an in-depth study of Surah Yusuf, exploring the beautiful lessons of patience, resilience, and family dynamics.", "Every Friday", "7:00 PM - 8:30 PM EST", "Online via Zoom", "virtual", 120, null],
      ["Youth Halaqa: Navigating High School & College", "A safe space for Muslim youth to discuss challenges, seek Islamic guidance, and build community.", "May 15, 2025", "3:00 PM - 5:00 PM EST", "Hablullah Community Center, NY", "in_person", 45, 60],
      ["Sisters Quran Memorization Bootcamp", "An intensive weekend retreat focused on Quran memorization techniques, tajweed, and spiritual development.", "June 7-8, 2025", "9:00 AM - 6:00 PM", "Islamic Center of New Jersey", "in_person", 30, 50],
      ["Ask the Scholar: Live Q&A Session", "Monthly live Q&A with qualified scholars. Submit your questions in advance or ask live during the session.", "Last Sunday of every month", "8:00 PM EST", "YouTube Live & Zoom", "virtual", 500, null],
    ];
    for (const [title, desc, date, time, loc, type, att, max] of events) {
      await client.query(
        `INSERT INTO events (title, description, date, time, location, type, attendee_count, max_attendees, is_active)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,true)`,
        [title, desc, date, time, loc, type, att, max]
      );
    }
    console.log("✓ Events inserted");

    console.log("\n Database seeding complete!");
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch(err => { console.error("Seed error:", err); process.exit(1); });
