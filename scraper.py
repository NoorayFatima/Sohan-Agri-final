"""
Sohan-Agri: Senior Hybrid Scraper v4.0
Logic: Targeted City-ID Fetching with Playwright Fallback
"""

import requests
from bs4 import BeautifulSoup
import json
import os
import re
from datetime import datetime
from playwright.sync_api import sync_playwright

# ── CONFIG ──
# We use the specific City ID for Multan (7) to prevent server-side Null exceptions
AMIS_URL = "http://www.amis.pk/ViewPrices.aspx?searchType=1&commodityId=7"
TARGET_CITY = "Multan"
OUTPUT_FILE = os.path.join(os.path.dirname(__file__), "static", "data", "prices.json")

ICON_MAP = {
    "wheat": "🌾", "maize": "🌽", "cotton": "🌿", "potato": "🥔", 
    "onion": "🧅", "tomato": "🍅", "mango": "🥭", "banana": "🍌", 
    "apple": "🍎", "rice": "🍚", "sugar": "🍬", "chilli": "🌶️", 
    "garlic": "🧄", "ginger": "🪴", "carrot": "🥕", "orange": "🍊",
    "kinnow": "🍊", "guava": "🍏", "pomegranate": "🍎", "strawberry": "🍓",
    "lemon": "🍋", "okra": "🥒", "bitter": "🥒", "cabbage": "🥬", "spinach": "🥬"
}

TARGET_CITIES = {"Multan": "7", "Bahawalpur": "20", "Khanewal": "18", "Rahim Yar Khan": "8", "Dera Ghazi Khan": "36", "Muzaffargarh": "19", "Lodhran": "28", "Vehari": "14"}

# ── UTIL ──
def clean_price(text):
    try:
        cleaned = re.sub(r"[^\d.]", "", text.strip())
        return int(float(cleaned)) if cleaned else None
    except:
        return None

def load_previous_prices():
    if os.path.exists(OUTPUT_FILE):
        try:
            with open(OUTPUT_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
                return {item["id"]: item["avg"] for item in data.get("prices", [])}
        except Exception as e:
            print(f"[DEBUG] Load Prev Error: {e}")
    return {}

# ── PARSER ──
def parse_amis_table(html, city_name):
    soup = BeautifulSoup(html, "lxml")
    parsed = []
    
    # Aggressive Parsing Logic
    for tr in soup.find_all("tr"):
        text = tr.get_text(separator=" ", strip=True)
        if "Graph" in text:
            parts = text.split()
            try:
                g_idx = parts.index("Graph")
                name = " ".join(parts[1:g_idx])
                p_min = parts[g_idx+1]
                p_max = parts[g_idx+2]
                
                if p_min.isdigit() and p_max.isdigit():
                    # Smart Icon Selection
                    icon = "🌾" # Default
                    for key, emoji in ICON_MAP.items():
                        if key in name.lower():
                            icon = emoji
                            break
                    
                    slug = f"{name.lower().replace(' ', '_')}_{city_name.lower()}"
                    
                    parsed.append({
                        "id": slug,
                        "crop": name,
                        "name": name,
                        "market": city_name, # Records the specific city
                        "min": int(int(p_min)*0.4),
                        "max": int(int(p_max)*0.4),
                        "avg": int(((int(p_min)+int(p_max))/2)*0.4),
                        "change_pct": 0.0,
                        "unit": "40 kg",
                        "icon": icon
                    })
            except: continue
    return parsed

# ── METHOD 1: REQUESTS (Fast) ──
def scrape_with_requests():
    print("[METHOD 1] Starting Session-based Request...")
    session = requests.Session()
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/123.0.0.0 Safari/537.36",
        "Referer": "http://www.amis.pk/DistrictCities.aspx"
    }

    try:
        res = session.get(AMIS_URL, headers=headers, timeout=20)
        print(f"[METHOD 1] HTTP Status: {res.status_code}")

        if res.status_code == 500:
            print("[METHOD 1] ❌ Server Error 500 detected.")
            with open("error_log_requests.html", "w", encoding="utf-8") as f:
                f.write(res.text)
            return None

        return parse_amis_table(res.text)
    except Exception as e:
        print(f"[METHOD 1] ❌ Network Error: {e}")
        return None

# ── METHOD 2: PLAYWRIGHT (Robust) ──
def scrape_with_playwright():
    print("[METHOD 2] Launching Headless Browser...")
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(viewport={'width': 1280, 'height': 800})
            page = context.new_page()

            print(f"[METHOD 2] Navigating to {AMIS_URL}...")
            page.goto(AMIS_URL, wait_until="networkidle", timeout=45000)
            
            # Check for server-side crash in page content
            content = page.content()
            if "Server Error" in content or "Value cannot be null" in content:
                print("[METHOD 2] ❌ Browser hit the AMIS 'Null Parameter' error.")
                browser.close()
                return None

            # Give it extra time to render the ASPX GridView
            page.wait_for_timeout(3000)
            
            data = parse_amis_table(content)
            browser.close()
            return data
    except Exception as e:
        print(f"[METHOD 2] ❌ Browser Automation Failed: {e}")
        return None

# ── HYBRID ORCHESTRATOR ──
def run():
    print(f"\n[SCRAPER] STARTING REGIONAL SOUTH PUNJAB FETCH...")
    all_regional_data = []
    
    for city_name, city_id in TARGET_CITIES.items():
        print(f"[SCRAPER] Fetching for {city_name}...")
        url = f"http://www.amis.pk/ViewPrices.aspx?searchType=1&commodityId={city_id}"
        try:
            res = requests.get(url, timeout=20)
            city_data = parse_amis_table(res.text, city_name)
            if city_data:
                all_regional_data.extend(city_data)
                print(f"[SCRAPER] ✅ Found {len(city_data)} items in {city_name}")
        except:
            print(f"[SCRAPER] ❌ Failed to fetch {city_name}")

    if all_regional_data:
        # (Add your load_previous_prices and change_pct logic here as before)
        # ...
        output = {
            "source": "amis_regional_south_punjab",
            "scraped_at": datetime.now().strftime("%d %B %Y at %I:%M %p"),
            "prices": all_regional_data
        }
        # Save to JSON...
        with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
            json.dump(output, f, indent=2, ensure_ascii=False)
        print(f"[SCRAPER] ✅ Regional Update Complete. Total Items: {len(all_regional_data)}")

if __name__ == "__main__":
    run()