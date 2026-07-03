/**
 * TechLayoff Pulse — Standalone Dashboard
 * ========================================
 * Works directly from folder — just open index.html
 * No server or hosting required.
 * 
 * TO UPDATE DATA: Edit the variables below and save.
 * News headlines auto-fetch from Google News RSS.
 * 
 * Last updated: July 2, 2026
 */

// ============================================
// 📊 EDIT THIS DATA TO UPDATE THE DASHBOARD
// ============================================

const SITE_DATA = {
    lastUpdated: "July 2, 2026",

    // ── Main metrics (hero cards) ──
    summary: {
        totalEmployees: 119862,
        totalCompanies: 196,
        totalEvents: 206,
        aiDrivenPercent: 56,
        yoyChange: "+83%",
    },

    // ── Yearly bar chart data ──
    yearlyData: [
        { year: 2020, employees: 80998 },
        { year: 2021, employees: 15823 },
        { year: 2022, employees: 165269 },
        { year: 2023, employees: 265660 },
        { year: 2024, employees: 153160 },
        { year: 2025, employees: 245000 },
        { year: 2026, employees: 119862, current: true },
    ],

    // ── Top companies cards ──
    topCompanies: [
        { name: "Oracle",           count: 30000, detail: "Major restructuring to prioritize AI and cloud infrastructure. Largest single layoff event of 2026.",                     color: "#e74c3c", initial: "OR", tags: ["Enterprise","Cloud","AI Pivot"] },
        { name: "Amazon",           count: 16100, detail: "Corporate role eliminations including Selling Partner Services. Continued from late 2025 restructuring.",                  color: "#ff9900", initial: "AZ", tags: ["E-Commerce","Cloud","Corporate"] },
        { name: "Dell Technologies", count: 11000, detail: "27% total workforce reduction over FY2023-FY2026. Pivoting to AI-optimized hardware.",                                   color: "#007db8", initial: "DL", tags: ["Hardware","Enterprise","AI Pivot"] },
        { name: "Meta",             count: 10400, detail: "~10% of workforce in May 2026. 7,000 reassigned to AI projects. 6,000 open roles cancelled.",                             color: "#0668E1", initial: "MT", tags: ["Social Media","AI","Metaverse"] },
        { name: "Microsoft",        count: 5500,  detail: "~2.5% of global workforce. Affecting sales, consulting, and Xbox gaming division.",                                       color: "#00a4ef", initial: "MS", tags: ["Software","Gaming","Cloud"] },
        { name: "PayPal",           count: 4760,  detail: "~20% of workforce reduction planned over several years. Prioritizing AI adoption in payments.",                           color: "#003087", initial: "PP", tags: ["Fintech","Payments","AI"] },
        { name: "Cisco",            count: 4000,  detail: "Redirecting investment toward security and AI. Additional 471 California jobs cut in June.",                               color: "#049fd9", initial: "CS", tags: ["Networking","Security","AI"] },
        { name: "Intel",            count: 24000, detail: "Cumulative 23,000-24,000 across 2024-2026. Massive restructuring of semiconductor operations.",                           color: "#0071c5", initial: "IN", tags: ["Semiconductor","Hardware","Restructuring"] },
    ],

    // ── Recent layoff feed ──
    recentLayoffs: [
        { company: "Microsoft",    count: "~5,500",  desc: "Sales, consulting & Xbox — fiscal year restructuring",       date: "Jul 2026", color: "#00a4ef" },
        { company: "SAS",          count: "300",      desc: "Analytics software company workforce reduction",             date: "Jun 2026", color: "#0277BD" },
        { company: "Walmart Tech", count: "~400",     desc: "Silicon Valley tech roles elimination planned for August",   date: "Jun 2026", color: "#0071dc" },
        { company: "Cisco",        count: "471",      desc: "Additional California job cuts in security/networking",      date: "Jun 2026", color: "#049fd9" },
        { company: "Elastic",      count: "TBD",      desc: "Enterprise search company restructuring",                   date: "Jun 2026", color: "#00bfb3" },
        { company: "Sonos",        count: "TBD",      desc: "Audio hardware company workforce cuts",                     date: "Jun 2026", color: "#333" },
        { company: "Snyk",         count: "TBD",      desc: "Developer security platform reduction",                     date: "Jun 2026", color: "#4c2f89" },
        { company: "Culture Amp",  count: "TBD",      desc: "People analytics platform layoffs",                         date: "Jun 2026", color: "#e73981" },
        { company: "Bungie",       count: "TBD",      desc: "Gaming studio further workforce cuts",                      date: "Jun 2026", color: "#1a1a2e" },
        { company: "Meta",         count: "~8,000",   desc: "10% of workforce cut, 7K reassigned to AI teams",           date: "May 2026", color: "#0668E1" },
        { company: "Cloudflare",   count: "1,100+",   desc: "Major cloud/security company restructuring",                date: "May 2026", color: "#f48120" },
        { company: "Oracle",       count: "30,000",   desc: "Largest layoff event — enterprise cloud/AI pivot",          date: "Apr 2026", color: "#e74c3c" },
    ],

    // ── Monthly timeline ──
    timeline: [
        { month: "January 2026",  title: "New Year, Same Trend",            details: "The year opened with continued cuts from Amazon and Intel. Multiple mid-size SaaS companies announced restructuring plans.",                    stats: [{label:"Jobs Cut",value:"~18,000"},{label:"Companies",value:"32"}] },
        { month: "February 2026", title: "AI Acceleration Deepens",         details: "Dell announces 11,000 additional cuts. PayPal reveals multi-year 20% reduction plan.",                                                          stats: [{label:"Jobs Cut",value:"~15,000"},{label:"Companies",value:"28"}] },
        { month: "March 2026",    title: "Q1 Closes with 81,700+ Cuts",     details: "First quarter ends with massive numbers. Intel's cumulative restructuring reaches 24,000. Tech = 1/3 of all US job cuts.",                       stats: [{label:"Q1 Total",value:"~81,700"},{label:"YoY Change",value:"+83%"}] },
        { month: "April 2026",    title: "Oracle's 30,000 Shockwave",       details: "Oracle drops the largest single layoff event of 2026 with 30,000 employees affected.",                                                          stats: [{label:"Biggest Event",value:"Oracle 30K"},{label:"AI-Cited",value:"56%"}] },
        { month: "May 2026",      title: "Peak Month — 38,000+ Cuts",       details: "The deadliest month. Meta cuts 10% of workforce (8,000+). Cloudflare eliminates 1,100+ positions.",                                             stats: [{label:"Jobs Cut",value:"~38,000+"},{label:"Status",value:"Peak Month"}] },
        { month: "June 2026",     title: "Summer Cooldown",                 details: "Layoffs cool 53% from May's peak. Cisco adds 471 California cuts. Early signs of stabilization.",                                               stats: [{label:"Jobs Cut",value:"~15,500"},{label:"vs May",value:"-53%"}] },
        { month: "July 2026",     title: "Microsoft & Beyond",              details: "Microsoft prepares ~5,500 cuts across sales, consulting, and Xbox. Fiscal year transitions trigger new restructuring.",                          stats: [{label:"Key Event",value:"Microsoft"},{label:"Status",value:"Ongoing"}], current: true },
    ],

    // ── Cached news headlines (shown if RSS fails) ──
    cachedNews: [
        { title: "Microsoft to cut ~5,500 jobs in sales, consulting, and Xbox divisions",           source: "GeekWire",          time: "2 hours ago" },
        { title: "Tech layoffs surge 83% in first half of 2026 compared to same period last year",  source: "HR Dive",           time: "6 hours ago" },
        { title: "AI cited as primary driver in 56% of tech layoffs this year",                     source: "TechTarget",        time: "1 day ago" },
        { title: "Meta reassigns 7,000 employees to AI teams after cutting 8,000 jobs",             source: "Business Insider",  time: "1 day ago" },
        { title: "Oracle's 30,000 job cuts marks largest single layoff event of 2026",              source: "LiveMint",          time: "3 days ago" },
        { title: "Cisco cuts 471 California jobs as it pivots toward AI and security",              source: "Crunchbase",        time: "4 days ago" },
        { title: "Tech sector accounts for nearly one-third of all US job cuts in H1 2026",         source: "HR Dive",           time: "5 days ago" },
        { title: "SAS eliminates 300 positions amid analytics industry restructuring",              source: "India Times",       time: "6 days ago" },
    ],
};

// ============================================
// NEWS RSS CONFIG
// ============================================
const NEWS_RSS_PROXY = "https://api.rss2json.com/v1/api.json";
const NEWS_RSS_URL   = "https://news.google.com/rss/search?q=tech+layoffs+2026&hl=en-US&gl=US&ceid=US:en";
const MAX_NEWS       = 8;

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    // Build entire dashboard from SITE_DATA
    renderMetrics();
    updateHeroText();
    renderBarChart();
    renderTrendCards();
    renderCompanyGrid();
    renderRecentFeed();
    renderTimeline();
    updateAIInsights();
    startLiveClock();
    fetchLiveNews();

    // Navigation
    initNavbar();
    initMobileNav();
    initSmoothScroll();
    initManualRefresh();
    initScrollAnimations();

    // Refresh news every 30 minutes
    setInterval(fetchLiveNews, 30 * 60 * 1000);

    console.log("%c TechLayoff Pulse %c Standalone Dashboard — no server needed",
        "background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff;font-weight:bold;padding:4px 8px;border-radius:4px 0 0 4px",
        "background:#1a1a2e;color:#6366f1;padding:4px 8px;border-radius:0 4px 4px 0");
});

// ============================================
// LIVE CLOCK & COUNTDOWN
// ============================================

let nextNewsRefresh = Date.now() + 30 * 60 * 1000;

function startLiveClock() {
    setInterval(() => {
        // Countdown to next news refresh
        const remaining = Math.max(0, nextNewsRefresh - Date.now());
        const m = String(Math.floor(remaining / 60000)).padStart(2, "0");
        const s = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");
        setText("countdownTimer", `${m}:${s}`);

        // Progress bar
        const el = document.getElementById("refreshProgress");
        if (el) {
            const pct = ((30 * 60 * 1000 - remaining) / (30 * 60 * 1000)) * 100;
            el.style.width = pct + "%";
        }

        // Sync time
        const now = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
        setText("lastSyncTime", now);
        setText("footerSyncTime", now);
    }, 1000);
}

// ============================================
// NEWS FETCHING (works from file:// too)
// ============================================

async function fetchLiveNews() {
    const grid   = document.getElementById("newsGrid");
    const status = document.getElementById("newsStatusText");

    try {
        const url  = `${NEWS_RSS_PROXY}?rss_url=${encodeURIComponent(NEWS_RSS_URL)}&count=${MAX_NEWS}`;
        const res  = await fetch(url);
        const data = await res.json();

        if (data.status === "ok" && data.items?.length) {
            renderNewsItems(data.items);
            status.textContent = `${data.items.length} live headlines • ${new Date().toLocaleTimeString()}`;
            nextNewsRefresh = Date.now() + 30 * 60 * 1000;
            return;
        }
        throw new Error("empty");
    } catch {
        renderNewsFallback();
        status.textContent = `Cached headlines • ${new Date().toLocaleTimeString()}`;
        nextNewsRefresh = Date.now() + 30 * 60 * 1000;
    }
}

function renderNewsItems(items) {
    const grid = document.getElementById("newsGrid");
    grid.innerHTML = "";
    items.slice(0, MAX_NEWS).forEach(item => {
        const a = document.createElement("a");
        a.className = "news-item";
        a.href = item.link;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        const source = item.author || extractDomain(item.link) || "News";
        const title  = item.title.replace(/ - .*$/, "");
        a.innerHTML = `
            <div class="news-item-source"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4"/></svg> ${esc(source)}</div>
            <div class="news-item-title">${esc(title)}</div>
            <div class="news-item-time">${timeAgo(new Date(item.pubDate))}</div>`;
        grid.appendChild(a);
    });
}

function renderNewsFallback() {
    const grid = document.getElementById("newsGrid");
    grid.innerHTML = "";
    SITE_DATA.cachedNews.forEach(item => {
        const div = document.createElement("div");
        div.className = "news-item";
        div.innerHTML = `
            <div class="news-item-source"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4"/></svg> ${item.source}</div>
            <div class="news-item-title">${item.title}</div>
            <div class="news-item-time">${item.time}</div>`;
        grid.appendChild(div);
    });
}

// ============================================
// HERO & METRICS
// ============================================

function renderMetrics() {
    const s = SITE_DATA.summary;
    animateNum("valTotal",     s.totalEmployees);
    animateNum("valCompanies", s.totalCompanies);
    animateNum("valEvents",    s.totalEvents);
    animateNum("valAI",        s.aiDrivenPercent, true);
    setText("trendValue", s.yoyChange);
}

function updateHeroText() {
    setText("heroUpdateTime", `Updated ${SITE_DATA.lastUpdated}`);
    const el = document.getElementById("heroTotalCount");
    if (el) el.textContent = SITE_DATA.summary.totalEmployees.toLocaleString() + "+";
}

function updateAIInsights() {
    const pct  = SITE_DATA.summary.aiDrivenPercent;
    const circ = 2 * Math.PI * 80; // ≈ 502
    const dash = (pct / 100) * circ;
    const c = document.getElementById("donutProgressCircle");
    if (c) c.setAttribute("stroke-dasharray", `${dash} ${circ}`);
    setText("donutValue", pct + "%");
    setText("aiPercentText", pct);
}

// ============================================
// BAR CHART
// ============================================

function renderBarChart() {
    const el  = document.getElementById("yearlyChart");
    if (!el) return;
    el.innerHTML = "";
    const max = Math.max(...SITE_DATA.yearlyData.map(d => d.employees));

    SITE_DATA.yearlyData.forEach((d, i) => {
        const h = (d.employees / max) * 100;
        const label = d.current ? d.year + "*" : d.year;
        let bg;
        if (d.current)       bg = "background:linear-gradient(to top,#6366f1,#ec4899)";
        else if (d.year===2023) bg = "background:linear-gradient(to top,#ef4444,#f97316)";
        else { const hue = 240+i*15; bg = `background:linear-gradient(to top,hsl(${hue},65%,60%),hsl(${hue},65%,70%))`; }

        const g = document.createElement("div");
        g.className = `bar-group${d.current ? " bar-current" : ""}`;
        g.innerHTML = `<div class="bar" style="height:0%;${bg}" data-height="${h}"><span class="bar-value">${d.employees.toLocaleString()}</span></div><span class="bar-label">${label}</span>`;
        el.appendChild(g);
    });

    observe(el, () => {
        el.querySelectorAll(".bar").forEach((b, i) => setTimeout(() => b.style.height = b.dataset.height + "%", i * 100));
    });
}

// ============================================
// TREND CARDS
// ============================================

function renderTrendCards() {
    const el = document.getElementById("trendCards");
    if (!el) return;
    el.innerHTML = "";
    const max = Math.max(...SITE_DATA.yearlyData.map(d => d.employees));
    const peak = SITE_DATA.yearlyData.reduce((a, b) => a.employees > b.employees ? a : b).year;
    const descs = {
        2022: 'The "Rate Shock" — Post-pandemic correction as interest rates climbed',
        2023: "Peak Wave — Largest layoffs from Amazon, Google, Meta, Microsoft",
        2024: "AI Restructuring — Strategic pivot from cost-cutting to AI investment",
        2025: "Acceleration — AI automation displaces traditional tech roles en masse",
        2026: "H1 Only — On pace to exceed 2025 with 83% increase YoY",
    };

    SITE_DATA.yearlyData.filter(d => d.year >= 2022).forEach(d => {
        const isPeak = d.year === peak, isCur = d.current;
        const w = (d.employees / max) * 100;
        const c = document.createElement("div");
        c.className = `trend-card${isPeak ? " trend-peak" : ""}${isCur ? " trend-current" : ""}`;
        c.innerHTML = `
            <div class="trend-year">${d.year}</div>
            <div class="trend-data">
                <span class="trend-number">${isCur ? d.employees.toLocaleString()+"+" : "~"+d.employees.toLocaleString()}</span>
                <span class="trend-desc">${descs[d.year]||""}</span>
            </div>
            <div class="trend-bar${isCur?" trend-bar-animated":""}" style="--width:${w}%"></div>
            ${isPeak ? '<span class="peak-badge">PEAK</span>' : ""}
            ${isCur ? '<span class="current-badge"><span class="badge-pulse"></span>ONGOING</span>' : ""}`;
        el.appendChild(c);
    });
}

// ============================================
// COMPANY GRID
// ============================================

function renderCompanyGrid() {
    const el = document.getElementById("companyGrid");
    if (!el) return;
    el.innerHTML = "";
    SITE_DATA.topCompanies.forEach((co, i) => {
        const c = document.createElement("div");
        c.className = "company-card fade-in-view";
        c.style.setProperty("--card-accent", `linear-gradient(135deg,${co.color},${lighten(co.color,40)})`);
        c.innerHTML = `
            <div class="company-header">
                <div class="company-logo" style="background:${co.color}">${co.initial}</div>
                <span class="company-rank">#${i+1}</span>
            </div>
            <div class="company-name">${esc(co.name)}</div>
            <div class="company-count">${co.count.toLocaleString()}</div>
            <div class="company-detail">${esc(co.detail)}</div>
            <div class="company-tags">${co.tags.map(t=>`<span class="company-tag">${esc(t)}</span>`).join("")}</div>`;
        el.appendChild(c);
    });
}

// ============================================
// RECENT FEED
// ============================================

function renderRecentFeed() {
    const el = document.getElementById("feedList");
    if (!el) return;
    el.innerHTML = "";
    SITE_DATA.recentLayoffs.forEach(item => {
        const d = document.createElement("div");
        d.className = "feed-item";
        d.innerHTML = `
            <div class="feed-icon" style="background:${item.color}">${item.company.charAt(0)}</div>
            <div class="feed-content">
                <div class="feed-company">${esc(item.company)}</div>
                <div class="feed-desc">${esc(item.desc)}</div>
            </div>
            <div class="feed-count">${item.count}</div>
            <div class="feed-date">${item.date}</div>`;
        el.appendChild(d);
    });
}

// ============================================
// TIMELINE
// ============================================

function renderTimeline() {
    const el = document.getElementById("timelineContainer");
    if (!el) return;
    el.innerHTML = "";
    SITE_DATA.timeline.forEach(item => {
        const d = document.createElement("div");
        d.className = `timeline-item${item.current ? " timeline-current" : ""}`;
        d.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-card">
                <div class="timeline-month">${esc(item.month)}</div>
                <div class="timeline-title">${esc(item.title)}</div>
                <div class="timeline-details">${esc(item.details)}</div>
                <div class="timeline-stats">${item.stats.map(s=>`<div class="timeline-stat"><span>${esc(s.label)}:</span> <span class="stat-value">${esc(s.value)}</span></div>`).join("")}</div>
            </div>`;
        el.appendChild(d);
    });
}

// ============================================
// NAVIGATION
// ============================================

function initNavbar() {
    const nav = document.getElementById("navbar");
    const links = document.querySelectorAll(".nav-link");
    window.addEventListener("scroll", () => {
        nav.classList.toggle("scrolled", window.scrollY > 50);
        let cur = "";
        document.querySelectorAll("header,section").forEach(s => {
            if (window.scrollY >= s.offsetTop - 120) cur = s.id;
        });
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + cur));
    });
}

function initMobileNav() {
    const btn = document.getElementById("navToggle");
    const nav = document.getElementById("navLinks");
    btn.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll(".nav-link").forEach(l => l.addEventListener("click", () => nav.classList.remove("open")));
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener("click", e => {
            e.preventDefault();
            const t = document.querySelector(a.getAttribute("href"));
            if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });
}

function initManualRefresh() {
    const btn = document.getElementById("manualRefreshBtn");
    if (!btn) return;
    btn.addEventListener("click", async () => {
        btn.classList.add("refreshing");
        await fetchLiveNews();
        btn.classList.remove("refreshing");
        showToast("News headlines refreshed!");
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    document.querySelectorAll(".fade-in-view,.trend-card,.insight-card,.timeline-item,.howto-card").forEach(el => {
        el.classList.add("fade-in-view");
        obs.observe(el);
    });
}

// ============================================
// TOAST
// ============================================

function showToast(msg) {
    const t = document.getElementById("updateToast");
    setText("toastMessage", msg);
    if (!t) return;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 4000);
}

// ============================================
// UTILITY HELPERS
// ============================================

function animateNum(id, target, isPct = false) {
    const el = document.getElementById(id);
    if (!el) return;
    const start = 0, dur = 1800, t0 = performance.now();
    (function tick(now) {
        const p = Math.min((now - t0) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 4);
        el.textContent = isPct ? Math.floor(target * ease) : Math.floor(target * ease).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
    })(t0);
}

function setText(id, txt) {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
}

function esc(s) {
    if (!s) return "";
    const d = document.createElement("div"); d.textContent = s; return d.innerHTML;
}

function lighten(hex, n) {
    const v = parseInt(hex.replace("#",""),16);
    const r = Math.min(255,(v>>16)+n), g = Math.min(255,((v>>8)&0xff)+n), b = Math.min(255,(v&0xff)+n);
    return "#"+(r<<16|g<<8|b).toString(16).padStart(6,"0");
}

function extractDomain(u) { try { return new URL(u).hostname.replace("www.",""); } catch { return ""; } }

function timeAgo(d) {
    const s = Math.floor((Date.now()-d.getTime())/1000);
    if (s<60) return "Just now";
    if (s<3600) return Math.floor(s/60)+" min ago";
    if (s<86400) return Math.floor(s/3600)+"h ago";
    if (s<604800) return Math.floor(s/86400)+"d ago";
    return d.toLocaleDateString();
}

function observe(el, cb) {
    new IntersectionObserver((entries, obs) => {
        entries.forEach(e => { if (e.isIntersecting) { cb(); obs.unobserve(e.target); } });
    }, { threshold: 0.3 }).observe(el);
}
