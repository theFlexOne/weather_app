THIS FILE IS AUTO-GENERATED

# Weather App

**Live weather & forecast built with React, TypeScript, and Vite.**

A modern weather dashboard featuring current conditions, hourly forecast, air quality, pollen levels, and more—powered by the OpenWeatherMap API and Google Places Autocomplete.

---

## 🚀 Features

- 🌤️ Real-time weather conditions (temperature, humidity, dew point, wind, etc.)
- 🕓 Hourly forecast (up to 14 hours)
- 🌫️ Air Quality Index (1–5)
- 🌾 Pollen levels (grass, tree, weed)
- 📍 Auto-location detection by IP
- 🔍 Location search with Google Places autocomplete
- 🧠 (Planned) AI-generated weather summaries using GROQ
- 🧭 UV index, cloud cover, sun & moon data (coming soon)
- 🌈 Custom scrollbar and dynamic background support
- ⚛️ Built with: React, TypeScript, TailwindCSS, TanStack Query, Vite

---

## 🧑‍💻 Installation

Clone the repo and install dependencies:

```bash
git clone https://github.com/theFlexOne/weather_app.git
cd weather_app
npm install
```

Then run the app locally:

```bash
npm run dev
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root with the following values:

```env
VITE_OPEN_WEATHER_MAP_API_ONE_CALL_URL=https://api.openweathermap.org/data/3.0/onecall
VITE_OPEN_WEATHER_MAP_API_AIR_POLLUTION_URL=https://api.openweathermap.org/data/2.5/air_pollution
VITE_OPEN_WEATHER_MAP_API_KEY=your_openweathermap_api_key

VITE_GOOGLE_PLACES_AUTOCOMPLETE_URL=https://maps.googleapis.com/maps/api/place/autocomplete/json
VITE_GOOGLE_GEOCODING_URL=https://maps.googleapis.com/maps/api/geocode/json
VITE_GOOGLE_API_KEY=your_google_api_key

VITE_GROQ_API_KEY=your_groq_api_key (optional, for AI summaries)
```

---

## 🛠 Scripts

| Script          | Purpose                                |
| --------------- | -------------------------------------- |
| `npm run dev`   | Start dev server with Vite             |
| `npm run prod`  | Run Vite in production mode            |
| `npm run build` | Build app (TypeScript + Vite)          |
| `npm run lint`  | Run ESLint                             |
| `npm run db`    | Start JSON server using `data/db.json` |

Make sure you're using Node v24.5.0. You can ensure this with:

```bash
./scripts/nvmUse.sh
```

---

## 📁 Folder Structure

```
src/
  assets/         → Images & icons
  components/     → Reusable UI and layout components
  context/        → Weather context logic and providers
  hooks/          → Custom hooks (weather, location, etc.)
  styles/         → Tailwind and scrollbar styles
  data/           → Static JSON like weather code mappings
  types/          → TypeScript definitions
  utils.ts        → Helpers (formatting, indexes, etc.)
```

---

## 🧪 Notable Components

- `<CurrentWeather />` – Displays all current metrics
- `<HourlyForecast />` – Horizontally scrollable hourly forecast
- `<WeatherConditionIcon />` – Handles SVG icon mapping via JSON
- `<Header />` – Search bar, dark/light toggle, branding
- `<DragScrollContainer />` – Horizontal drag-to-scroll behavior

---

## 📋 TODO

- [ ] Daily forecast
- [ ] AI weather summary using GROQ
- [ ] Sun & Moon card
- [ ] Theme toggle persistence

---

## 🪪 License

⚠️ This project currently does **not** have an open-source license. Contact the author if you’d like to use it.

---

## 🤝 Contributing

Contributions welcome! Open an issue or PR for feature ideas, bugs, or improvements.
