// ═══════════════════════════════════════════
// SOHAN-AGRI — pesticide_calc.js
// Research-based pesticide data for
// Pakistan (Punjab / Multan region)
// Sources: AARI Faisalabad, Pest Warning
// Dept Punjab, PAU recommendations,
// Pakistan Journal of Agricultural Sciences
// ═══════════════════════════════════════════

// ── URDU MAP ──
const URDU = {
  "Corn": "مکئی", "Cotton": "کپاس", "Mango": "آم", "Potato": "آلو",
  "Maize Blight": "پتوں کی جھلساؤ", "Common Rust": "عام زنگ",
  "Gray Leaf Spot": "پتوں کے دھبے",
  "Bacterial Blight": "بیکٹیریائی جھلساؤ",
  "Curl Virus": "پتہ مڑنے کا وائرس",
  "Fusarium Wilt": "مرجھاؤ بیماری",
  "Leaf Reddening": "پتوں کا سرخ ہونا",
  "Target spot": "نشانہ دار دھبے",
  "Healthy Leaf": "صحت مند پتا",
  "Anthracnose": "اینٹھراکنوز",
  "Bacterial Canker": "کینکر بیماری",
  "Die Back": "خشک ہونا",
  "Powdery Mildew": "سفید پھپھوندی",
  "Sooty Mould": "کالی پھپھوندی",
  "Early Blight": "ابتدائی جھلساؤ",
  "Late Blight": "دیر سے جھلساؤ",
  "Cyst Nematode": "جڑ کا کیڑا",
  "Potato Virus": "آلو وائرس",
  "Fungal Diseases": "پھپھوندی بیماریاں",
  "Plant Pests": "کیڑے مکوڑے",
  "Healthy": "صحت مند"
};

// ── UI STRINGS ──
const UI = {
  validation: {
    crop: {
      en: "Please select a crop.",
      ur: "براہِ کرم فصل منتخب کریں۔"
    },
    disease: {
      en: "Please select a disease.",
      ur: "براہِ کرم بیماری منتخب کریں۔"
    },
    size: {
      en: "Please enter a valid field size.",
      ur: "براہِ کرم کھیت کا درست رقبہ درج کریں۔"
    },
    missingData: {
      en: "Recommendation data was not found for this selection. Please verify with your local agriculture office.",
      ur: "اس انتخاب کے لیے سفارشات کا ڈیٹا دستیاب نہیں۔ براہِ کرم مقامی محکمہ زراعت سے تصدیق کریں۔"
    }
  },
  labels: {
    primaryEn: "Primary Recommendation",
    altEn: "Alternative Recommendation",
    primaryUr: "بنیادی تجویز",
    altUr: "متبادل تجویز",
    english: "ENGLISH",
    urdu: "URDU",
    brandEn: "Brand Name",
    activeEn: "Active Ingredient",
    typeEn: "Type",
    doseEn: "Dose / Acre",
    totalEn: "Total for Your Field",
    waterEn: "Water Required",
    intervalEn: "Spray Interval",
    applyEn: "How to Apply",
    noteEn: "Recommendation Type",
    brandUr: "برانڈ نام",
    activeUr: "فعال جز",
    typeUr: "قسم",
    doseUr: "فی ایکڑ مقدار",
    totalUr: "آپ کے کھیت کے لیے کل مقدار",
    waterUr: "درکار پانی",
    intervalUr: "وقفہ",
    applyUr: "طریقہ کار",
    noteUr: "سفارش کی نوعیت",
    areaEn: "Field Size",
    areaUr: "کھیت کا رقبہ",
    acresEn: "Total Acres",
    acresUr: "کل ایکڑ",
    waterPrimaryEn: "Water Needed (Primary)",
    waterPrimaryUr: "بنیادی تجویز کے لیے پانی",
    severityEn: "Severity",
    severityUr: "شدت"
  }
};

// ── DISEASE OPTIONS PER CROP ──
const CROP_DISEASES = {
  "Corn":   ["Maize Blight", "Common Rust", "Gray Leaf Spot"],
  "Cotton": ["Bacterial Blight", "Curl Virus", "Fusarium Wilt", "Leaf Reddening", "Target spot"],
  "Mango":  ["Anthracnose", "Bacterial Canker", "Die Back", "Powdery Mildew", "Sooty Mould"],
  "Potato": ["Early Blight", "Late Blight", "Cyst Nematode", "Potato Virus", "Fungal Diseases", "Plant Pests"]
};

// ── PESTICIDE DATABASE ──
const PESTICIDE_DB = {
  "Corn::Maize Blight": {
    disease_ur: "پتوں کی جھلساؤ",
    primary: {
      tag: "Recommended",
      brand: "Nativo 75 WG",
      active: "Tebuconazole 50% + Trifloxystrobin 25%",
      type: "Systemic Fungicide",
      dose_per_acre: { unit: "g", value: 80, light: 60, moderate: 80, severe: 100 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Foliar spray at first sign of disease; repeat every 14 days",
      application_ur: "بیماری کی ابتدائی علامت پر چھڑکاؤ کریں۔ ۱۴ دن بعد دہرائیں",
      pki_brand: "Nativo (Bayer)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Dithane M-45",
      active: "Mancozeb 75% WP",
      type: "Contact Fungicide",
      dose_per_acre: { unit: "g", value: 500, light: 400, moderate: 500, severe: 600 },
      water_per_acre: 100,
      spray_interval: 7,
      application: "Foliar spray every 7–10 days as preventive measure",
      application_ur: "روک تھام کے لیے ہر ۷-۱۰ دن بعد چھڑکاؤ کریں",
      pki_brand: "Dithane M-45 (Dow)"
    },
    safety: "Wear gloves, mask and goggles. Spray early morning or evening. Keep children away. Do not spray near water sources. Pre-harvest interval: 14 days.",
    safety_ur: "دستانے، ماسک اور عینک پہنیں۔ صبح سویرے یا شام کو چھڑکاؤ کریں۔ بچوں کو دور رکھیں۔ فصل کٹائی سے ۱۴ دن پہلے چھڑکاؤ بند کریں۔"
  },

  "Corn::Common Rust": {
    disease_ur: "عام زنگ",
    primary: {
      tag: "Recommended",
      brand: "Tilt 250 EC",
      active: "Propiconazole 25% EC",
      type: "Systemic Fungicide",
      dose_per_acre: { unit: "ml", value: 200, light: 150, moderate: 200, severe: 250 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Apply at first appearance of rust pustules. Repeat after 14 days if needed",
      application_ur: "زنگ کے دھبے ظاہر ہونے پر فوری چھڑکاؤ کریں۔ ضرورت پڑے تو ۱۴ دن بعد دہرائیں",
      pki_brand: "Tilt 250 EC (Syngenta)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Dithane M-45",
      active: "Mancozeb 75% WP",
      type: "Contact Fungicide",
      dose_per_acre: { unit: "g", value: 500, light: 400, moderate: 500, severe: 600 },
      water_per_acre: 100,
      spray_interval: 7,
      application: "Preventive spray every 7 days during high humidity",
      application_ur: "زیادہ نمی کے دنوں میں ہر ۷ دن بعد احتیاطی چھڑکاؤ کریں",
      pki_brand: "Dithane M-45 (Dow)"
    },
    safety: "Avoid skin contact. Wear protective gear. Do not apply within 14 days of harvest. Wash hands after use.",
    safety_ur: "جلد سے رابطہ سے بچیں۔ حفاظتی لباس پہنیں۔ کٹائی سے ۱۴ دن پہلے چھڑکاؤ بند کریں۔ استعمال کے بعد ہاتھ دھوئیں۔"
  },

  "Corn::Gray Leaf Spot": {
    disease_ur: "پتوں کے دھبے",
    primary: {
      tag: "Recommended",
      brand: "Amistar Top",
      active: "Azoxystrobin 20% + Difenoconazole 12.5% SC",
      type: "Systemic Fungicide",
      dose_per_acre: { unit: "ml", value: 200, light: 150, moderate: 200, severe: 250 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Apply at tasseling stage or when 5% of plants show symptoms. Do not exceed 2 applications per season",
      application_ur: "گوبھر نکلتے وقت یا جب ۵٪ پودوں پر علامات نظر آئیں چھڑکاؤ کریں",
      pki_brand: "Amistar Top (Syngenta)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Score 250 EC",
      active: "Difenoconazole 25% EC",
      type: "Systemic Fungicide",
      dose_per_acre: { unit: "ml", value: 120, light: 100, moderate: 120, severe: 150 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Foliar spray at early disease detection, repeat after 14 days",
      application_ur: "بیماری ظاہر ہونے پر چھڑکاؤ کریں اور ۱۴ دن بعد دہرائیں",
      pki_brand: "Score 250 EC (Syngenta)"
    },
    safety: "Use PPE (gloves, mask, long sleeves). Apply in early morning. Pre-harvest interval: 14 days. Avoid spray drift to water bodies.",
    safety_ur: "دستانے، ماسک اور لمبی آستینیں پہنیں۔ صبح سویرے چھڑکاؤ کریں۔ کٹائی سے ۱۴ دن پہلے بند کریں۔"
  },

  "Cotton::Bacterial Blight": {
    disease_ur: "بیکٹیریائی جھلساؤ",
    primary: {
      tag: "Recommended",
      brand: "Copper Oxychloride 50 WP",
      active: "Copper Oxychloride 50% WP",
      type: "Contact Bactericide + Fungicide",
      dose_per_acre: { unit: "g", value: 500, light: 400, moderate: 500, severe: 700 },
      water_per_acre: 100,
      spray_interval: 10,
      application: "Apply 3 sprays at 10-day intervals starting from disease appearance. Use 100 litres water per acre",
      application_ur: "بیماری ظاہر ہونے پر ۱۰-۱۰ دن کے وقفے سے ۳ بار چھڑکاؤ کریں",
      pki_brand: "Blitox / Dhanucop (local brands)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Streptomycin 900 SP",
      active: "Streptomycin Sulphate 9% SP",
      type: "Antibiotic Bactericide",
      dose_per_acre: { unit: "g", value: 40, light: 30, moderate: 40, severe: 50 },
      water_per_acre: 100,
      spray_interval: 10,
      application: "Dissolve in water and spray as foliar application. Use in tank mix with copper-based fungicide for better results",
      application_ur: "پانی میں گھول کر پتوں پر چھڑکاؤ کریں۔ کاپر مادے کے ساتھ ملا کر استعمال کریں",
      pki_brand: "Agrimycin (Pfizer)"
    },
    safety: "Avoid inhalation. Wear gloves and mask. Do not spray in windy conditions. Wash all equipment thoroughly after use. Harvest after 14 days.",
    safety_ur: "سانس میں نہ لیں۔ دستانے اور ماسک پہنیں۔ تیز ہوا میں چھڑکاؤ نہ کریں۔ کٹائی سے ۱۴ دن پہلے بند کریں۔"
  },

  "Cotton::Curl Virus": {
    disease_ur: "پتہ مڑنے کا وائرس",
    primary: {
      tag: "Recommended (Vector Control)",
      brand: "Confidor 200 SL",
      active: "Imidacloprid 200 g/L SL",
      type: "Systemic Insecticide (Whitefly control)",
      dose_per_acre: { unit: "ml", value: 250, light: 200, moderate: 250, severe: 300 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Spray to control whitefly vector (Bemisia tabaci). Apply at first infestation. Alternate with other insecticides to prevent resistance",
      application_ur: "سفید مکھی (Bemisia tabaci) کو کنٹرول کرنے کے لیے چھڑکاؤ کریں۔ مزاحمت سے بچنے کے لیے متبادل کیڑے مار دوا بھی استعمال کریں",
      pki_brand: "Confidor 200 SL (Bayer)"
    },
    alternate: {
      tag: "Alternative (Vector Control)",
      brand: "Mospilan 20 SP",
      active: "Acetamiprid 20% SP",
      type: "Systemic Insecticide",
      dose_per_acre: { unit: "g", value: 80, light: 60, moderate: 80, severe: 100 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Spray on undersides of leaves where whiteflies congregate. Early morning application preferred",
      application_ur: "پتوں کی نچلی سطح پر چھڑکاؤ کریں جہاں سفید مکھی جمع ہوتی ہے۔ صبح سویرے چھڑکاؤ بہتر ہے",
      pki_brand: "Mospilan 20 SP (Nippon Soda)"
    },
    safety: "This virus has no direct cure — control the whitefly vector. Use PPE. Do not apply more than 2 consecutive sprays of same insecticide. Keep bees safe — avoid spraying in bloom.",
    safety_ur: "اس وائرس کا براہ راست علاج نہیں — سفید مکھی کو کنٹرول کریں۔ ایک ہی دوا کے ۲ سے زیادہ متواتر چھڑکاؤ نہ کریں۔ شہد کی مکھیوں کو بچائیں۔"
  },

  "Cotton::Fusarium Wilt": {
    disease_ur: "مرجھاؤ بیماری",
    primary: {
      tag: "Recommended",
      brand: "Topsin-M 70 WP",
      active: "Thiophanate-methyl 70% WP",
      type: "Systemic Fungicide",
      dose_per_acre: { unit: "g", value: 250, light: 200, moderate: 250, severe: 300 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Root drench at first wilting symptoms + foliar spray. Drench affected plants with 200 ml solution each. Repeat after 14 days",
      application_ur: "مرجھانے کی ابتدائی علامت پر جڑ پر پانی ڈالیں اور پتوں پر چھڑکاؤ کریں",
      pki_brand: "Topsin-M (Nippon Soda)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Bavistin 50 WP",
      active: "Carbendazim 50% WP",
      type: "Systemic Fungicide",
      dose_per_acre: { unit: "g", value: 250, light: 200, moderate: 250, severe: 300 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Soil drench around the root zone of affected plants. Apply 2-3 times at 14-day intervals",
      application_ur: "متاثرہ پودوں کی جڑوں کے گرد مٹی میں محلول ڈالیں۔ ۱۴ دن کے وقفے سے ۲-۳ بار",
      pki_brand: "Bavistin (BASF)"
    },
    safety: "Fumigate soil if disease is widespread. Destroy infected plants. Avoid waterlogging. Wear protective gear when applying. Pre-harvest interval: 28 days.",
    safety_ur: "اگر بیماری پھیلی ہو تو مٹی کو جراثیم سے پاک کریں۔ متاثرہ پودے نکال کر جلا دیں۔ پانی جمنے نہ دیں۔"
  },

  "Cotton::Leaf Reddening": {
    disease_ur: "پتوں کا سرخ ہونا",
    primary: {
      tag: "Recommended",
      brand: "Magnesium Sulphate (MgSO4)",
      active: "Magnesium Sulphate 98%",
      type: "Foliar Nutrient Spray",
      dose_per_acre: { unit: "g", value: 1000, light: 800, moderate: 1000, severe: 1500 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Foliar spray of 1% MgSO4 solution (1 kg in 100 litres water). Apply 2-3 times during season",
      application_ur: "۱ کلو میگنیشیم سلفیٹ کو ۱۰۰ لیٹر پانی میں گھول کر چھڑکاؤ کریں۔ سیزن میں ۲-۳ بار",
      pki_brand: "Epsom Salt / MgSO4 (local suppliers)"
    },
    alternate: {
      tag: "Also Recommended",
      brand: "NPK Foliar Spray",
      active: "Boron + Zinc Micronutrient Mix",
      type: "Micronutrient Supplement",
      dose_per_acre: { unit: "g", value: 500, light: 400, moderate: 500, severe: 700 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Apply zinc + boron foliar spray if soil tests show deficiency. Improves canopy health",
      application_ur: "اگر مٹی ٹیسٹ میں کمی ہو تو زنک اور بورون کا چھڑکاؤ کریں",
      pki_brand: "Solubor / Zinc Sulphate (local)"
    },
    safety: "Leaf reddening is often a nutrient issue, not a fungal disease. Test soil before heavy pesticide use. Wear gloves when handling fertilizer solutions.",
    safety_ur: "پتوں کا سرخ ہونا اکثر غذائیت کی کمی ہے، پھپھوندی نہیں۔ زیادہ زہر استعمال سے پہلے مٹی ٹیسٹ کروائیں۔"
  },

  "Cotton::Target spot": {
    disease_ur: "نشانہ دار دھبے",
    primary: {
      tag: "Recommended",
      brand: "Cabrio Top 60 WG",
      active: "Pyraclostrobin 5% + Metiram 55% WG",
      type: "Systemic + Contact Fungicide",
      dose_per_acre: { unit: "g", value: 300, light: 250, moderate: 300, severe: 400 },
      water_per_acre: 100,
      spray_interval: 10,
      application: "Apply 3 sprays at 10-day intervals. Start at first disease sign. Cover upper and lower leaf surfaces",
      application_ur: "۱۰ دن کے وقفے سے ۳ چھڑکاؤ کریں۔ پتوں کی اوپر اور نیچے دونوں سطحوں پر چھڑکاؤ کریں",
      pki_brand: "Cabrio Top (BASF)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Dithane M-45",
      active: "Mancozeb 75% WP",
      type: "Contact Fungicide",
      dose_per_acre: { unit: "g", value: 500, light: 400, moderate: 500, severe: 600 },
      water_per_acre: 100,
      spray_interval: 7,
      application: "Spray every 7 days as protective measure. More effective when applied before disease appears",
      application_ur: "روک تھام کے طور پر ہر ۷ دن بعد چھڑکاؤ کریں",
      pki_brand: "Dithane M-45 (Dow)"
    },
    safety: "Apply with good pressure sprayer to ensure leaf coverage. Wear full PPE. Pre-harvest interval: 14 days. Do not use same fungicide group for more than 2 consecutive sprays.",
    safety_ur: "پریشر اسپریئر سے چھڑکاؤ کریں۔ مکمل حفاظتی لباس پہنیں۔ کٹائی سے ۱۴ دن پہلے بند کریں۔"
  },

  "Mango::Anthracnose": {
    disease_ur: "اینٹھراکنوز",
    primary: {
      tag: "Most Effective (AARI Research)",
      brand: "Nativo 75 WDG",
      active: "Tebuconazole 50% + Trifloxystrobin 25% WDG",
      type: "Systemic Fungicide",
      dose_per_acre: { unit: "g", value: 120, light: 80, moderate: 120, severe: 150 },
      water_per_acre: 200,
      spray_interval: 15,
      application: "3 bloom sprays: First at 25% flowering, 2 more at 15-day intervals. Use 200 litres water/acre for full coverage of mango trees",
      application_ur: "۳ چھڑکاؤ: پہلا ۲۵٪ پھول آنے پر، باقی ۱۵-۱۵ دن بعد۔ درختوں کی مکمل کوریج کے لیے ۲۰۰ لیٹر پانی فی ایکڑ",
      pki_brand: "Nativo 75WDG (Bayer Pakistan)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Saaf 75 WP",
      active: "Carbendazim 12% + Mancozeb 63% WP",
      type: "Systemic + Contact Fungicide",
      dose_per_acre: { unit: "g", value: 600, light: 400, moderate: 600, severe: 800 },
      water_per_acre: 200,
      spray_interval: 15,
      application: "Apply 1.5g per litre water. Spray thoroughly at flowering and fruit set. Repeat every 15 days",
      application_ur: "۱.۵ گرام فی لیٹر پانی میں گھول کر پھول اور پھل بنتے وقت چھڑکاؤ کریں",
      pki_brand: "Saaf (Dhanuka)"
    },
    safety: "Apply during cool hours (early morning/evening). Protect bees during flowering. Pre-harvest interval: 7 days. Do not spray wet trees.",
    safety_ur: "ٹھنڈے وقت (صبح/شام) چھڑکاؤ کریں۔ پھول کے دوران شہد کی مکھیوں کو بچائیں۔ کٹائی سے ۷ دن پہلے بند کریں۔"
  },

  "Mango::Bacterial Canker": {
    disease_ur: "کینکر بیماری",
    primary: {
      tag: "Recommended",
      brand: "Copper Oxychloride 50 WP",
      active: "Copper Oxychloride 50% WP",
      type: "Contact Bactericide + Fungicide",
      dose_per_acre: { unit: "g", value: 600, light: 500, moderate: 600, severe: 800 },
      water_per_acre: 200,
      spray_interval: 14,
      application: "Apply 3g per litre water. Spray 3–4 times during the growing season. Prune infected branches and coat cuts with copper paste",
      application_ur: "۳ گرام فی لیٹر پانی۔ سیزن میں ۳-۴ بار چھڑکاؤ کریں۔ متاثرہ شاخیں کاٹ کر جلا دیں",
      pki_brand: "Blitox 50 (Tata) / Dhanucop"
    },
    alternate: {
      tag: "Alternative",
      brand: "Agrimycin 900 SP",
      active: "Streptomycin Sulphate 9% SP",
      type: "Antibiotic Bactericide",
      dose_per_acre: { unit: "g", value: 80, light: 60, moderate: 80, severe: 100 },
      water_per_acre: 200,
      spray_interval: 10,
      application: "Dissolve and spray as foliar application on infected trees. Use in combination with copper fungicide",
      application_ur: "پانی میں گھول کر متاثرہ درختوں پر چھڑکاؤ کریں۔ کاپر دوا کے ساتھ ملا کر استعمال کریں",
      pki_brand: "Agrimycin (Pfizer Pakistan)"
    },
    safety: "Remove and burn infected branches. Sterilize pruning tools with bleach between trees. Pre-harvest interval: 14 days.",
    safety_ur: "متاثرہ شاخیں کاٹ کر جلائیں۔ ہر درخت کے درمیان کاٹنے کے اوزار کو جراثیم سے پاک کریں۔"
  },

  "Mango::Die Back": {
    disease_ur: "خشک ہونا",
    primary: {
      tag: "Recommended",
      brand: "Topsin-M 70 WP",
      active: "Thiophanate-methyl 70% WP",
      type: "Systemic Fungicide",
      dose_per_acre: { unit: "g", value: 500, light: 400, moderate: 500, severe: 600 },
      water_per_acre: 200,
      spray_interval: 14,
      application: "Prune dead/infected wood. Apply paste of fungicide to cut ends. Spray the entire tree canopy. Repeat after 14 days",
      application_ur: "خشک لکڑی کاٹیں۔ کٹے سروں پر دوا کا لیپ لگائیں۔ پورے درخت پر چھڑکاؤ کریں۔ ۱۴ دن بعد دہرائیں",
      pki_brand: "Topsin-M (Nippon Soda)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Copper Oxychloride 50 WP",
      active: "Copper Oxychloride 50% WP",
      type: "Contact Fungicide/Bactericide",
      dose_per_acre: { unit: "g", value: 600, light: 500, moderate: 600, severe: 800 },
      water_per_acre: 200,
      spray_interval: 14,
      application: "Spray entire tree. Apply Bordeaux paste (copper sulphate + lime) on pruning wounds",
      application_ur: "پورے درخت پر چھڑکاؤ کریں۔ کٹائی کے زخموں پر بوردو پیسٹ لگائیں",
      pki_brand: "Dhanucop / Blitox"
    },
    safety: "Sterilize all cutting tools. Burn pruned wood immediately — do not leave in orchard. Wear protective gloves.",
    safety_ur: "تمام کاٹنے کے اوزار جراثیم سے پاک کریں۔ کٹی لکڑی کو فوری جلائیں — باغ میں نہ چھوڑیں۔"
  },

  "Mango::Powdery Mildew": {
    disease_ur: "سفید پھپھوندی",
    primary: {
      tag: "Most Effective",
      brand: "Nativo 75 WDG",
      active: "Tebuconazole + Trifloxystrobin 75 WDG",
      type: "Systemic Fungicide",
      dose_per_acre: { unit: "g", value: 120, light: 80, moderate: 120, severe: 150 },
      water_per_acre: 200,
      spray_interval: 15,
      application: "Spray at first sign of white powdery coating on leaves. 3 sprays at 15-day intervals during flowering. Best results with AARI Faisalabad trials",
      application_ur: "پتوں پر سفید پھپھوندی ظاہر ہوتے ہی چھڑکاؤ کریں۔ پھول کے دوران ۱۵ دن کے وقفے سے ۳ بار",
      pki_brand: "Nativo 75WDG (Bayer)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Sulfur 80 WP (Thiovit)",
      active: "Wettable Sulfur 80%",
      type: "Contact Fungicide",
      dose_per_acre: { unit: "g", value: 800, light: 600, moderate: 800, severe: 1000 },
      water_per_acre: 200,
      spray_interval: 10,
      application: "Apply 2-4g per litre. Spray every 10 days. Do NOT apply when temperature exceeds 35°C — may cause leaf burn",
      application_ur: "۲-۴ گرام فی لیٹر پانی۔ ہر ۱۰ دن بعد چھڑکاؤ کریں۔ جب گرمی ۳۵ ڈگری سے زیادہ ہو تو چھڑکاؤ نہ کریں",
      pki_brand: "Thiovit (Syngenta) / Sulfex"
    },
    safety: "Do not apply sulfur when temperature is above 35°C — causes leaf scorch. Wear mask (sulfur dust irritates lungs). Pre-harvest: 7 days.",
    safety_ur: "۳۵ ڈگری سے زیادہ گرمی میں گندھک نہ چھڑکیں — پتے جل سکتے ہیں۔ ماسک پہنیں۔ کٹائی سے ۷ دن پہلے بند کریں۔"
  },

  "Mango::Sooty Mould": {
    disease_ur: "کالی پھپھوندی",
    primary: {
      tag: "Recommended",
      brand: "Imidacloprid 200 SL + Starch Spray",
      active: "Imidacloprid (vector control) + Starch/Soap wash",
      type: "Insecticide + Mechanical Control",
      dose_per_acre: { unit: "ml", value: 250, light: 200, moderate: 250, severe: 300 },
      water_per_acre: 200,
      spray_interval: 14,
      application: "First control mealybug/aphid/scale insects with Imidacloprid. Then wash honeydew from leaves with dilute starch solution (2 tbsp starch per 10L water). Repeat every 2 weeks",
      application_ur: "پہلے Imidacloprid سے جوؤں کو کنٹرول کریں۔ پھر نشاستے کے محلول سے پتوں کو دھوئیں۔ ہر ۲ ہفتے بعد دہرائیں",
      pki_brand: "Confidor / Admire (Bayer)"
    },
    alternate: {
      tag: "Copper Spray (Fungal Control)",
      brand: "Copper Oxychloride 50 WP",
      active: "Copper Oxychloride 50% WP",
      type: "Contact Fungicide",
      dose_per_acre: { unit: "g", value: 600, light: 400, moderate: 600, severe: 800 },
      water_per_acre: 200,
      spray_interval: 14,
      application: "Spray copper fungicide on mould-affected surfaces after controlling insect vectors",
      application_ur: "کیڑوں کو کنٹرول کرنے کے بعد کاپر فنجیسائیڈ کا چھڑکاؤ کریں",
      pki_brand: "Blitox / Dhanucop"
    },
    safety: "Sooty mould is secondary to sap-sucking insects. Control insects first. Avoid overhead irrigation which spreads spores.",
    safety_ur: "کالی پھپھوندی رس چوسنے والے کیڑوں کی وجہ سے ہوتی ہے۔ پہلے کیڑوں کو کنٹرول کریں۔"
  },

  "Potato::Early Blight": {
    disease_ur: "ابتدائی جھلساؤ",
    primary: {
      tag: "Recommended",
      brand: "Dithane M-45",
      active: "Mancozeb 75% WP",
      type: "Contact Fungicide",
      dose_per_acre: { unit: "g", value: 600, light: 500, moderate: 600, severe: 700 },
      water_per_acre: 250,
      spray_interval: 7,
      application: "Start spray when plants are 30cm tall or at first disease sign. Repeat every 7 days. Use 250L water per acre for thorough coverage",
      application_ur: "جب پودے ۳۰ سینٹی میٹر ہوں یا بیماری ظاہر ہو تو شروع کریں۔ ہر ۷ دن بعد دہرائیں",
      pki_brand: "Dithane M-45 (Dow Pakistan)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Banko 500 SC",
      active: "Chlorothalonil 500 g/L SC",
      type: "Contact Fungicide",
      dose_per_acre: { unit: "ml", value: 400, light: 300, moderate: 400, severe: 500 },
      water_per_acre: 250,
      spray_interval: 7,
      application: "Spray every 7 days. Effective as protectant before disease appears. Do not apply within 14 days of harvest",
      application_ur: "ہر ۷ دن بعد چھڑکاؤ کریں۔ بیماری ظاہر ہونے سے پہلے بطور احتیاط مؤثر ہے",
      pki_brand: "Banko 500SC (FMC)"
    },
    safety: "Spray in early morning. Avoid spraying before rain forecast. Pre-harvest interval: 14 days. Wear gloves and avoid breathing in spray.",
    safety_ur: "صبح سویرے چھڑکاؤ کریں۔ بارش سے پہلے چھڑکاؤ نہ کریں۔ کٹائی سے ۱۴ دن پہلے بند کریں۔"
  },

  "Potato::Late Blight": {
    disease_ur: "دیر سے جھلساؤ",
    primary: {
      tag: "Most Effective (NARC Pakistan Research)",
      brand: "Ridomil Gold 68 WP",
      active: "Mancozeb 64% + Metalaxyl-M 4% WP",
      type: "Systemic + Contact Fungicide",
      dose_per_acre: { unit: "g", value: 700, light: 500, moderate: 700, severe: 900 },
      water_per_acre: 250,
      spray_interval: 10,
      application: "Apply at first disease sign or when blight warning issued. Repeat at 10-day intervals. Under severe pressure apply every 7 days. Do not exceed 4 applications/season",
      application_ur: "بیماری ظاہر ہوتے ہی یا خبردار کیے جانے پر فوری چھڑکاؤ کریں۔ ۱۰ دن کے وقفے سے دہرائیں۔ ایک سیزن میں ۴ سے زیادہ نہ کریں",
      pki_brand: "Ridomil Gold (Syngenta Pakistan)"
    },
    alternate: {
      tag: "Preventive Spray",
      brand: "Dithane M-45",
      active: "Mancozeb 75% WP",
      type: "Contact Fungicide",
      dose_per_acre: { unit: "g", value: 600, light: 500, moderate: 600, severe: 700 },
      water_per_acre: 250,
      spray_interval: 7,
      application: "Use as preventive spray before disease appears, especially in humid conditions. Alternate with Ridomil to prevent resistance",
      application_ur: "بیماری ظاہر ہونے سے پہلے احتیاطی چھڑکاؤ کریں۔ مزاحمت سے بچنے کے لیے Ridomil کے ساتھ باری باری استعمال کریں",
      pki_brand: "Dithane M-45 (Dow)"
    },
    safety: "CRITICAL: Never underdose — underdosing causes fungicide resistance. Use 250L water/acre for coverage. Pre-harvest: 14 days. Remove infected plants immediately.",
    safety_ur: "اہم: کم خوراک نہ دیں — کم خوراک سے بیماری مزاحم ہو جاتی ہے۔ ۲۵۰ لیٹر پانی فی ایکڑ استعمال کریں۔ متاثرہ پودے فوری نکالیں۔"
  },

  "Potato::Cyst Nematode": {
    disease_ur: "جڑ کا کیڑا",
    primary: {
      tag: "Recommended",
      brand: "Furadan 3G",
      active: "Carbofuran 3% Granules",
      type: "Soil Nematicide / Insecticide",
      dose_per_acre: { unit: "g", value: 6700, light: 5000, moderate: 6700, severe: 8000 },
      water_per_acre: 0,
      spray_interval: 0,
      application: "Apply 6-7 kg granules per acre into soil at planting time. Incorporate into top 15cm of soil. DO NOT spray — granular soil application only",
      application_ur: "بوائی کے وقت ۶-۷ کلو دانے فی ایکڑ مٹی میں ملائیں۔ صرف مٹی میں ملانا ہے — چھڑکاؤ نہیں کریں",
      pki_brand: "Furadan 3G (FMC Pakistan)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Rugby 10G",
      active: "Cadusafos 10% Granules",
      type: "Soil Nematicide",
      dose_per_acre: { unit: "g", value: 5000, light: 4000, moderate: 5000, severe: 6000 },
      water_per_acre: 0,
      spray_interval: 0,
      application: "Apply granules in furrow at planting. Incorporate into soil at 10-15cm depth",
      application_ur: "بوائی کے وقت نالی میں دانے ڈالیں۔ مٹی میں ۱۰-۱۵ سینٹی میٹر گہرائی تک ملائیں",
      pki_brand: "Rugby 10G (FMC)"
    },
    safety: "HIGHLY TOXIC. Wear full protective gear (gloves, goggles, mask, boots). Keep children/animals away during and after application. Wash hands thoroughly. Granules — do not inhale dust.",
    safety_ur: "انتہائی زہریلا۔ مکمل حفاظتی لباس پہنیں۔ استعمال کے دوران اور بعد میں بچوں اور جانوروں کو دور رکھیں۔"
  },

  "Potato::Potato Virus": {
    disease_ur: "آلو وائرس",
    primary: {
      tag: "Vector Control (Aphids)",
      brand: "Actara 25 WG",
      active: "Thiamethoxam 25% WG",
      type: "Systemic Insecticide",
      dose_per_acre: { unit: "g", value: 80, light: 60, moderate: 80, severe: 100 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Spray to control aphid vectors that spread the virus. Apply at early crop stage. Alternate with other insecticide groups to prevent resistance",
      application_ur: "وائرس پھیلانے والی جوؤں کو کنٹرول کرنے کے لیے چھڑکاؤ کریں۔ مزاحمت سے بچنے کے لیے دوسرے گروپ کی دواؤں کے ساتھ باری باری استعمال کریں",
      pki_brand: "Actara 25WG (Syngenta)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Confidor 200 SL",
      active: "Imidacloprid 200 g/L SL",
      type: "Systemic Insecticide",
      dose_per_acre: { unit: "ml", value: 200, light: 150, moderate: 200, severe: 250 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Use certified virus-free seed. Remove and destroy infected plants immediately. Spray to control aphid population",
      application_ur: "مستند وائرس فری بیج استعمال کریں۔ متاثرہ پودے فوری نکال کر جلا دیں۔ جوؤں کو کنٹرول کریں",
      pki_brand: "Confidor 200SL (Bayer)"
    },
    safety: "No direct cure for virus. Remove infected plants immediately to prevent spread. Use only certified seed next season.",
    safety_ur: "وائرس کا براہ راست علاج نہیں۔ متاثرہ پودے فوری نکال کر جلائیں۔ اگلے سیزن میں صرف تصدیق شدہ بیج استعمال کریں۔"
  },

  "Potato::Fungal Diseases": {
    disease_ur: "پھپھوندی بیماریاں",
    primary: {
      tag: "Broad Spectrum",
      brand: "Dithane M-45",
      active: "Mancozeb 75% WP",
      type: "Contact Fungicide",
      dose_per_acre: { unit: "g", value: 600, light: 500, moderate: 600, severe: 700 },
      water_per_acre: 250,
      spray_interval: 7,
      application: "For general fungal disease control. Spray every 7 days starting at first sign. Use 250L water per acre",
      application_ur: "عمومی پھپھوندی کے لیے۔ ہر ۷ دن بعد چھڑکاؤ کریں۔ فی ایکڑ ۲۵۰ لیٹر پانی",
      pki_brand: "Dithane M-45 (Dow Pakistan)"
    },
    alternate: {
      tag: "Systemic Option",
      brand: "Score 250 EC",
      active: "Difenoconazole 25% EC",
      type: "Systemic Fungicide",
      dose_per_acre: { unit: "ml", value: 200, light: 150, moderate: 200, severe: 250 },
      water_per_acre: 250,
      spray_interval: 14,
      application: "For curative treatment when disease is already established. Apply 2–3 times at 14-day intervals",
      application_ur: "جب بیماری پہلے سے موجود ہو تو۔ ۱۴ دن کے وقفے سے ۲-۳ بار",
      pki_brand: "Score 250EC (Syngenta)"
    },
    safety: "Rotate between contact and systemic fungicides. Wear full PPE. Pre-harvest interval: 14 days. Do not apply in windy conditions.",
    safety_ur: "رابطہ اور نظامی فنجیسائیڈ کو باری باری استعمال کریں۔ مکمل حفاظتی لباس پہنیں۔ کٹائی سے ۱۴ دن پہلے بند کریں۔"
  },

  "Potato::Plant Pests": {
    disease_ur: "کیڑے مکوڑے",
    primary: {
      tag: "Recommended",
      brand: "Karate 2.5 WG",
      active: "Lambda-cyhalothrin 2.5% WG",
      type: "Contact + Stomach Insecticide",
      dose_per_acre: { unit: "g", value: 200, light: 150, moderate: 200, severe: 250 },
      water_per_acre: 100,
      spray_interval: 10,
      application: "Apply when pest threshold reached. Spray upper and lower leaf surfaces. Repeat after 10 days if needed. Use in rotation with other insecticides",
      application_ur: "جب کیڑوں کی تعداد حد سے بڑھ جائے تو چھڑکاؤ کریں۔ ضرورت پڑے تو ۱۰ دن بعد دہرائیں",
      pki_brand: "Karate 2.5 WG (Syngenta)"
    },
    alternate: {
      tag: "Alternative",
      brand: "Actara 25 WG",
      active: "Thiamethoxam 25% WG",
      type: "Systemic Insecticide",
      dose_per_acre: { unit: "g", value: 80, light: 60, moderate: 80, severe: 100 },
      water_per_acre: 100,
      spray_interval: 14,
      application: "Effective against sucking pests (aphids, whitefly, thrips). Systemic action — apply early in the season",
      application_ur: "رس چوسنے والے کیڑوں کے لیے مؤثر۔ سیزن کے شروع میں استعمال کریں",
      pki_brand: "Actara 25WG (Syngenta)"
    },
    safety: "Identify pest before spraying — do not use insecticide for fungal disease. Wear gloves and goggles. Avoid spraying near water. Pre-harvest: 7 days.",
    safety_ur: "چھڑکاؤ سے پہلے کیڑے کی شناخت کریں۔ پھپھوندی کے لیے کیڑے مار دوا نہ لگائیں۔ پانی کے قریب چھڑکاؤ نہ کریں۔"
  }
};

// ── STATE ──
let currentUnit = 'acre';

// ── UNIT TOGGLE ──
window.setUnit = function(unit) {
  currentUnit = unit;
  document.getElementById('btnAcre').classList.toggle('active', unit === 'acre');
  document.getElementById('btnMarla').classList.toggle('active', unit === 'marla');
};

// ── HELPERS ──
function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showCalcError(en, ur) {
  const box = document.getElementById('calcError');
  if (!box) return;
  box.innerHTML = `${escapeHtml(en)}<span class="ur">${escapeHtml(ur)}</span>`;
  box.classList.remove('hidden');
}

function clearCalcError() {
  const box = document.getElementById('calcError');
  if (!box) return;
  box.innerHTML = '';
  box.classList.add('hidden');
}

function getSeverityLabel(severity) {
  const map = {
    light: { en: 'Light', ur: 'ہلکی' },
    moderate: { en: 'Moderate', ur: 'درمیانی' },
    severe: { en: 'Severe', ur: 'شدید' }
  };
  return map[severity] || { en: severity, ur: severity };
}

function getRecommendationNote(text) {
  const lower = String(text || '').toLowerCase();
  if (lower.includes('vector control')) {
    return {
      en: 'This is vector-control guidance, not a direct cure for the disease.',
      ur: 'یہ بیماری کا براہِ راست علاج نہیں بلکہ بیماری پھیلانے والے کیڑے کے کنٹرول کی تجویز ہے۔'
    };
  }
  if (lower.includes('nutrient') || lower.includes('micronutrient')) {
    return {
      en: 'This is nutritional support guidance, not a direct fungicide treatment.',
      ur: 'یہ براہِ راست فنجیسائیڈ علاج نہیں بلکہ غذائی سپورٹ کی تجویز ہے۔'
    };
  }
  return {
    en: 'Use only according to label directions and local advisory guidance.',
    ur: 'ہمیشہ دوا کے لیبل اور مقامی زرعی مشورے کے مطابق استعمال کریں۔'
  };
}

function formatWaterText(pest, acres, lang = 'en') {
  if (pest.water_per_acre > 0) {
    const total = Math.round(pest.water_per_acre * acres);
    return lang === 'ur'
      ? `${total} لیٹر (فی ایکڑ ${pest.water_per_acre} لیٹر)`
      : `${total} L (${pest.water_per_acre} L/acre)`;
  }
  return lang === 'ur' ? 'دانے دار — مٹی میں ملائیں' : 'Granular — mix into soil';
}

function formatIntervalText(pest, lang = 'en') {
  if (pest.spray_interval > 0) {
    return lang === 'ur'
      ? `ہر ${pest.spray_interval} دن بعد`
      : `Every ${pest.spray_interval} days`;
  }
  return lang === 'ur' ? 'مٹی میں ایک بار استعمال' : 'Single soil application';
}

// ── CROP → DISEASE DROPDOWN ──
window.onCropChange = function() {
  clearCalcError();

  const crop = document.getElementById('cropSelect').value;
  const diseaseEl = document.getElementById('diseaseSelect');

  if (!crop) {
    diseaseEl.innerHTML = '<option value="">-- Select Crop First / پہلے فصل منتخب کریں --</option>';
    return;
  }

  const options = [
    '<option value="">-- Select Disease / بیماری منتخب کریں --</option>',
    ...CROP_DISEASES[crop].map(d => `<option value="${escapeHtml(d)}">${escapeHtml(d)} — ${escapeHtml(URDU[d] || d)}</option>`)
  ];

  diseaseEl.innerHTML = options.join('');
  document.getElementById('resultSection').classList.add('hidden');
  document.getElementById('emptyState').classList.remove('hidden');
};

// ── AUTO-FILL FROM DIAGNOSIS ──
window.prefillFromDiagnosis = function(crop, disease) {
  const cropEl = document.getElementById('cropSelect');
  if (cropEl) {
    cropEl.value = crop;
    onCropChange();
    const diseaseEl = document.getElementById('diseaseSelect');
    if (diseaseEl) diseaseEl.value = disease;
  }
};

// ── MAIN CALCULATE ──
window.calculate = function() {
  clearCalcError();

  const crop = document.getElementById('cropSelect').value;
  const disease = document.getElementById('diseaseSelect').value;
  const rawSize = parseFloat(document.getElementById('fieldSize').value);
  const severity = document.getElementById('severity').value;

  if (!crop) return showCalcError(UI.validation.crop.en, UI.validation.crop.ur);
  if (!disease) return showCalcError(UI.validation.disease.en, UI.validation.disease.ur);
  if (!rawSize || rawSize <= 0) return showCalcError(UI.validation.size.en, UI.validation.size.ur);

  const acres = currentUnit === 'marla' ? rawSize / 160 : rawSize;
  const key = `${crop}::${disease}`;
  const data = PESTICIDE_DB[key];

  if (!data) {
    showCalcError(UI.validation.missingData.en, UI.validation.missingData.ur);
    return;
  }

  renderResults(crop, disease, acres, rawSize, severity, data);
};

// ── RENDER RESULTS ──
function renderResults(crop, disease, acres, displaySize, severity, data) {
  const p = data.primary;
  const a = data.alternate;
  const severityLabel = getSeverityLabel(severity);

  document.getElementById('resCropPill').innerHTML =
    `${escapeHtml(crop)} &nbsp;·&nbsp; <span style="font-family:'Noto Nastaliq Urdu',serif;font-weight:600;">${escapeHtml(URDU[crop] || crop)}</span>`;

  document.getElementById('resDiseaseTitle').textContent = disease;
  document.getElementById('resDiseaseUrTitle').textContent = data.disease_ur || (URDU[disease] || disease);

  const primDose = computeDose(p, acres, severity);
  const altDose = computeDose(a, acres, severity);
  const primWater = p.water_per_acre > 0 ? Math.round(p.water_per_acre * acres) : null;

  const statsEl = document.getElementById('summaryStats');
  statsEl.innerHTML = `
    <div class="pc-stat-box">
      <div class="pc-stat-val">${displaySize}</div>
      <div class="pc-stat-lbl">
        ${currentUnit === 'marla' ? 'Field Size' : 'Field Size'}
        <span class="ur">${currentUnit === 'marla' ? 'کھیت کا رقبہ (مرلہ)' : 'کھیت کا رقبہ (ایکڑ)'}</span>
      </div>
    </div>
    <div class="pc-stat-box">
      <div class="pc-stat-val">${acres < 1 ? acres.toFixed(2) : acres.toFixed(1)}</div>
      <div class="pc-stat-lbl">
        ${UI.labels.acresEn}
        <span class="ur">${UI.labels.acresUr}</span>
      </div>
    </div>
    <div class="pc-stat-box">
      <div class="pc-stat-val">${primWater !== null ? primWater + 'L' : 'Granular'}</div>
      <div class="pc-stat-lbl">
        ${UI.labels.waterPrimaryEn}
        <span class="ur">${UI.labels.waterPrimaryUr}</span>
      </div>
    </div>
    <div class="pc-stat-box">
      <div class="pc-stat-val">${severityLabel.en}</div>
      <div class="pc-stat-lbl">
        ${UI.labels.severityEn}
        <span class="ur">${UI.labels.severityUr}: ${severityLabel.ur}</span>
      </div>
    </div>
  `;

  const gridEl = document.getElementById('pesticideGrid');
  gridEl.innerHTML = [
  buildPestCard(p, primDose, acres, 'primary', 'ur'),
  buildPestCard(a, altDose, acres, 'alt', 'ur'),
  buildPestCard(p, primDose, acres, 'primary', 'en'),
  buildPestCard(a, altDose, acres, 'alt', 'en')
].join('');

  const safetyEl = document.getElementById('safetyStrip');
  document.getElementById('safetyBody').innerHTML =
    `${escapeHtml(data.safety)}<span class="ur">${escapeHtml(data.safety_ur)}</span>`;
  safetyEl.style.display = 'flex';

  document.getElementById('emptyState').classList.add('hidden');
  document.getElementById('resultSection').classList.remove('hidden');
  document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function computeDose(pestInfo, acres, severity) {
  const d = pestInfo.dose_per_acre;
  const base = d[severity] !== undefined ? d[severity] : d.value;
  const total = base * acres;
  const unit = d.unit;

  return {
    perAcre: base,
    total: total.toFixed(1),
    unit
  };
}

function buildPestCard(pest, dose, acres, type, lang = 'en') {
  const tagClass = type === 'primary' ? 'primary' : 'alt';
  const headClass = type === 'primary' ? 'primary' : 'alt';
  const note = getRecommendationNote(pest.tag);

  if (lang === 'ur') {
  return `
    <div class="pc-pest-card ur-card">
      <div class="pc-pest-head ${headClass}">
        <span class="pc-lang-chip">${UI.labels.urdu}</span>
        <span class="pc-pest-tag ${tagClass}">${escapeHtml(type === 'primary' ? UI.labels.primaryUr : UI.labels.altUr)}</span>
      </div>

      <div class="pc-pest-body">
        <div class="pc-pest-rows">
          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">برانڈ نام</span>
            <span class="pc-pest-row-val">${escapeHtml(pest.brand)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">فعال جز</span>
            <span class="pc-pest-row-val">${escapeHtml(pest.active)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">قسم</span>
            <span class="pc-pest-row-val">${escapeHtml(pest.type)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">فی ایکڑ مقدار</span>
            <span class="pc-pest-row-val highlight">${escapeHtml(String(dose.perAcre))} ${escapeHtml(dose.unit)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">آپ کے کھیت کے لیے کل مقدار</span>
            <span class="pc-pest-row-val highlight-amber">${escapeHtml(String(dose.total))} ${escapeHtml(dose.unit)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">درکار پانی</span>
            <span class="pc-pest-row-val">${escapeHtml(formatWaterText(pest, acres, 'ur'))}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">وقفہ</span>
            <span class="pc-pest-row-val">${escapeHtml(formatIntervalText(pest, 'ur'))}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">طریقہ کار</span>
            <span class="pc-pest-row-val">${escapeHtml(pest.application_ur || pest.application)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">سفارش کی نوعیت</span>
            <span class="pc-pest-row-val">${escapeHtml(note.ur)}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

  return `
    <div class="pc-pest-card">
      <div class="pc-pest-head ${headClass}">
        <span class="pc-pest-tag ${tagClass}">${escapeHtml(type === 'primary' ? UI.labels.primaryEn : UI.labels.altEn)}</span>
        <span class="pc-lang-chip">${UI.labels.english}</span>
      </div>

      <div class="pc-pest-body">
        <div class="pc-pest-rows">
          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">${UI.labels.brandEn}</span>
            <span class="pc-pest-row-val" style="font-size:15px;font-weight:800;">${escapeHtml(pest.brand)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">${UI.labels.activeEn}</span>
            <span class="pc-pest-row-val" style="font-size:12px;">${escapeHtml(pest.active)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">${UI.labels.typeEn}</span>
            <span class="pc-pest-row-val" style="font-size:12px;">${escapeHtml(pest.type)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">${UI.labels.doseEn}</span>
            <span class="pc-pest-row-val highlight">${escapeHtml(String(dose.perAcre))} ${escapeHtml(dose.unit)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">${UI.labels.totalEn}</span>
            <span class="pc-pest-row-val highlight-amber">${escapeHtml(String(dose.total))} ${escapeHtml(dose.unit)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">${UI.labels.waterEn}</span>
            <span class="pc-pest-row-val">${escapeHtml(formatWaterText(pest, acres, 'en'))}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">${UI.labels.intervalEn}</span>
            <span class="pc-pest-row-val">${escapeHtml(formatIntervalText(pest, 'en'))}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">${UI.labels.applyEn}</span>
            <span class="pc-pest-row-val" style="font-size:12px;text-align:left;">${escapeHtml(pest.application)}</span>
          </div>

          <div class="pc-pest-row">
            <span class="pc-pest-row-lbl">${UI.labels.noteEn}</span>
            <span class="pc-pest-row-val" style="font-size:12px;text-align:left;">${escapeHtml(note.en)}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ── RESET ──
window.resetCalc = function() {
  clearCalcError();

  document.getElementById('cropSelect').value = '';
  document.getElementById('diseaseSelect').innerHTML =
    '<option value="">-- Select Crop First / پہلے فصل منتخب کریں --</option>';
  document.getElementById('fieldSize').value = '';
  document.getElementById('severity').value = 'moderate';

  currentUnit = 'acre';
  document.getElementById('btnAcre').classList.add('active');
  document.getElementById('btnMarla').classList.remove('active');

  document.getElementById('resultSection').classList.add('hidden');
  document.getElementById('emptyState').classList.remove('hidden');

  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Optional: allow Enter key in field size to trigger calculation
document.addEventListener('DOMContentLoaded', function () {
  const sizeInput = document.getElementById('fieldSize');
  if (sizeInput) {
    sizeInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        calculate();
      }
    });
  }
});