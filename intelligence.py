"""
intelligence.py  —  Sohan-Agri Crop Disease Intelligence Dashboard
===================================================================
Flask Blueprint providing:
  GET /intelligence              → Main dashboard UI page
  GET /api/disease-insights      → JSON: disease risk for crop + month

Drop beside app.py, then in app.py:
    from intelligence import intelligence_bp
    app.register_blueprint(intelligence_bp)

Data file: static/data/int_disease_data.json
"""

import json
import os
from datetime import datetime
from flask import Blueprint, render_template, request, jsonify

intelligence_bp = Blueprint("intelligence", __name__)

# ── Path to the JSON data file ──────────────────────────────────────
DATA_PATH = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "static", "data", "disease-data.json"
)

# ── Month number → name mapping ─────────────────────────────────────
MONTH_NAMES = {
    1: "January",   2: "February",  3: "March",
    4: "April",     5: "May",       6: "June",
    7: "July",      8: "August",    9: "September",
    10: "October",  11: "November", 12: "December"
}

MONTH_NAMES_UR = {
    1: "جنوری",    2: "فروری",   3: "مارچ",
    4: "اپریل",    5: "مئی",     6: "جون",
    7: "جولائی",  8: "اگست",   9: "ستمبر",
    10: "اکتوبر", 11: "نومبر", 12: "دسمبر"
}

# ── Risk level display metadata ─────────────────────────────────────
RISK_META = {
    "high":     {"label_en": "High Risk",     "label_ur": "زیادہ خطرہ",    "color": "#b83228", "bg": "#fdecea", "badge": "ALERT"},
    "moderate": {"label_en": "Moderate Risk", "label_ur": "درمیانہ خطرہ", "color": "#b86e00", "bg": "#fdf3e3", "badge": "WATCH"},
    "low":      {"label_en": "Low Risk",      "label_ur": "کم خطرہ",      "color": "#2a7a4b", "bg": "#eaf5ee", "badge": "MONITOR"},
    "none":     {"label_en": "No Risk",       "label_ur": "کوئی خطرہ نہیں","color": "#857f74", "bg": "#f6f3ee", "badge": "SAFE"},
}


def load_data():
    """Load and return the disease intelligence JSON dataset."""
    try:
        with open(DATA_PATH, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return None
    except json.JSONDecodeError as e:
        print(f"[Intelligence] JSON parse error: {e}")
        return None


def get_crop(data, crop_id):
    """Return crop dict by id, or None."""
    for crop in data.get("crops", []):
        if crop["id"] == crop_id:
            return crop
    return None


def build_insights(crop, month_num):
    """
    Given a crop dict and a month number (1–12),
    return a structured insights dict:
      - diseases with their risk for this month
      - sorted high → moderate → low → none
      - bilingual advisory text
      - seasonal context statement
    """
    month_str = str(month_num)
    month_name = MONTH_NAMES.get(month_num, "")
    month_name_ur = MONTH_NAMES_UR.get(month_num, "")

    diseases_out = []
    for disease in crop.get("diseases", []):
        risk_this_month = disease.get("risk_by_month", {}).get(month_str, "none")
        meta = RISK_META.get(risk_this_month, RISK_META["none"])

        diseases_out.append({
            "id":           disease["id"],
            "name_en":      disease["name_en"],
            "name_ur":      disease["name_ur"],
            "type":         disease["type"],
            "vector":       disease.get("vector", ""),
            "risk_month":   risk_this_month,
            "risk_label_en": meta["label_en"],
            "risk_label_ur": meta["label_ur"],
            "risk_color":   meta["color"],
            "risk_bg":      meta["bg"],
            "risk_badge":   meta["badge"],
            "peak_months":  [MONTH_NAMES[m] for m in disease.get("peak_months", [])],
            "symptoms_en":  disease.get("symptoms_en", ""),
            "symptoms_ur":  disease.get("symptoms_ur", ""),
            "advisory_en":  disease.get("advisory_en", ""),
            "advisory_ur":  disease.get("advisory_ur", ""),
            "source":       disease.get("source", ""),
            "source_detail":disease.get("source_detail", ""),
        })

    # Sort: high first, then moderate, low, none
    risk_order = {"high": 0, "moderate": 1, "low": 2, "none": 3}
    diseases_out.sort(key=lambda d: risk_order.get(d["risk_month"], 4))

    # Count active alerts (non-none)
    alert_count = sum(1 for d in diseases_out if d["risk_month"] != "none")
    high_count  = sum(1 for d in diseases_out if d["risk_month"] == "high")

    # Build a seasonal context statement (honest, research-based wording)
    if high_count >= 2:
        context_en = (
            f"Based on historical research data from South Punjab, {month_name} is a "
            f"HIGH RISK month for {crop['name_en']} crops. Multiple diseases are at their "
            f"seasonal peak. Proactive monitoring and preventive sprays are strongly recommended."
        )
        context_ur = (
            f"جنوبی پنجاب کی تاریخی تحقیقی معلومات کے مطابق، {month_name_ur} میں "
            f"{crop['name_ur']} کے لیے کئی بیماریاں عروج پر ہوتی ہیں۔ فوری نگرانی اور احتیاطی چھڑکاؤ ضروری ہے۔"
        )
    elif high_count == 1:
        context_en = (
            f"Historical research shows {month_name} carries elevated risk for one critical "
            f"{crop['name_en']} disease in South Punjab. Monitor crops closely and prepare treatment materials."
        )
        context_ur = (
            f"تاریخی اعداد و شمار کے مطابق {month_name_ur} میں {crop['name_ur']} کی ایک اہم بیماری "
            f"کا خطرہ زیادہ ہے۔ فصل کی نگرانی کریں اور علاج کی تیاری رکھیں۔"
        )
    elif alert_count > 0:
        context_en = (
            f"{month_name} is a moderate-risk month for {crop['name_en']} in South Punjab. "
            f"Some diseases are seasonally active. Regular field scouting is advised."
        )
        context_ur = (
            f"{month_name_ur} میں {crop['name_ur']} کے لیے درمیانہ خطرہ ہے۔ "
            f"کچھ بیماریاں فعال ہیں — کھیت کی باقاعدہ نگرانی کریں۔"
        )
    else:
        context_en = (
            f"Based on research data, {month_name} is generally a LOW RISK month for "
            f"{crop['name_en']} diseases in South Punjab. Maintain standard crop hygiene practices."
        )
        context_ur = (
            f"تحقیقی معلومات کے مطابق {month_name_ur} میں {crop['name_ur']} کے لیے "
            f"بیماریوں کا خطرہ عام طور پر کم ہوتا ہے۔ معمول کی دیکھ بھال جاری رکھیں۔"
        )

    return {
        "crop_id":       crop["id"],
        "crop_name_en":  crop["name_en"],
        "crop_name_ur":  crop["name_ur"],
        "crop_icon":     crop["icon"],
        "crop_regions":  crop.get("regions", []),
        "month_num":     month_num,
        "month_name":    month_name,
        "month_name_ur": month_name_ur,
        "context_en":    context_en,
        "context_ur":    context_ur,
        "alert_count":   alert_count,
        "high_count":    high_count,
        "diseases":      diseases_out,
    }


# ══════════════════════════════════════════════════════════════════════
#  ROUTES
# ══════════════════════════════════════════════════════════════════════

@intelligence_bp.route("/intelligence")
def intelligence():
    """Render the main dashboard HTML page."""
    data = load_data()
    crops = []
    if data:
        crops = [
            {"id": c["id"], "name_en": c["name_en"],
             "name_ur": c["name_ur"], "icon": c["icon"]}
            for c in data.get("crops", [])
        ]
    current_month = datetime.now().month
    return render_template(
        "intelligence.html",
        crops=crops,
        current_month=current_month,
        month_names=MONTH_NAMES,
    )


@intelligence_bp.route("/api/disease-insights")
def api_disease_insights():
    """
    GET /api/disease-insights?crop=cotton&month=7
    Returns JSON with risk levels, advisories, and disease info
    for the given crop and month.

    Query params:
      crop  (required) — crop id: cotton | mango | corn | potato
      month (optional) — integer 1–12; defaults to current month
    """
    data = load_data()
    if not data:
        return jsonify({"error": "Disease data file not found. Check static/data/int_disease_data.json"}), 500

    crop_id = request.args.get("crop", "").strip().lower()
    if not crop_id:
        return jsonify({"error": "crop parameter is required (cotton, mango, corn, potato)"}), 400

    # Month: default to current
    try:
        month_num = int(request.args.get("month", datetime.now().month))
        if not 1 <= month_num <= 12:
            raise ValueError()
    except ValueError:
        return jsonify({"error": "month must be an integer between 1 and 12"}), 400

    crop = get_crop(data, crop_id)
    if not crop:
        valid_ids = [c["id"] for c in data.get("crops", [])]
        return jsonify({
            "error": f"Unknown crop '{crop_id}'. Valid values: {', '.join(valid_ids)}"
        }), 404

    insights = build_insights(crop, month_num)
    insights["meta"] = {
        "source_note": data.get("meta", {}).get("disclaimer", ""),
        "data_sources": data.get("meta", {}).get("sources", []),
    }

    return jsonify(insights)