# TechLayoff Pulse — Real-Time Tech Layoff Tracker 2026

A premium, interactive, standalone dashboard for tracking tech industry layoffs. 
Designed with a modern dark theme, glassmorphism UI, and real-time news integration.

## 🚀 Features

- **No Server Required**: Runs entirely from the local folder. Just double-click `index.html`.
- **Live News Feed**: Automatically fetches the latest layoff news from Google News RSS via an API proxy.
- **Auto-Refresh Engine**: Fetches new headlines every 30 minutes.
- **Interactive Charts**: Custom-built CSS/JS bar charts and progress trackers.
- **Premium Design**: Dark mode UI with animated gradients, glassmorphism, and scroll reveals.
- **Responsive**: Fully optimized for desktop, tablet, and mobile viewing.

## 📂 Project Structure

This project is intentionally kept simple with zero build tools or dependencies.

```
layoff-tracker/
├── index.html   # Main dashboard structure (HTML5)
├── styles.css   # Premium styling and animations (CSS3)
└── app.js       # Data, logic, and interactivity (Vanilla JS)
```

## 🛠️ How to Use & Update

The dashboard is built to be easily maintained without needing a database.

### Viewing the Dashboard
Simply double-click `index.html` to open it in any modern web browser.

### Updating the Data
All static data (charts, company counts, timeline) is stored directly in `app.js` for easy access.

1. Open `app.js` in any text editor (VS Code, Notepad++, etc.)
2. Locate the `SITE_DATA` object at the very top of the file.
3. Update the numbers in the `summary` section.
4. Add or edit entries in `topCompanies`, `recentLayoffs`, or `timeline`.
5. Save the file and refresh your browser.

### Live News Updates
You do **not** need to manually update the news feed. The JavaScript engine handles this automatically:
- On load, it fetches the latest headlines for "tech layoffs 2026".
- It auto-refreshes every 30 minutes as long as the tab is open.
- If you're offline or the API fails, it gracefully falls back to cached headlines.

## 🎨 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: CSS Variables, Grid, Flexbox, Keyframe Animations, Backdrop-filter
- **JavaScript (ES6+)**: Fetch API, Intersection Observer, DOM Manipulation
- **Fonts**: Inter & JetBrains Mono (via Google Fonts)

---
*Created as a real-time data visualization tool for tracking workforce shifts in the technology sector.*
