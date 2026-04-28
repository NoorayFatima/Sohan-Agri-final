/**
 * Sohan-Agri: Multilingual Disease Knowledge Base
 * Mapping AI Labels to Detailed Treatment & Prevention


const KNOWLEDGE_BASE = {
    // === CORN (MAIZE) ===
    "Maize Blight": {
        en: { 
            prevention: "• Use resistant hybrids (e.g., Pioneer). \n• Rotate crops with legumes. \n• Ensure 12-15 inch plant spacing.",
            treatment: "• Spray Mancozeb (2.5g/L) at first sign. \n• Apply Tilt (250 EC) if spreading. \n• Burn infected lower leaves."
        },
        ur: {
            prevention: "• مدافعت رکھنے والی اقسام (جیسے پائینیر) کاشت کریں۔ \n• فصلوں کا ہیر پھیر کریں۔ \n• پودوں میں 12 سے 15 انچ فاصلہ رکھیں۔",
            treatment: "• مینکوزیب (2.5 گرام) کا سپرے کریں۔ \n• زیادہ حملے کی صورت میں ٹیلٹ (250 EC) استعمال کریں۔ \n• متاثرہ نچلے پتے جلا دیں۔"
        }
    },
    "Common Rust": {
        en: { prevention: "• Plant early in the season. \n• Use balanced Potash to strengthen leaves.", treatment: "• Spray Azoxystrobin based fungicides. \n• Avoid excessive Nitrogen." },
        ur: { prevention: "• فصل کی بروقت کاشت یقینی بنائیں۔ \n• پوٹاش کا متوازن استعمال کریں۔", treatment: "• ایزوکسیسٹروبن والے زہروں کا سپرے کریں۔ \n• نائٹروجن کا زیادہ استعمال نہ کریں۔" }
    },
    "Gray Leaf Spot": {
        en: { prevention: "• Deep plowing to bury crop residue. \n• Improve field drainage.", treatment: "• Use Pyraclostrobin or Propiconazole. \n• Monitor daily during humid weather." },
        ur: { prevention: "• باقیات دبانے کے لیے گہرا ہل چلائیں۔ \n• نکاسِ آب کا نظام بہتر بنائیں۔", treatment: "• پائراکلو سٹروبن یا پروپیکونازول کا سپرے کریں۔ \n• نمی والے موسم میں روزانہ معائنہ کریں۔" }
    },

    // === COTTON ===
    "Bacterial Blight": {
        en: { prevention: "• Use acid-delinted seeds. \n• Avoid nitrogen overdose.", treatment: "• Spray Copper Oxychloride + Streptomycin. \n• Stop irrigation during heavy rains." },
        ur: { prevention: "• تیزاب سے صاف شدہ بیج استعمال کریں۔ \n• نائٹروجن کا زیادہ استعمال نہ کریں۔", treatment: "• کاپر آکسی کلورائیڈ اور اسٹریپٹومائسن کا سپرے کریں۔ \n• بارشوں میں پانی روک دیں۔" }
    },
    "Curl Virus": {
        en: { prevention: "• Eradicate 'Kangi Booti' weeds. \n• Use sticky traps for Whitefly.", treatment: "• Control Whitefly with Imidacloprid. \n• Uproot and bury severely stunted plants." },
        ur: { prevention: "• کنگھی بوٹی اور جڑی بوٹیاں ختم کریں۔ \n• سفید مکھی کے لیے پیلے کارڈ لگائیں۔", treatment: "• امیڈاکلوپرڈ سے سفید مکھی کنٹرول کریں۔ \n• شدید متاثرہ پودے اکھاڑ کر دبا دیں۔" }
    },
    "Fusarium Wilt": {
        en: { prevention: "• Solarize soil before planting. \n• Use high Potash levels.", treatment: "• Drench soil with Carbendazim. \n• Improve drainage to prevent root rot." },
        ur: { prevention: "• کاشت سے پہلے زمین کو دھوپ لگوائیں۔ \n• پوٹاش کی زیادہ مقدار استعمال کریں۔", treatment: "• کاربینڈازم سے جڑوں کے پاس ڈرینچنگ کریں۔ \n• پانی کا نکاس بہتر بنائیں۔" }
    },
    "Leaf Reddening": {
        en: { prevention: "• Test soil for Magnesium deficiency. \n• Maintain consistent moisture.", treatment: "• Spray Magnesium Sulfate (2%) + Urea. \n• Ensure plants are not water-stressed." },
        ur: { prevention: "• میگنیشیم کی کمی کا ٹیسٹ کروائیں۔ \n• زمین میں نمی برقرار رکھیں۔", treatment: "• میگنیشیم سلفیٹ (2%) اور یوریا کا سپرے کریں۔ \n• پودوں پر پانی کی کمی نہ ہونے دیں۔" },
    },
    "Target spot": {
        en: { prevention: "• Reduce canopy density for airflow. \n• Avoid excessive irrigation.", treatment: "• Use Fluxapyroxad or Pyraclostrobin. \n• Apply fungicides before full canopy closure." },
        ur: { prevention: "• ہوا کی نکاسی کے لیے پودوں کا ہجوم کم کریں۔ \n• ضرورت سے زیادہ پانی نہ دیں۔", treatment: "• فلوکسایپائروکسیڈ یا پائراکلو سٹروبن کا سپرے کریں۔" }
    },

    // === MANGO ===
    "Anthracnose": {
        en: { prevention: "• Prune dead twigs after harvest. \n• Clean tools with alcohol.", treatment: "• Spray Copper Oxychloride (3g/L). \n• Use Carbendazim if spots appear on fruit." },
        ur: { prevention: "• کٹائی کے بعد خشک شاخیں کاٹ دیں۔ \n• اوزاروں کو الکحل سے صاف کریں۔", treatment: "• کاپر آکسی کلورائیڈ (3 گرام) کا سپرے کریں۔ \n• پھل پر دھبوں کی صورت میں کاربینڈازم استعمال کریں۔" }
    },
    "Bacterial Canker": {
        en: { prevention: "• Windbreaks around orchards. \n• Use disease-free saplings.", treatment: "• Spray Bordeaux mixture (1%). \n• Remove and burn heavily cankered limbs." },
        ur: { prevention: "• باغ کے گرد باڑ لگائیں۔ \n• بیماری سے پاک پودے لگائیں۔", treatment: "• بورڈو مکسچر (1%) کا سپرے کریں۔ \n• زیادہ متاثرہ شاخیں کاٹ کر جلا دیں۔" }
    },
    "Die Back": {
        en: { prevention: "• Prune 3 inches below dead wood. \n• Apply Bordeaux paste on cuts.", treatment: "• Spray Topsin-M (Thiophanate-methyl). \n• Improve soil aeration with deep plowing." },
        ur: { prevention: "• خشک شاخ سے 3 انچ نیچے سے کٹائی کریں۔ \n• کٹی ہوئی جگہ پر بورڈو پیسٹ لگائیں۔", treatment: "• ٹاپسن-ایم کا سپرے کریں۔ \n• زمین میں ہوا کے گزر کے لیے گہرا حل چلائیں۔" }
    },
    "Powdery Mildew": {
        en: { prevention: "• Keep orchard floor clean of weeds. \n• Monitor during cool, dry nights.", treatment: "• Spray Wettable Sulfur or Dinocap. \n• Apply early morning or late evening." },
        ur: { prevention: "• باغ کے فرش کو جڑی بوٹیوں سے پاک رکھیں۔ \n• خشک اور ٹھنڈی راتوں میں معائنہ کریں۔", treatment: "• ویٹ ایبل سلفر یا ڈائینوکیپ کا سپرے کریں۔" }
    },
    "Sooty Mould": {
        en: { prevention: "• Control Leaf Hoppers and Mealybugs (honeydew producers).", treatment: "• Spray Starch solution or wash with high-pressure water. \n• Use Imidacloprid for pests." },
        ur: { prevention: "• رس چوسنے والے کیڑوں (تیلا وغیرہ) کو کنٹرول کریں۔", treatment: "• اسٹارچ کا سپرے کریں یا تیز دھار پانی سے دھوئیں تاکہ کالی تہہ اتر جائے۔" }
    },

    // === POTATO ===
    "Cyst Nematode": {
        en: { prevention: "• Long-term crop rotation (4-5 years). \n• Clean machinery between fields.", treatment: "• Use Nematicides (like Furadan) at planting. \n• Plant resistant varieties like 'Santé'." },
        ur: { prevention: "• طویل مدتی فصلوں کا ہیر پھیر (4 سے 5 سال) کریں۔ \n• زرعی آلات کو ایک کھیت سے دوسرے میں جانے سے پہلے دھوئیں۔", treatment: "• کاشت کے وقت فیوراڈان استعمال کریں۔ \n• مدافعت رکھنے والی اقسام جیسے 'سانتے' کاشت کریں۔" }
    },
    "Early Blight": {
        en: { prevention: "• Avoid planting near tomato crops. \n• Use balanced Nitrogen.", treatment: "• Spray Chlorothalonil or Mancozeb. \n• Ensure plants dry quickly after dew." },
        ur: { prevention: "• ٹماٹر کے قریب آلو کاشت نہ کریں۔ \n• نائٹروجن کی متوازن مقدار استعمال کریں۔", treatment: "• کلوروتھالونل یا مینکوزیب کا سپرے کریں۔" }
    },
    "Late Blight": {
        en: { prevention: "• Use certified seeds. \n• Monitor humidity levels (>90%).", treatment: "• Apply Ridomil Gold or Curzate. \n• Kill vines (dehaulm) before harvest." },
        ur: { prevention: "• تصدیق شدہ بیج استعمال کریں۔ \n• ہوا میں نمی (90%) پر نظر رکھیں۔", treatment: "• ریڈومل گولڈ یا کرزیٹ کا سپرے کریں۔ \n• کٹائی سے پہلے بیلیں تلف کر دیں۔" }
    },
    "Potato Virus": {
        en: { prevention: "• Use virus-free seed tubers. \n• Control Aphids (vectors).", treatment: "• No cure for virus; rogue out infected plants immediately. \n• Spray Acetamiprid for Aphid control." },
        ur: { prevention: "• وائرس سے پاک بیج استعمال کریں۔ \n• سست تیلے (ایفڈز) کو کنٹرول کریں۔", treatment: "• وائرس کا کوئی علاج نہیں، متاثرہ پودے فوراً اکھاڑ دیں۔ \n• تیلے کے لیے ایسیٹامائپرڈ کا سپرے کریں۔" },
    },
    "Fungal Diseases": {
        en: { prevention: "• Avoid over-irrigation. \n• Use seed treatment fungicides.", treatment: "• Drench with Carbendazim. \n• Improve soil drainage." },
        ur: { prevention: "• ضرورت سے زیادہ پانی نہ دیں۔ \n• بیج کو زہر لگا کر کاشت کریں۔", treatment: "• کاربینڈازم سے ڈرینچنگ کریں۔" }
    },
    "Plant Pests": {
        en: { prevention: "• Field sanitation. \n• Use light traps.", treatment: "• Apply Lambda-Cyhalothrin for chewing pests. \n• Spray Imidacloprid for sucking pests." },
        ur: { prevention: "• کھیت کی صفائی کا خیال رکھیں۔ \n• روشنی کے پھندے (Light Traps) لگائیں۔", treatment: "• چبانے والے کیڑوں کے لیے لیمبڈا اور رس چوسنے والوں کے لیے امیڈاکلوپرڈ استعمال کریں۔" }
    },

    // === HEALTHY LABELS ===
    "Healthy": {
        en: { prevention: "Keep monitoring weekly.", treatment: "No chemicals needed." },
        ur: { prevention: "ہفتہ وار معائنہ جاری رکھیں۔", treatment: "کیمیائی سپرے کی ضرورت نہیں۔" }
    },
    "Healthy Leaf": {
        en: { prevention: "Keep monitoring weekly.", treatment: "No chemicals needed." },
        ur: { prevention: "ہفتہ وار معائنہ جاری رکھیں۔", treatment: "کیمیائی سپرے کی ضرورت نہیں۔" }
    }
}; */

/*const KNOWLEDGE_BASE = {

    // === CORN (MAIZE) ===
    "Maize Blight": {
        en: { 
            prevention: "Use resistant hybrids (e.g., Pioneer) to reduce disease risk. \n• Rotate crops with legumes to break the disease cycle in soil. \n• Maintain plant spacing of 12–15 inches for better airflow and less moisture.",
            treatment: "At first symptoms, spray Mancozeb (2.5g per liter of water) evenly on leaves. \n• If disease spreads, apply Tilt (250 EC) every 7–10 days. \n• Remove and burn heavily infected lower leaves to stop further spread."
        },
        ur: {
            prevention: "• بیماری کے خطرے کو کم کرنے کے لیے مدافعت رکھنے والی اقسام (جیسے پائینیر) کاشت کریں۔ \n• زمین میں بیماری کے اثر کو ختم کرنے کے لیے فصلوں کا ہیر پھیر (دالوں کے ساتھ) کریں۔ \n• پودوں کے درمیان 12 سے 15 انچ فاصلہ رکھیں تاکہ ہوا کا گزر بہتر ہو اور نمی کم رہے۔",
            treatment: "• علامات ظاہر ہوتے ہی مینکوزیب (2.5 گرام فی لیٹر پانی) کا سپرے پتوں پر یکساں کریں۔ \n• اگر بیماری بڑھتی رہے تو ٹیلٹ (250 EC) ہر 7 سے 10 دن بعد استعمال کریں۔ \n• شدید متاثرہ نچلے پتوں کو توڑ کر جلا دیں تاکہ بیماری مزید نہ پھیلے۔"
        }
    },

    "Common Rust": {
        en: {
            prevention: "• Sow crop early in the season to avoid peak infection time. \n• Use balanced Potash fertilizer to strengthen plant immunity.",
            treatment: "• Spray Azoxystrobin-based fungicide at early stage of infection. \n• Repeat spray after 7–10 days if needed. \n• Avoid excessive Nitrogen as it increases disease spread."
        },
        ur: {
            prevention: "• بیماری کے زیادہ حملے سے بچنے کے لیے فصل کی بروقت کاشت کریں۔ \n• پودوں کی مضبوطی کے لیے پوٹاش کا متوازن استعمال کریں۔",
            treatment: "• بیماری کے ابتدائی مرحلے میں ایزوکسیسٹروبن والا زہر سپرے کریں۔ \n• ضرورت ہو تو 7 سے 10 دن بعد دوبارہ سپرے کریں۔ \n• نائٹروجن کا زیادہ استعمال نہ کریں کیونکہ یہ بیماری کو بڑھاتا ہے۔"
        }
    },

    "Gray Leaf Spot": {
        en: {
            prevention: "• Perform deep plowing to bury infected crop residues. \n• Improve field drainage to avoid excess moisture. \n• Ensure proper spacing between plants.",
            treatment: "• Spray Pyraclostrobin or Propiconazole at first symptoms. \n• Repeat application every 7–10 days in humid conditions. \n• Monitor field regularly during rainy weather."
        },
        ur: {
            prevention: "• متاثرہ باقیات کو دفن کرنے کے لیے گہرا ہل چلائیں۔ \n• اضافی نمی سے بچنے کے لیے نکاسِ آب بہتر بنائیں۔ \n• پودوں کے درمیان مناسب فاصلہ رکھیں۔",
            treatment: "• علامات ظاہر ہوتے ہی پائراکلو سٹروبن یا پروپیکونازول کا سپرے کریں۔ \n• نمی والے موسم میں ہر 7 سے 10 دن بعد سپرے دہرائیں۔ \n• بارش کے دوران کھیت کا باقاعدہ معائنہ کریں۔"
        }
    },

    // === COTTON ===
    "Bacterial Blight": {
        en: {
            prevention: "• Use acid-delinted and disease-free seeds. \n• Avoid excessive Nitrogen fertilizer. \n• Ensure proper field sanitation.",
            treatment: "• Spray Copper Oxychloride mixed with Streptomycin at early stage. \n• Repeat after 7 days if symptoms persist. \n• Avoid irrigation during heavy rains to limit spread."
        },
        ur: {
            prevention: "• تیزاب سے صاف شدہ اور بیماری سے پاک بیج استعمال کریں۔ \n• نائٹروجن کا زیادہ استعمال نہ کریں۔ \n• کھیت کی صفائی کا خاص خیال رکھیں۔",
            treatment: "• بیماری کے ابتدائی مرحلے میں کاپر آکسی کلورائیڈ اور اسٹریپٹومائسن کا سپرے کریں۔ \n• علامات برقرار رہیں تو 7 دن بعد دوبارہ سپرے کریں۔ \n• بارش کے دوران پانی دینے سے گریز کریں تاکہ بیماری نہ پھیلے۔"
        }
    },

    "Curl Virus": {
        en: {
            prevention: "• Remove weeds like 'Kangi Booti' from field regularly. \n• Install yellow sticky traps to control Whitefly population.",
            treatment: "• Spray Imidacloprid to control Whitefly vectors. \n• Repeat spray every 5–7 days if infestation continues. \n• Uproot and bury severely affected plants immediately."
        },
        ur: {
            prevention: "• کھیت سے کنگھی بوٹی اور دیگر جڑی بوٹیاں باقاعدگی سے ختم کریں۔ \n• سفید مکھی کو کنٹرول کرنے کے لیے پیلے چپکنے والے کارڈ لگائیں۔",
            treatment: "• سفید مکھی کو ختم کرنے کے لیے امیڈاکلوپرڈ کا سپرے کریں۔ \n• اگر حملہ جاری رہے تو ہر 5 سے 7 دن بعد سپرے کریں۔ \n• شدید متاثرہ پودوں کو فوراً اکھاڑ کر دبا دیں۔"
        }
    },

    "Fusarium Wilt": {
        en: {
            prevention: "• Solarize soil before planting to kill pathogens. \n• Use high Potash fertilizer to strengthen roots.",
            treatment: "• Apply Carbendazim as soil drenching near roots. \n• Repeat after 10 days if required. \n• Improve drainage to prevent waterlogging."
        },
        ur: {
            prevention: "• کاشت سے پہلے زمین کو دھوپ لگا کر جراثیم ختم کریں۔ \n• جڑوں کی مضبوطی کے لیے پوٹاش زیادہ استعمال کریں۔",
            treatment: "• کاربینڈازم کو جڑوں کے قریب پانی میں ملا کر ڈالیں۔ \n• ضرورت ہو تو 10 دن بعد دوبارہ استعمال کریں۔ \n• پانی کھڑا نہ ہونے دیں اور نکاس بہتر بنائیں۔"
        }
    },

    "Leaf Reddening": {
        en: {
            prevention: "• Test soil for Magnesium deficiency regularly. \n• Maintain consistent moisture in soil.",
            treatment: "• Spray Magnesium Sulfate (2%) with Urea on leaves. \n• Apply during early morning or evening. \n• Ensure plants are not under water stress."
        },
        ur: {
            prevention: "• زمین میں میگنیشیم کی کمی کا باقاعدہ ٹیسٹ کروائیں۔ \n• زمین میں مناسب نمی برقرار رکھیں۔",
            treatment: "• میگنیشیم سلفیٹ (2%) اور یوریا کا سپرے پتوں پر کریں۔ \n• صبح یا شام کے وقت سپرے کریں۔ \n• پودوں کو پانی کی کمی سے بچائیں۔"
        }
    },

    "Target spot": {
        en: {
            prevention: "• Reduce plant density to improve airflow. \n• Avoid over-irrigation in field.",
            treatment: "• Spray Fluxapyroxad or Pyraclostrobin at early stage. \n• Repeat spray every 7–10 days if needed."
        },
        ur: {
            prevention: "• ہوا کے بہتر گزر کے لیے پودوں کا ہجوم کم رکھیں۔ \n• ضرورت سے زیادہ پانی دینے سے گریز کریں۔",
            treatment: "• بیماری کے آغاز میں فلوکسایپائروکسیڈ یا پائراکلو سٹروبن کا سپرے کریں۔ \n• ضرورت ہو تو ہر 7 سے 10 دن بعد دوبارہ سپرے کریں۔"
        }
    },

    // === MANGO ===
    "Anthracnose": {
        en: {
            prevention: "• Prune dead twigs after harvest to reduce infection sources. \n• Disinfect tools with alcohol before use.",
            treatment: "• Spray Copper Oxychloride (3g per liter). \n• If fruit spots appear, apply Carbendazim. \n• Repeat spray every 10 days during humid weather."
        },
        ur: {
            prevention: "• کٹائی کے بعد خشک شاخیں کاٹ دیں تاکہ بیماری کم ہو۔ \n• اوزار استعمال سے پہلے الکحل سے صاف کریں۔",
            treatment: "• کاپر آکسی کلورائیڈ (3 گرام فی لیٹر پانی) کا سپرے کریں۔ \n• اگر پھل پر دھبے آئیں تو کاربینڈازم استعمال کریں۔ \n• نمی والے موسم میں ہر 10 دن بعد سپرے کریں۔"
        }
    },

    "Bacterial Canker": {
        en: {
            prevention: "• Install windbreaks around orchards. \n• Use certified disease-free saplings.",
            treatment: "• Spray Bordeaux mixture (1%) on affected trees. \n• Cut and burn heavily infected branches. \n• Repeat spray after 10–12 days if needed."
        },
        ur: {
            prevention: "• باغ کے ارد گرد ہوا روکنے کے لیے باڑ لگائیں۔ \n• بیماری سے پاک تصدیق شدہ پودے لگائیں۔",
            treatment: "• متاثرہ درختوں پر بورڈو مکسچر (1%) کا سپرے کریں۔ \n• زیادہ متاثرہ شاخیں کاٹ کر جلا دیں۔ \n• ضرورت ہو تو 10 سے 12 دن بعد دوبارہ سپرے کریں۔"
        }
    },

    "Die Back": {
        en: {
            prevention: "• Prune at least 3 inches below dead wood. \n• Apply Bordeaux paste on cut areas.",
            treatment: "• Spray Topsin-M (Thiophanate-methyl). \n• Repeat spray every 10 days if required. \n• Improve soil aeration through deep plowing."
        },
        ur: {
            prevention: "• خشک شاخ سے کم از کم 3 انچ نیچے سے کٹائی کریں۔ \n• کٹی ہوئی جگہ پر بورڈو پیسٹ لگائیں۔",
            treatment: "• ٹاپسن-ایم کا سپرے کریں۔ \n• ضرورت ہو تو ہر 10 دن بعد سپرے کریں۔ \n• زمین میں ہوا کے گزر کے لیے گہرا ہل چلائیں۔"
        }
    },

    "Powdery Mildew": {
        en: {
            prevention: "• Keep orchard free from weeds. \n• Monitor crop during cool and dry nights.",
            treatment: "• Spray Wettable Sulfur or Dinocap. \n• Apply in early morning or late evening. \n• Repeat after 7–10 days if needed."
        },
        ur: {
            prevention: "• باغ کو جڑی بوٹیوں سے پاک رکھیں۔ \n• ٹھنڈی اور خشک راتوں میں فصل کا معائنہ کریں۔",
            treatment: "• ویٹ ایبل سلفر یا ڈائینوکیپ کا سپرے کریں۔ \n• صبح یا شام کے وقت سپرے کریں۔ \n• ضرورت ہو تو 7 سے 10 دن بعد دوبارہ کریں۔"
        }
    },

    "Sooty Mould": {
        en: {
            prevention: "• Control honeydew-producing insects like aphids and mealybugs.",
            treatment: "• Wash leaves with high-pressure water or spray starch solution. \n• Control pests using Imidacloprid. \n• Repeat if needed after 7 days."
        },
        ur: {
            prevention: "• رس چوسنے والے کیڑوں جیسے تیلے اور میلی بگ کو کنٹرول کریں۔",
            treatment: "• پتوں کو تیز پانی سے دھوئیں یا اسٹارچ محلول کا سپرے کریں۔ \n• کیڑوں کے لیے امیڈاکلوپرڈ استعمال کریں۔ \n• ضرورت ہو تو 7 دن بعد دوبارہ کریں۔"
        }
    },

    // === POTATO ===
    "Early Blight": {
        en: {
            prevention: "• Avoid planting potatoes near tomato crops. \n• Use balanced Nitrogen fertilizer.",
            treatment: "• Spray Mancozeb or Chlorothalonil at first symptoms. \n• Repeat every 7–10 days. \n• Ensure leaves dry quickly after watering."
        },
        ur: {
            prevention: "• آلو کو ٹماٹر کے قریب کاشت نہ کریں۔ \n• نائٹروجن کی متوازن مقدار استعمال کریں۔",
            treatment: "• علامات ظاہر ہوتے ہی مینکوزیب یا کلوروتھالونل کا سپرے کریں۔ \n• ہر 7 سے 10 دن بعد سپرے دہرائیں۔ \n• پانی کے بعد پتوں کو جلد خشک ہونے دیں۔"
        }
    },

    "Late Blight": {
        en: {
            prevention: "• Use certified disease-free seeds. \n• Monitor humidity levels (above 90%).",
            treatment: "• Spray Ridomil Gold or Curzate immediately. \n• Repeat every 5–7 days in high humidity. \n• Destroy vines before harvest if infection is severe."
        },
        ur: {
            prevention: "• تصدیق شدہ اور بیماری سے پاک بیج استعمال کریں۔ \n• نمی کی سطح (90 فیصد سے زیادہ) پر نظر رکھیں۔",
            treatment: "• فوراً ریڈومل گولڈ یا کرزیٹ کا سپرے کریں۔ \n• زیادہ نمی میں ہر 5 سے 7 دن بعد سپرے کریں۔ \n• شدید صورت میں کٹائی سے پہلے بیلیں ختم کر دیں۔"
        }
    },
    // === POTATO CONTINUED ===

    "Cyst Nematode": {
        en: {
            prevention: "• Practice crop rotation (3-4 years without potatoes). \n• Use resistant varieties like 'Kufri Swarna'. \n• Clean agricultural machinery before moving between fields.",
            treatment: "• Apply granular nematicides like Furadan (Carbofuran) into soil at planting. \n• Incorporate Neem cake into the soil to reduce larvae. \n• Solarize soil during peak summer months."
        },
        ur: {
            prevention: "• فصلوں کے ہیر پھیر پر عمل کریں (3-4 سال آلو کاشت نہ کریں)۔ \n• مٹی میں جراثیم سے پاک بیج اور اوزار استعمال کریں۔ \n• متاثرہ کھیتوں سے مشینری اچھی طرح دھو کر لائیں۔",
            treatment: "• بوائی کے وقت مٹی میں فیوراڈان کے دانے ڈالیں۔ \n• زمین کی تیاری کے وقت نیم کی کھلی کا استعمال کریں۔ \n• گرمیوں میں زمین کو پلاسٹک سے ڈھانپ کر دھوپ لگوائیں۔"
        }
    },

    "Fungal Diseases": {
        en: {
            prevention: "• Avoid excessive overhead irrigation. \n• Space plants correctly for air circulation. \n• Remove and burn crop residue from previous seasons.",
            treatment: "• Spray broad-spectrum fungicides like Dithane M-45. \n• Apply Score 250 EC for established infections. \n• Use Copper Oxychloride for surface fungal control."
        },
        ur: {
            prevention: "• ضرورت سے زیادہ پانی لگانے سے گریز کریں۔ \n• پودوں کے درمیان مناسب فاصلہ رکھیں تاکہ ہوا کا گزر ہو سکے۔ \n• پرانی فصلوں کی باقیات کو جلا دیں۔",
            treatment: "• عمومی پھپھوندی کے لیے مینکوزیب (Dithane) کا سپرے کریں۔ \n• اگر بیماری پھیل جائے تو سکور (Score) کا استعمال کریں۔ \n• کاپر آکسی کلورائڈ کا استعمال سطحی پھپھوندی کو ختم کرتا ہے۔"
        }
    },

    "Plant Pests": {
        en: {
            prevention: "• Use yellow sticky traps to monitor Aphids and Thrips. \n• Encourage natural predators like ladybugs. \n• Keep the field and surroundings free of weeds.",
            treatment: "• Spray Karate 2.5 WG for chewing pests. \n• Use Actara 25 WG for sucking pests like whitefly and jassids. \n• Ensure thorough coverage of both upper and lower leaf surfaces."
        },
        ur: {
            prevention: "• سفید مکھی اور تیلے کی نگرانی کے لیے پیلے رنگ کے سٹکی ٹریپس لگائیں۔ \n• کھیت اور اس کے ارد گرد جڑی بوٹیاں ختم کریں۔ \n• دوست کیڑوں (لیڈی بگ) کی حفاظت کریں۔",
            treatment: "• کاٹنے والے کیڑوں کے لیے کراٹے (Karate) کا سپرے کریں۔ \n• رس چوسنے والے کیڑوں کے لیے ایکٹارا (Actara) استعمال کریں۔ \n• سپرے کے دوران پتے کے اوپر اور نیچے دونوں اطراف کوریج یقینی بنائیں۔"
        }
    },

    "Potato Virus": {
        en: {
            prevention: "• Use only certified virus-free seeds (Tissue Culture based). \n• Control Aphid vectors strictly from the early growth stage. \n• Rogue out and destroy symptomatic plants immediately.",
            treatment: "• Note: Viruses cannot be cured; only controlled through vectors. \n• Spray Confidor 200 SL to kill virus-spreading insects. \n• Disinfect pruning tools with bleach solution."
        },
        ur: {
            prevention: "• صرف تصدیق شدہ وائرس سے پاک بیج استعمال کریں۔ \n• فصل کے شروع میں تیلے (Aphids) کو سختی سے کنٹرول کریں۔ \n• متاثرہ پودوں کو فوری جڑ سے اکھاڑ کر زمین میں دبا دیں یا جلا دیں۔",
            treatment: "• نوٹ: وائرس کا علاج ممکن نہیں، صرف پھیلاؤ روکا جا سکتا ہے۔ \n• وائرس پھیلانے والے کیڑوں کے لیے کنفیڈور (Confidor) کا سپرے کریں۔ \n• اوزاروں کو جراثیم کش محلول سے صاف کریں۔"
        }
    },

    "Healthy": {
        en: {
            prevention: "• Continue regular weekly monitoring of crop health. \n• Maintain balanced fertilization and irrigation.",
            treatment: "• No chemical treatment required. \n• Keep observing for early signs of disease."
        },
        ur: {
            prevention: "• فصل کا ہفتہ وار باقاعدہ معائنہ جاری رکھیں۔ \n• کھاد اور پانی کا متوازن استعمال کریں۔",
            treatment: "• کسی کیمیائی علاج کی ضرورت نہیں۔ \n• بیماری کی ابتدائی علامات پر نظر رکھیں۔"
        }
    }

}; */

//without dots
const KNOWLEDGE_BASE = {

    // === CORN (MAIZE) ===
    "Maize Blight": {
        en: { 
            prevention: "Use resistant hybrids (e.g., Pioneer) to reduce disease risk. \n Use balanced Potash fertilizer to strengthen plant immunity. \n Maintain plant spacing of 12–15 inches for better airflow and less moisture.",
            treatment: "At first symptoms, spray Mancozeb (2.5g per liter of water) evenly on leaves. \n If disease spreads, apply Tilt (250 EC) every 7–10 days. \n Remove and burn heavily infected lower leaves to stop further spread."
        },
        ur: {
            prevention: " بیماری کے خطرے کو کم کرنے کے لیے مدافعت رکھنے والی اقسام (جیسے پائینیر) کاشت کریں۔ \n زمین میں بیماری کے اثر کو ختم کرنے کے لیے فصلوں کا ہیر پھیر (دالوں کے ساتھ) کریں۔ \n پودوں کے درمیان 12 سے 15 انچ فاصلہ رکھیں تاکہ ہوا کا گزر بہتر ہو اور نمی کم رہے۔",
            treatment: " علامات ظاہر ہوتے ہی مینکوزیب (2.5 گرام فی لیٹر پانی) کا سپرے پتوں پر یکساں کریں۔ \n اگر بیماری بڑھتی رہے تو ٹیلٹ (250 EC) ہر 7 سے 10 دن بعد استعمال کریں۔ \n شدید متاثرہ نچلے پتوں کو توڑ کر جلا دیں تاکہ بیماری مزید نہ پھیلے۔"
        }
    },

    "Common Rust": {
        en: {
            prevention: " Sow crop early in the season to avoid peak infection time. \n Use balanced Potash fertilizer to strengthen plant immunity.",
            treatment: " Spray Azoxystrobin-based fungicide at early stage of infection. \n Repeat spray after 7–10 days if needed. \n Avoid excessive Nitrogen as it increases disease spread."
        },
        ur: {
            prevention: " بیماری کے زیادہ حملے سے بچنے کے لیے فصل کی بروقت کاشت کریں۔ \n پودوں کی مضبوطی کے لیے پوٹاش کا متوازن استعمال کریں۔",
            treatment: " بیماری کے ابتدائی مرحلے میں ایزوکسیسٹروبن والا زہر سپرے کریں۔ \n ضرورت ہو تو 7 سے 10 دن بعد دوبارہ سپرے کریں۔ \n نائٹروجن کا زیادہ استعمال نہ کریں کیونکہ یہ بیماری کو بڑھاتا ہے۔"
        }
    },

    "Gray Leaf Spot": {
        en: {
            prevention: " Perform deep plowing to bury infected crop residues. \n Improve field drainage to avoid excess moisture. \n Ensure proper spacing between plants.",
            treatment: " Spray Pyraclostrobin or Propiconazole at first symptoms. \n Repeat application every 7–10 days in humid conditions. \n Monitor field regularly during regex weather."
        },
        ur: {
            prevention: " متاثرہ باقیات کو دفن کرنے کے لیے گہرا ہل چلائیں۔ \n اضافی نمی سے بچنے کے لیے نکاسِ آب بہتر بنائیں۔ \n پودوں کے درمیان مناسب فاصلہ رکھیں۔",
            treatment: " علامات ظاہر ہوتے ہی پائراکلو سٹروبن یا پروپیکونازول کا سپرے کریں۔ \n نمی والے موسم میں ہر 7 سے 10 دن بعد سپرے دہرائیں۔ \n بارش کے دوران کھیت کا باقاعدہ معائنہ کریں۔"
        }
    },

    // === COTTON ===
    "Bacterial Blight": {
        en: {
            prevention: " Use acid-delinted and disease-free seeds. \n Avoid excessive Nitrogen fertilizer. \n Ensure proper field sanitation.",
            treatment: " Spray Copper Oxychloride mixed with Streptomycin at early stage. \n Repeat after 7 days if symptoms persist. \n Avoid irrigation during heavy rains to limit spread."
        },
        ur: {
            prevention: " تیزاب سے صاف شدہ اور بیماری سے پاک بیج استعمال کریں۔ \n نائٹروجن کا زیادہ استعمال نہ کریں۔ \n کھیت کی صفائی کا خاص خیال رکھیں۔",
            treatment: " بیماری کے ابتدائی مرحلے میں کاپر آکسی کلورائیڈ اور اسٹریپٹومائسن کا سپرے کریں۔ \n علامات برقرار رہیں تو 7 دن بعد دوبارہ سپرے کریں۔ \n بارش کے دوران پانی دینے سے گریز کریں تاکہ بیماری نہ پھیلے۔"
        }
    },

    "Curl Virus": {
        en: {
            prevention: " Remove weeds like 'Kangi Booti' from field regularly. \n Install yellow sticky traps to control Whitefly population.",
            treatment: " Spray Imidacloprid to control Whitefly vectors. \n Repeat spray every 5–7 days if infestation continues. \n Uproot and bury severely affected plants immediately."
        },
        ur: {
            prevention: " کھیت سے کنگھی بوٹی اور دیگر جڑی بوٹیاں باقاعدگی سے ختم کریں۔ \n سفید مکھی کو کنٹرول کرنے کے لیے پیلے چپکنے والے کارڈ لگائیں۔",
            treatment: " سفید مکھی کو ختم کرنے کے لیے امیڈاکلوپرڈ کا سپرے کریں۔ \n اگر حملہ جاری رہے تو ہر 5 سے 7 دن بعد سپرے کریں۔ \n شدید متاثرہ پودوں کو فوراً اکھاڑ کر دبا دیں۔"
        }
    },

    "Fusarium Wilt": {
        en: {
            prevention: " Solarize soil before planting to kill pathogens. \n Use high Potash fertilizer to strengthen roots.",
            treatment: " Apply Carbendazim as soil drenching near roots. \n Repeat after 10 days if required. \n Improve drainage to prevent waterlogging."
        },
        ur: {
            prevention: " کاشت سے پہلے زمین کو دھوپ لگا کر جراثیم ختم کریں۔ \n جڑوں کی مضبوطی کے لیے پوٹاش زیادہ استعمال کریں۔",
            treatment: " کاربینڈازم کو جڑوں کے قریب پانی میں ملا کر ڈالیں۔ \n ضرورت ہو تو 10 دن بعد دوبارہ استعمال کریں۔ \n پانی کھڑا نہ ہونے دیں اور نکاس بہتر بنائیں۔"
        }
    },

    "Leaf Reddening": {
        en: {
            prevention: " Test soil for Magnesium deficiency regularly. \n Maintain consistent moisture in soil.",
            treatment: " Spray Magnesium Sulfate (2%) with Urea on leaves. \n Apply during early morning or evening. \n Ensure plants are not under water stress."
        },
        ur: {
            prevention: " زمین میں میگنیشیم کی کمی کا باقاعدہ ٹیسٹ کروائیں۔ \n زمین میں مناسب نمی برقرار رکھیں۔",
            treatment: " میگنیشیم سلفیٹ (2%) اور یوریا کا سپرے پتوں پر کریں۔ \n صبح یا شام کے وقت سپرے کریں۔ \n پودوں کو پانی کی کمی سے بچائیں۔"
        }
    },

    "Target spot": {
        en: {
            prevention: " Reduce plant density to improve airflow. \n Avoid over-irrigation in field.",
            treatment: " Spray Fluxapyroxad or Pyraclostrobin at early stage. \n Repeat spray every 7–10 days if needed."
        },
        ur: {
            prevention: " ہوا کے بہتر گزر کے لیے پودوں کا ہجوم کم رکھیں۔ \n ضرورت سے زیادہ پانی دینے سے گریز کریں۔",
            treatment: " بیماری کے آغاز میں فلوکسایپائروکسیڈ یا پائراکلو سٹروبن کا سپرے کریں۔ \n ضرورت ہو تو ہر 7 سے 10 دن بعد دوبارہ سپرے کریں۔"
        }
    },

    // === MANGO ===
    "Anthracnose": {
        en: {
            prevention: " Prune dead twigs after harvest to reduce infection sources. \n Disinfect tools with alcohol before use.",
            treatment: " Spray Copper Oxychloride (3g per liter). \n If fruit spots appear, apply Carbendazim. \n Repeat spray every 10 days during humid weather."
        },
        ur: {
            prevention: " کٹائی کے بعد خشک شاخیں کاٹ دیں تاکہ بیماری کم ہو۔ \n اوزار استعمال سے پہلے الکحل سے صاف کریں۔",
            treatment: " کاپر آکسی کلورائیڈ (3 گرام فی لیٹر پانی) کا سپرے کریں۔ \n اگر پھل پر دھبے آئیں تو کاربینڈازم استعمال کریں۔ \n نمی والے موسم میں ہر 10 دن بعد سپرے کریں۔"
        }
    },

    "Bacterial Canker": {
        en: {
            prevention: " Install windbreaks around orchards. \n Use certified disease-free saplings.",
            treatment: " Spray Bordeaux mixture (1%) on affected trees. \n Cut and burn heavily infected branches. \n Repeat spray after 10–12 days if needed."
        },
        ur: {
            prevention: " باغ کے ارد گرد ہوا روکنے کے لیے باڑ لگائیں۔ \n بیماری سے پاک تصدیق شدہ پودے لگائیں۔",
            treatment: " متاثرہ درختوں پر بورڈو مکسچر (1%) کا سپرے کریں۔ \n زیادہ متاثرہ شاخیں کاٹ کر جلا دیں۔ \n ضرورت ہو تو 10 سے 12 دن بعد دوبارہ سپرے کریں۔"
        }
    },

    "Die Back": {
        en: {
            prevention: " Prune at least 3 inches below dead wood. \n Apply Bordeaux paste on cut areas.",
            treatment: " Spray Topsin-M (Thiophanate-methyl). \n Repeat spray every 10 days if required. \n Improve soil aeration through deep plowing."
        },
        ur: {
            prevention: " خشک شاخ سے کم از کم 3 انچ نیچے سے کٹائی کریں۔ \n کٹی ہوئی جگہ پر بورڈو پیسٹ لگائیں۔",
            treatment: " ٹاپسن-ایم کا سپرے کریں۔ \n ضرورت ہو تو ہر 10 دن بعد سپرے کریں۔ \n زمین میں ہوا کے گزر کے لیے گہرا ہل چلائیں۔"
        }
    },

    "Powdery Mildew": {
        en: {
            prevention: " Keep orchard free from weeds. \n Monitor crop during cool and dry nights.",
            treatment: " Spray Wettable Sulfur or Dinocap. \n Apply in early morning or late evening. \n Repeat after 7–10 days if needed."
        },
        ur: {
            prevention: " باغ کو جڑی بوٹیوں سے پاک رکھیں۔ \n ٹھنڈی اور خشک راتوں میں فصل کا معائنہ کریں۔",
            treatment: " ویٹ ایبل سلفر یا ڈائینوکیپ کا سپرے کریں۔ \n صبح یا شام کے وقت سپرے کریں۔ \n ضرورت ہو تو 7 سے 10 دن بعد دوبارہ کریں۔"
        }
    },

    "Sooty Mould": {
        en: {
            prevention: " Control honeydew-producing insects like aphids and mealybugs.",
            treatment: " Wash leaves with high-pressure water or spray starch solution. \n Control pests using Imidacloprid. \n Repeat if needed after 7 days."
        },
        ur: {
            prevention: " رس چوسنے والے کیڑوں جیسے تیلے اور میلی بگ کو کنٹرول کریں۔",
            treatment: " پتوں کو تیز پانی سے دھوئیں یا اسٹارچ محلول کا سپرے کریں۔ \n کیڑوں کے لیے امیڈاکلوپرڈ استعمال کریں۔ \n ضرورت ہو تو 7 دن بعد دوبارہ کریں۔"
        }
    },

    // === POTATO ===
    "Early Blight": {
        en: {
            prevention: " Avoid planting potatoes near tomato crops. \n Use balanced Nitrogen fertilizer.",
            treatment: " Spray Mancozeb or Chlorothalonil at first symptoms. \n Repeat every 7–10 days. \n Ensure leaves dry quickly after watering."
        },
        ur: {
            prevention: " آلو کو ٹماٹر کے قریب کاشت نہ کریں۔ \n نائٹروجن کی متوازن مقدار استعمال کریں۔",
            treatment: " علامات ظاہر ہوتے ہی مینکوزیب یا کلوروتھالونل کا سپرے کریں۔ \n ہر 7 سے 10 دن بعد سپرے دہرائیں۔ \n پانی کے بعد پتوں کو جلد خشک ہونے دیں۔"
        }
    },

    "Late Blight": {
        en: {
            prevention: " Use certified disease-free seeds. \n Monitor humidity levels (above 90%).",
            treatment: " Spray Ridomil Gold or Curzate immediately. \n Repeat every 5–7 days in high humidity. \n Destroy vines before harvest if infection is severe."
        },
        ur: {
            prevention: " تصدیق شدہ اور بیماری سے پاک بیج استعمال کریں۔ \n نمی کی سطح (90 فیصد سے زیادہ) پر نظر رکھیں۔",
            treatment: " فوراً ریڈومل گولڈ یا کرزیٹ کا سپرے کریں۔ \n زیادہ نمی میں ہر 5 سے 7 دن بعد سپرے کریں۔ \n شدید صورت میں کٹائی سے پہلے بیلیں ختم کر دیں۔"
        }
    },

    "Cyst Nematode": {
        en: {
            prevention: " Practice crop rotation (3-4 years without potatoes). \n Use resistant varieties like 'Kufri Swarna'. \n Clean agricultural machinery before moving between fields.",
            treatment: " Apply granular nematicides like Furadan (Carbofuran) into soil at planting. \n Incorporate Neem cake into the soil to reduce larvae. \n Solarize soil during peak summer months."
        },
        ur: {
            prevention: " فصلوں کے ہیر پھیر پر عمل کریں (3-4 سال آلو کاشت نہ کریں)۔ \n مٹی میں جراثیم سے پاک بیج اور اوزار استعمال کریں۔ \n متاثرہ کھیتوں سے مشینری اچھی طرح دھو کر لائیں۔",
            treatment: " بوائی کے وقت مٹی میں فیوراڈان کے دانے ڈالیں۔ \n زمین کی تیاری کے وقت نیم کی کھلی کا استعمال کریں۔ \n گرمیوں میں زمین کو پلاسٹک سے ڈھانپ کر دھوپ لگوائیں۔"
        }
    },

    "Fungal Diseases": {
        en: {
            prevention: " Avoid excessive overhead irrigation. \n Space plants correctly for air circulation. \n Remove and burn crop residue from previous seasons.",
            treatment: " Spray broad-spectrum fungicides like Dithane M-45. \n Apply Score 250 EC for established infections. \n Use Copper Oxychloride for surface fungal control."
        },
        ur: {
            prevention: " ضرورت سے زیادہ پانی لگانے سے گریز کریں۔ \n پودوں کے درمیان مناسب فاصلہ رکھیں تاکہ ہوا کا گزر ہو سکے۔ \n پرانی فصلوں کی باقیات کو جلا دیں۔",
            treatment: " عمومی پھپھوندی کے لیے مینکوزیب (Dithane) کا سپرے کریں۔ \n اگر بیماری پھیل جائے تو سکور (Score) کا استعمال کریں۔ \n کاپر آکسی کلورائڈ کا استعمال سطحی پھپھوندی کو ختم کرتا ہے۔"
        }
    },

    "Plant Pests": {
        en: {
            prevention: " Use yellow sticky traps to monitor Aphids and Thrips. \n Encourage natural predators like ladybugs. \n Keep the field and surroundings free of weeds.",
            treatment: " Spray Karate 2.5 WG for chewing pests. \n Use Actara 25 WG for sucking pests like whitefly and jassids. \n Ensure thorough coverage of both upper and lower leaf surfaces."
        },
        ur: {
            prevention: " سفید مکھی اور تیلے کی نگرانی کے لیے پیلے رنگ کے سٹکی ٹریپس لگائیں۔ \n کھیت اور اس کے ارد گرد جڑی بوٹیاں ختم کریں۔ \n دوست کیڑوں (لیڈی بگ) کی حفاظت کریں۔",
            treatment: " کاٹنے والے کیڑوں کے لیے کراٹے (Karate) کا سپرے کریں۔ \n رس چوسنے والے کیڑوں کے لیے ایکٹارا (Actara) استعمال کریں۔ \n سپرے کے دوران پتے کے اوپر اور نیچے دونوں اطراف کوریج یقینی بنائیں۔"
        }
    },

    "Potato Virus": {
        en: {
            prevention: " Use only certified virus-free seeds (Tissue Culture based). \n Control Aphid vectors strictly from the early growth stage. \n Rogue out and destroy symptomatic plants immediately.",
            treatment: " Note: Viruses cannot be cured; only controlled through vectors. \n Spray Confidor 200 SL to kill virus-spreading insects. \n Disinfect pruning tools with bleach solution."
        },
        ur: {
            prevention: " صرف تصدیق شدہ وائرس سے پاک بیج استعمال کریں۔ \n فصل کے شروع میں تیلے (Aphids) کو سختی سے کنٹرول کریں۔ \n متاثرہ پودوں کو فوری جڑ سے اکھاڑ کر زمین میں دبا دیں یا جلا دیں۔",
            treatment: " نوٹ: وائرس کا علاج ممکن نہیں، صرف پھیلاؤ روکا جا سکتا ہے۔ \n وائرس پھیلانے والے کیڑوں کے لیے کنفیڈور (Confidor) کا سپرے کریں۔ \n اوزاروں کو جراثیم کش محلول سے صاف کریں۔"
        }
    },

    "Healthy": {
        en: {
            prevention: " Continue regular weekly monitoring of crop health. \n Maintain balanced fertilization and irrigation.",
            treatment: " No chemical treatment required. \n Keep observing for early signs of disease."
        },
        ur: {
            prevention: " فصل کا ہفتہ وار باقاعدہ معائنہ جاری رکھیں۔ \n کھاد اور پانی کا متوازن استعمال کریں۔",
            treatment: " کسی کیمیائی علاج کی ضرورت نہیں۔ \n بیماری کی ابتدائی علامات پر نظر رکھیں۔"
        }
    }

};