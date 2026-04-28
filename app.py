''' from flask import Flask, render_template, request, session, redirect, url_for, send_from_directory, jsonify, send_file
from gtts import gTTS
import os
import io
import traceback
import hashlib

app = Flask(__name__)
app.secret_key = "sohan_agri_secure_key_2026"

# 🌍 MULTILINGUAL DICTIONARY 
TRANSLATIONS = {
    "en": {
        "nav_diag": "Diagnosis", "nav_calc": "Calculator", "nav_mandi": "Mandi Live", "nav_map": "Outbreak Map",
        "welcome": "Smart Farming for South Punjab",
        "result_msg": "Listen to Treatment (Urdu/Punjabi)"
    },
    "ur": {
        "nav_diag": "تشخیص", "nav_calc": "کیلکولیٹر", "nav_mandi": "منڈی ریٹس", "nav_map": "آوٹ بریک میپ",
        "welcome": "جنوبی پنجاب کے لیے جدید زراعت",
        "result_msg": "علاج سنیں (اردو/پنجابی)"
    }
}

# 🎙️ AUDIO SETTINGS
# We use a specific folder for our pre-generated reports
AUDIO_REPORTS_DIR = os.path.join('static', 'audio_reports')
if not os.path.exists(AUDIO_REPORTS_DIR):
    os.makedirs(AUDIO_REPORTS_DIR)

@app.context_processor
def inject_translate():
    def _(text_key):
        lang = session.get('locale', 'en')
        return TRANSLATIONS.get(lang, TRANSLATIONS['en']).get(text_key, text_key)
    return dict(_=_)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/diagnose')
def diagnose():
    return render_template('diagnose.html')

@app.route('/calculator')
def calculator():
    return render_template('calculator.html')

@app.route('/set_language/<lang>')
def set_language(lang):
    session['locale'] = lang
    return redirect(request.args.get('next', url_for('index')))

# --- 🚀 THE SENIOR AUDIO ENGINE ---
# This endpoint generates audio and saves it permanently to the disk
@app.route('/get_audio', methods=['POST'])
def get_audio():
    data = request.json
    text = data.get('text', '')

    if not text:
        return jsonify({"error": "No text provided"}), 400

    # 🔑 Create unique hash based on text
    text_hash = hashlib.md5(text.encode('utf-8')).hexdigest()

    filename = f"audio_{text_hash}.mp3"
    filepath = os.path.join('static/audio', filename)

    # ✅ If file already exists → reuse
    if not os.path.exists(filepath):
        tts = gTTS(text=text, lang='ur')
        tts.save(filepath)

    # 🔥 Return unique URL (cache-safe)
    return jsonify({
        "audio_url": f"/static/audio/{filename}"
    })

@app.route('/pesticide-calc')
def pesticide_calc():
    """
    Renders the Pesticide Calculator page.
    Optionally accepts query params ?crop=Cotton&disease=Curl+Virus
    to pre-fill the form when coming from the Diagnosis page.
    """
    crop    = request.args.get('crop', '')
    disease = request.args.get('disease', '')
    return render_template('pesticide_calc.html', prefill_crop=crop, prefill_disease=disease)

@app.route('/mandi')
def mandi():
    """
    Renders the Mandi Live page.
    Shows wholesale market prices for South Punjab crops:
    Cotton, Mango, Corn, Potato and other key commodities.
    Data is served from the embedded JS price database (mandi_live.js)
    which is updated periodically from field reports and AMIS Punjab data.
    """
    return render_template('mandi.html')

if __name__ == '__main__':
    app.run(debug=True, port=5000)  '''

from flask import Flask, render_template, request, session, redirect, url_for, jsonify, send_file

from gtts import gTTS
import os
import json
import hashlib
from datetime import datetime
from geo_map import geo_map_bp
from intelligence import intelligence_bp


app = Flask(__name__)
app.register_blueprint(geo_map_bp)
app.register_blueprint(intelligence_bp)
app.secret_key = "sohan_agri_secure_key_2026"

# ── PATHS ──
PRICES_FILE = os.path.join(os.path.dirname(__file__), "static", "data", "prices.json")

# ── FALLBACK prices (used if prices.json doesn't exist yet) ──
FALLBACK_PRICES = {
    "source": "seed_fallback",
    "scraped_at": "Seed data — run scraper.py to get live prices",
    "market": "Multan",
    "prices": [
        {"id": "cotton_phutti", "crop": "Cotton", "name": "Cotton (Phutti)",       "name_ur": "پھٹی (کپاس)",   "variety": "Seed Cotton — NIAB/CIM varieties", "market": "Multan Ghalla Mandi", "min": 7800,  "max": 9200,  "avg": 8500,  "change_pct": 0.0, "unit": "40 kg", "icon": "🌿", "last_yr_avg": 7600},
        {"id": "cotton_lint",   "crop": "Cotton", "name": "Cotton Lint",            "name_ur": "روئی (لنٹ)",     "variety": "Ginned, Grade A",                 "market": "Multan Textile Market","min": 17500, "max": 21000, "avg": 19200, "change_pct": 0.0, "unit": "40 kg", "icon": "🌿", "last_yr_avg": 17000},
        {"id": "mango_chaunsa", "crop": "Mango",  "name": "Mango — Chaunsa",       "name_ur": "چونسہ آم",       "variety": "Supreme export grade",            "market": "Shujabad Fruit Mandi","min": 3200,  "max": 5500,  "avg": 4200,  "change_pct": 0.0, "unit": "40 kg", "icon": "🥭", "last_yr_avg": 3800},
        {"id": "corn_local",    "crop": "Corn",   "name": "Corn (Makai)",          "name_ur": "مکئی",           "variety": "Local / Desi, Dry",               "market": "Multan Ghalla Mandi", "min": 3100,  "max": 3500,  "avg": 3300,  "change_pct": 0.0, "unit": "40 kg", "icon": "🌽", "last_yr_avg": 3150},
        {"id": "potato_desi",   "crop": "Potato", "name": "Potato (Aloo)",         "name_ur": "آلو",            "variety": "Desi / Kufri Pukhraj",            "market": "Multan Sabzi Mandi",  "min": 1600,  "max": 2400,  "avg": 2000,  "change_pct": 0.0, "unit": "40 kg", "icon": "🥔", "last_yr_avg": 2200},
        {"id": "wheat",         "crop": "Other",  "name": "Wheat (Gandum)",        "name_ur": "گندم",           "variety": "Punjab varieties",                "market": "Multan Ghalla Mandi", "min": 3800,  "max": 4200,  "avg": 4000,  "change_pct": 0.0, "unit": "40 kg", "icon": "🌾", "last_yr_avg": 3700},
        {"id": "onion",         "crop": "Other",  "name": "Onion (Pyaaz)",         "name_ur": "پیاز",           "variety": "Red & white, local",              "market": "Multan Sabzi Mandi",  "min": 1000,  "max": 1800,  "avg": 1400,  "change_pct": 0.0, "unit": "40 kg", "icon": "🧅", "last_yr_avg": 1600},
        {"id": "tomato",        "crop": "Other",  "name": "Tomato (Tamatar)",      "name_ur": "ٹماٹر",          "variety": "All varieties",                   "market": "Multan Sabzi Mandi",  "min": 800,   "max": 2200,  "avg": 1500,  "change_pct": 0.0, "unit": "40 kg", "icon": "🍅", "last_yr_avg": 1200},
    ]
}

# ── MULTILINGUAL DICTIONARY ──
TRANSLATIONS = {
    "en": {
        "nav_diag": "Diagnosis", "nav_calc": "Calculator", "nav_mandi": "Mandi Rates", "nav_map": "Outbreak Map",
        "lab_title": "Sohan-Agri Lab", "lab_status": "Robust Engine Online",
        "btn_camera": "Camera", "btn_gallery": "Gallery", "btn_capture": "Capture Leaf", 
        "btn_analyze": "Run AI Diagnosis", "btn_retake": "New Sample",
        "msg_waiting": "Waiting for Sample Analysis", "msg_warning_title": "Low Confidence Reading",
        "msg_warning_body": "The AI is unsure. Ensure leaf is centered and lighting is bright.",
        "res_crop": "Crop", "res_report_en": "Management Report", "res_report_ur": "Farmer Recommendations",
        "audio_title": "Audio Report", "btn_play": "Play Report", "btn_pause": "Pause", "btn_stop": "Stop",
        "graph_title": "Statistical Confidence Bar"
    },
    "ur": {
        "nav_diag": "تشخیص", "nav_calc": "کیلکولیٹر", "nav_mandi": "منڈی ریٹس", "nav_map": "آوٹ بریک میپ",
        "lab_title": "سوہن ایگری لیب", "lab_status": "انجن آن لائن ہے",
        "btn_camera": "کیمرہ", "btn_gallery": "گیلری", "btn_capture": "تصویر اتاریں", 
        "btn_analyze": "تشخیص شروع کریں", "btn_retake": "نیا نمونہ لیں",
        "msg_waiting": "تجزیہ کے لیے تصویر کا انتظار ہے", "msg_warning_title": "کم اعتمادی کا اشارہ",
        "msg_warning_body": "اے آئی کو شک ہے۔ براہ کرم روشنی اور تصویر کا مرکز بہتر بنائیں۔",
        "res_crop": "فصل", "res_report_en": "انتظامی رپورٹ", "res_report_ur": "کسان کے لیے سفارشات",
        "audio_title": "آڈیو رپورٹ", "btn_play": "رپورٹ سنیں", "btn_pause": "وقفہ", "btn_stop": "روکیں",
        "graph_title": "اے آئی کا یقین (گراف)"
    }
}

AUDIO_REPORTS_DIR = os.path.join("static", "audio_reports")
os.makedirs(AUDIO_REPORTS_DIR, exist_ok=True)
os.makedirs(os.path.join("static", "data"), exist_ok=True)


@app.context_processor
def inject_translate():
    def _(text_key):
        lang = session.get("locale", "en")
        return TRANSLATIONS.get(lang, TRANSLATIONS["en"]).get(text_key, text_key)
    return dict(_=_)


# ── PAGES ──────────────────────────────────────────────────────────────────────

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/diagnose")
def diagnose():
    return render_template("diagnose.html")

@app.route("/calculator")
def calculator():
    return render_template("calculator.html")

@app.route("/mandi")
def mandi():
    return render_template("mandi.html")

@app.route("/geomap")
def geomap():
    return render_template("geomap.html")

@app.route("/intelligence")
def intelligence():
    return render_template("intelligence.html")

@app.route('/reference-bank-builder')
def reference_bank_builder():
    return render_template('reference-bank-builder.html')

@app.route("/pesticide-calc")
def pesticide_calc():
    crop    = request.args.get("crop", "")
    disease = request.args.get("disease", "")
    return render_template("pesticide_calc.html", prefill_crop=crop, prefill_disease=disease)

@app.route("/set_language/<lang>")
def set_language(lang):
    session["locale"] = lang
    return redirect(request.args.get("next", url_for("index")))


# ── API ENDPOINTS ──────────────────────────────────────────────────────────────

@app.route("/api/mandi-prices")
def api_mandi_prices():
    """
    Serves the latest mandi prices as JSON.

    Priority:
      1. Live data from static/data/prices.json  (written by scraper.py)
      2. Fallback seed data embedded in app.py

    The JS frontend calls this endpoint on every page load.
    The PWA service worker caches this response for offline use.

    Response shape:
    {
      "source":     "amis_live" | "seed_fallback" | "cached_fallback",
      "scraped_at": "30 March 2026 at 08:00 AM",
      "market":     "Multan",
      "prices":     [ { ... commodity objects ... } ]
    }
    """
    # Try to load from file first
    if os.path.exists(PRICES_FILE):
        try:
            with open(PRICES_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
            resp = jsonify(data)
            # Cache for 6 hours in the browser / CDN
            resp.headers["Cache-Control"] = "public, max-age=21600"
            return resp
        except Exception as e:
            print(f"[API] Error reading prices.json: {e}")

    # Fallback to embedded seed data
    resp = jsonify(FALLBACK_PRICES)
    resp.headers["Cache-Control"] = "public, max-age=3600"
    return resp


@app.route("/api/mandi-prices/status")
def api_mandi_status():
    """
    Returns metadata about data freshness — used by the frontend
    to show a 'Live' or 'Cached' badge to the user.
    """
    if os.path.exists(PRICES_FILE):
        try:
            mtime = os.path.getmtime(PRICES_FILE)
            age_hours = (datetime.now().timestamp() - mtime) / 3600
            with open(PRICES_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
            return jsonify({
                "status":     "live" if data.get("source") == "amis_live" else "cached",
                "source":     data.get("source"),
                "scraped_at": data.get("scraped_at"),
                "age_hours":  round(age_hours, 1),
                "is_stale":   age_hours > 25   # stale if older than 25 hours
            })
        except Exception:
            pass

    return jsonify({
        "status":     "fallback",
        "source":     "seed_fallback",
        "scraped_at": "Not yet scraped",
        "age_hours":  None,
        "is_stale":   True
    })


# ── AUDIO ──────────────────────────────────────────────────────────────────────

@app.route("/get_audio", methods=["POST"])
def get_audio():
    data = request.json
    text = data.get("text", "")
    if not text:
        return jsonify({"error": "No text provided"}), 400

    text_hash = hashlib.md5(text.encode("utf-8")).hexdigest()
    filename  = f"audio_{text_hash}.mp3"
    filepath  = os.path.join("static", "audio", filename)

    os.makedirs(os.path.dirname(filepath), exist_ok=True)

    if not os.path.exists(filepath):
        tts = gTTS(text=text, lang="ur")
        tts.save(filepath)

    return jsonify({"audio_url": f"/static/audio/{filename}"})

@app.route('/sw.js')
def serve_sw():
    # Looks for sw.js in your main project folder and sends it to the browser
    return send_file(os.path.join(app.root_path, 'sw.js'), mimetype='application/javascript')

@app.route('/manifest.json')
def serve_manifest():
    # Looks for manifest.json in your main project folder
    return send_file(os.path.join(app.root_path, 'manifest.json'), mimetype='application/json')


if __name__ == "__main__":
    app.run(debug=True, port=5000)