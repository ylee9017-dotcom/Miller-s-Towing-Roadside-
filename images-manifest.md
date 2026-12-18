# Images Manifest — Night Dispatch Console

Replace AI/stock images with real company truck and technician photos whenever available. **Do not caption stock or AI scenes as "our truck" or "our team."**

All filenames are descriptive kebab-case. Export WebP as primary with JPG fallback. Strip EXIF location data before upload if needed, and keep hero under 180 KB and section/card images under 100 KB.

| Slot | Filename | Target Size | Aspect | Source Rule | Generated Preview Asset |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1. Hero Background | `hero-flatbed-tow-truck-night.webp` (+ `.jpg`) | `1920x1080` (<180 KB) | `16:9` | AI-OK or Real Photo | `/src/assets/images/hero_night_tow_1797624051318.jpg` |
| 2. Flatbed Towing Card | `flatbed-towing-rain-wet-street-night.webp` (+ `.jpg`) | `1200x800` (<100 KB) | `4:3` / `3:2` | Real Photo Preferred / AI-OK | `/src/assets/images/service_flatbed_night_1797624050684.jpg` |
| 3. Heavy-Duty Card | `heavy-duty-wrecker-highway-overpass.webp` (+ `.jpg`) | `1200x800` (<100 KB) | `4:3` / `3:2` | Real Photo Preferred / AI-OK | `/src/assets/images/service_heavy_duty_1797624051738.jpg` |
| 4. Jump Start & Battery | `roadside-battery-jump-start-night.webp` (+ `.jpg`) | `800x600` (<100 KB) | `4:3` | Real Photo Preferred / AI-OK | `/src/assets/images/service_roadside_jump_1797624053729.jpg` |
| 5. Flat Tire / Safety Triangles | `highway-shoulder-safety-triangles-night.webp` (+ `.jpg`) | `800x600` (<100 KB) | `4:3` | AI-OK | `/src/assets/images/service_tire_lockout_1797624051820.jpg` |
| 6. Winch-Out Recovery | `off-road-winch-cable-recovery-night.webp` (+ `.jpg`) | `1200x800` (<100 KB) | `4:3` / `3:2` | Real Photo Preferred / AI-OK | `/src/assets/images/service_winch_recovery_1797624052016.jpg` |
| 7. Motorcycle Towing | `motorcycle-soft-strap-flatbed-night.webp` (+ `.jpg`) | `800x600` (<100 KB) | `4:3` | Real Photo Preferred | Inline technical SVG visual (swap with real photo) |
| 8. Fuel Delivery | `emergency-fuel-delivery-roadside-night.webp` (+ `.jpg`) | `800x600` (<100 KB) | `4:3` | AI-OK or Real Photo | Inline technical SVG visual (swap with real photo) |
| 9. Open Graph / Social | `og-towing-roadside-dispatch-1200x630.jpg` | `1200x630` (<180 KB) | `1.91:1` | Crop of Slot 1 | Crop `/src/assets/images/hero_night_tow_1797624051318.jpg` |

---

## Alt Text (70–125 characters each, describes what is visible, no "image of")

1. **Hero**: `Flatbed tow truck with amber roof beacons parked beside a rain-wet multi-lane highway shoulder during blue hour at night` (121 chars)
2. **Flatbed Towing**: `Hydraulic flatbed tow truck tilted to load a dark sedan under streetlights on a rain-slicked city street at night` (113 chars)
3. **Heavy-Duty Towing**: `Heavy-duty commercial recovery wrecker with glowing amber beacon lights parked along a wet concrete highway overpass` (117 chars)
4. **Jump Start & Battery**: `Dark sedan on a roadside shoulder at night with an open hood lit by an amber work lamp during light rain` (104 chars)
5. **Flat Tire / Triangles**: `Orange reflective highway safety triangles spaced along a wet asphalt shoulder leading to a car with hazard lights` (116 chars)
6. **Winch-Out Recovery**: `Steel tow winch cable stretched taut across a wet grassy highway embankment lit by amber spotlights at night` (108 chars)
7. **Motorcycle Towing**: `Cruiser motorcycle secured upright with soft tie-down straps and a front wheel chock on a clean flatbed deck at night` (117 chars)
8. **Fuel Delivery**: `DOT-approved red safety fuel canister resting beside an open car fuel door on a quiet roadside shoulder at dusk` (111 chars)
9. **OG Image**: `Night highway flatbed tow truck with warm amber beacon glow on rain-wet asphalt for 24/7 roadside assistance` (108 chars)

---

## AI Prompt Specifications

Prompt template:
`"[subject], [scene], [time of day], cinematic lighting, cool navy shadows with warm orange amber beacon highlights, ultra realistic, 16:9, no text, no logos, no license plates, no watermark, correct vehicle proportions"`

1. **Hero (`hero-flatbed-tow-truck-night.webp`)**:
   `Modern flatbed tow truck with glowing amber roof beacon lights carrying a dark sedan, parked along a rain-wet multi-lane highway shoulder with subtle mist and blurred distant taillights, blue hour night, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, ultra realistic, 16:9, no text, no logos, no license plates, no watermark, correct vehicle proportions`
2. **Flatbed Towing (`flatbed-towing-rain-wet-street-night.webp`)**:
   `Sleek tilted hydraulic flatbed tow truck loading a dark sedan, rain-slicked quiet urban avenue with soft streetlight reflections, night, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, ultra realistic, 16:9, no text, no logos, no license plates, no watermark, correct vehicle proportions`
3. **Heavy-Duty Towing (`heavy-duty-wrecker-highway-overpass.webp`)**:
   `Heavy-duty commercial recovery tow truck parked next to guardrails, wide concrete highway overpass with damp asphalt, dusk turning to night, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, ultra realistic, 16:9, no text, no logos, no license plates, no watermark, correct vehicle proportions`
4. **Jump Start & Battery (`roadside-battery-jump-start-night.webp`)**:
   `Dark passenger car with open hood and technician holding warm amber work lamp, safe roadside highway shoulder in light rain, night, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, ultra realistic, 16:9, no text, no logos, no license plates, no watermark, correct vehicle proportions`
5. **Flat Tire / Triangles (`highway-shoulder-safety-triangles-night.webp`)**:
   `Orange reflective roadside safety triangles lined up behind a parked sedan with amber hazard lights, rain-wet asphalt highway shoulder, night, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, ultra realistic, 16:9, no text, no logos, no license plates, no watermark, correct vehicle proportions`
6. **Winch-Out Recovery (`off-road-winch-cable-recovery-night.webp`)**:
   `Taut heavy steel winch cable extending from a recovery tow truck on pavement, damp grassy roadside embankment illuminated by warm spotlights, moody night sky, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, ultra realistic, 16:9, no text, no logos, no license plates, no watermark, correct vehicle proportions`
7. **Motorcycle Towing (`motorcycle-soft-strap-flatbed-night.webp`)**:
   `Touring motorcycle upright in a steel front wheel chock with soft nylon tie-down straps, rain-dampened flatbed deck under amber safety beacons, night, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, ultra realistic, 16:9, no text, no logos, no license plates, no watermark, correct vehicle proportions`
8. **Fuel Delivery (`emergency-fuel-delivery-roadside-night.webp`)**:
   `Unmarked safety fuel container next to a passenger car open fuel filler door, quiet wet suburban roadside shoulder with amber beacon reflections in background, blue hour night, cinematic lighting, cool navy shadows with warm orange amber beacon highlights, ultra realistic, 16:9, no text, no logos, no license plates, no watermark, correct vehicle proportions`
9. **OG Image (`og-towing-roadside-dispatch-1200x630.jpg`)**:
   Crop Slot 1 to `1200x630` centered on the tow truck cab and amber roof beacon reflection, leaving clean dark navy space along the top edge.
