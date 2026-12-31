* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --bg-color: #f4f6f9;
    --text-color: #1e293b;
    --card-bg: #ffffff;
    --footer-bg: #e9edf2;

    /* Wyraźne obramowania w trybie dziennym */
    --border-color: rgba(37, 99, 235, 0.25);

    /* Ciemny granat w trybie dziennym */
    --nav-bg: rgba(15, 23, 42, 0.96);
    --nav-text: #f8fafc;

    --shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
    /* Nazwa zmiennej zachowana dla zgodności z HTML/JS */
    --accent-gold: #2563eb;
    --gold-gradient: linear-gradient(135deg, #2563eb 0%, #3b82f6 50%, #1d4ed8 100%);
    --transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

body.dark-mode {
    --bg-color: #0f1115;
    --text-color: #e2e8f0;
    --card-bg: #181c24;
    --footer-bg: #12151c;

    --border-color: rgba(96, 165, 250, 0.35);

    --nav-bg: rgba(10, 14, 23, 0.96);
    --nav-text: #f8fafc;
    --accent-gold: #60a5fa;
    --gold-gradient: linear-gradient(135deg, #60a5fa 0%, #93c5fd 50%, #3b82f6 100%);
    --shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
}

body {
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    background-color: var(--bg-color);
    color: var(--text-color);
    transition: var(--transition);
    line-height: 1.6;
}

/* GLOBALNE REGULACJE TEKSTU I LINKÓW */
h1, h2, h3, h4, h5, h6 {
    color: var(--text-color);
}

a {
    color: var(--accent-gold);
    transition: var(--transition);
}

a:hover {
    filter: brightness(1.15);
}

p, li, span, td, th {
    color: var(--text-color);
}

/* NAWIGACJA */
header {
    position: sticky;
    top: 0;
    z-index: 1000;
    background: var(--nav-bg);
    backdrop-filter: blur(12px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
    transition: var(--transition);
}

nav {
    max-width: 1300px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.8rem;
    padding: 1rem 1.5rem;
}

.logo {
    font-weight: 800;
    font-size: 1.35rem;
    background: var(--gold-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    text-decoration: none;
    text-align: center;
    white-space: nowrap;
    display: inline-block;
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 0.5rem;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
}

.nav-links a {
    color: #ffffff !important;
    text-decoration: none;
    font-weight: 600;
    font-size: 1.05rem;
    padding: 0.45rem 1rem;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.22);
    border-radius: 6px;
    transition: var(--transition);
    display: block;
    text-align: center;
    white-space: nowrap;
}

.nav-links a span {
    color: #ffffff !important;
}

.nav-links a:hover,
.nav-links a.active {
    background: var(--accent-gold);
    color: #ffffff !important;
    border-color: var(--accent-gold);
    transform: translateY(-2px);
}

.theme-toggle {
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.25);
    color: #ffffff;
    padding: 0.4rem 1rem;
    border-radius: 30px;
    cursor: pointer;
    font-weight: 700;
    font-size: 0.85rem;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    transition: var(--transition);
}

.theme-toggle:hover {
    background: var(--accent-gold);
    border-color: var(--accent-gold);
    color: #ffffff;
    transform: translateY(-2px);
}

/* SLAJDER */
.slider-section {
    position: relative;
    max-width: 1100px;
    margin: 0.8rem auto 0.5rem;
    padding: 0 1rem;
    width: 100%;
}

.slider-wrapper {
    position: relative;
    overflow: hidden;
    border-radius: 14px;
    width: 100%;
}

.slider-container {
    display: flex;
    transition: transform 0.5s cubic-bezier(0.25, 1, 0.5, 1);
    gap: 15px;
}

.slide {
    height: 340px;
    width: auto;
    min-width: 0;
    position: relative;
    border-radius: 14px;
    overflow: hidden;
    opacity: 0.55;
    transform: scale(0.96);
    transition: var(--transition);
    box-shadow: var(--shadow);
    flex-shrink: 0;
    background: #0f172a;
}

.slide img {
    height: 100%;
    width: auto;
    display: block;
    object-fit: contain;
}

.slide.active {
    opacity: 1;
    transform: scale(1);
}

.hero-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.45) 60%, transparent 100%);
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    padding: 0.5rem 0.9rem 0.7rem;
    text-align: center;
    color: white;
}

.hero-subtitle {
    font-size: 0.9rem;
    font-weight: 500;
    letter-spacing: 0.3px;
    text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.9);
    color: #ffffff;
}

.slider-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(15, 23, 42, 0.65);
    backdrop-filter: blur(5px);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.25);
    width: 42px;
    height: 42px;
    border-radius: 50%;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 20;
    transition: var(--transition);
}

.slider-btn:hover {
    background: var(--accent-gold);
    border-color: var(--accent-gold);
    transform: translateY(-50%) scale(1.08);
}

.prev-btn { left: 15px; }
.next-btn { right: 15px; }

.dots-container {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: 1rem;
}

.dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--border-color);
    cursor: pointer;
    transition: var(--transition);
}

.dot.active {
    background: var(--accent-gold);
    width: 24px;
    border-radius: 8px;
}

/* UKŁAD DWUKOLUMNOWY */
main {
    max-width: 1100px;
    margin: 1rem auto;
    padding: 0 1rem;
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: 1.5rem;
}

main.single-column {
    display: block;
}

.main-content,
.sidebar {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

/* KARTY */
.card,
details.announcement-card,
.content-box {
    background: var(--card-bg);
    color: var(--text-color);
    padding: 1.8rem;
    border-radius: 14px;
    box-shadow: var(--shadow);
    border: 1.5px solid var(--border-color);
    transition: var(--transition);
    position: relative;
    overflow: hidden;
}

.card::before,
details.announcement-card::before,
.content-box::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: var(--gold-gradient);
}

.card:hover,
details.announcement-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 25px rgba(0, 0, 0, 0.15);
}

.card-icon {
    font-size: 1.8rem;
    margin-bottom: 0.6rem;
    display: inline-block;
}

.card h2,
.content-box h2 {
    color: var(--accent-gold);
    font-size: 1.3rem;
    margin-bottom: 0.8rem;
}

.card p,
.content-box p {
    margin-bottom: 0.5rem;
    font-size: 0.95rem;
}

.location-group {
    margin-top: 0.8rem;
    padding-top: 0.8rem;
    border-top: 1px dashed var(--border-color);
}

.location-group:first-of-type {
    border-top: none;
    padding-top: 0;
    margin-top: 0;
}

.location-title {
    font-weight: 700;
    color: var(--accent-gold);
    margin-bottom: 0.3rem;
    display: flex;
    align-items: center;
    gap: 0.4rem;
}

/* TABELE */
table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 1rem;
    background: var(--card-bg);
    color: var(--text-color);
}

th, td {
    padding: 0.75rem 1rem;
    border-bottom: 1.5px solid var(--border-color);
    text-align: left;
}

th {
    color: var(--accent-gold);
    font-weight: 700;
}

tr:nth-child(even) {
    background-color: rgba(148, 163, 184, 0.08);
}

/* AKORDEONY */
summary {
    cursor: pointer;
    font-weight: 700;
    color: var(--accent-gold);
    outline: none;
    padding: 0.5rem 0;
}

/* STOPKA */
footer {
    background: var(--footer-bg);
    border-top: 1.5px solid var(--border-color);
    margin-top: 2rem;
    padding: 2.5rem 1rem 1rem;
    font-size: 0.9rem;
    transition: var(--transition);
    position: relative;
}

footer::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: var(--gold-gradient);
    opacity: 0.8;
}

.footer-container {
    max-width: 1100px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 2rem;
    margin-bottom: 2rem;
}

.footer-col h3 {
    color: var(--accent-gold);
    font-size: 1.1rem;
    margin-bottom: 0.8rem;
}

.footer-col p {
    margin-bottom: 0.4rem;
    opacity: 0.9;
}

.footer-col a {
    color: var(--text-color);
    text-decoration: none;
    transition: var(--transition);
}

.footer-col a:hover {
    color: var(--accent-gold);
}

.footer-bottom {
    text-align: center;
    padding-top: 1.5rem;
    border-top: 1px dashed var(--border-color);
    opacity: 0.75;
    font-size: 0.85rem;
}

/* PASEK COOKIES */
.cookie-banner,
#cookie-banner {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: calc(100% - 40px);
    max-width: 650px;
    background: var(--card-bg);
    color: var(--text-color);
    border: 1.5px solid var(--accent-gold);
    border-radius: 12px;
    padding: 16px 20px;
    box-shadow: var(--shadow);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    backdrop-filter: blur(8px);
}

.cookie-btn,
#accept-cookies-btn {
    background: var(--accent-gold);
    color: #ffffff;
    border: none;
    padding: 9px 20px;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: var(--transition);
}

.cookie-btn:hover,
#accept-cookies-btn:hover {
    opacity: 0.9;
    transform: translateY(-1px);
}

.no-image {
    width: 100%;
    height: 100%;
    min-height: 200px;
    background-color: var(--card-bg);
    color: var(--text-color);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 1rem;
    border: 1px dashed var(--border-color);
    border-radius: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
}

/* RESPONSYWNOŚĆ */
@media (max-width: 992px) {
    main { grid-template-columns: 1fr; }
    .slide { min-width: 85%; height: 320px; }
}

@media (max-width: 550px) {
    nav {
        flex-direction: column;
        gap: 0.4rem;
        padding: 0.5rem;
        width: 100%;
    }

    .logo {
        display: block;
        width: 100%;
        white-space: normal !important;
        font-size: 1.15rem !important;
        text-align: center !important;
        padding: 0.2rem 0.5rem;
        letter-spacing: 0.5px;
        line-height: 1.25;
    }

    .nav-links {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(75px, 1fr));
        gap: 4px;
        width: 100%;
    }

    .nav-links a {
        font-size: 0.78rem !important;
        padding: 0.4rem 0.2rem !important;
        min-height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .theme-toggle {
        padding: 0.25rem 0.8rem;
        font-size: 0.78rem;
    }

    .slide { min-width: 100%; height: 240px; }

    .cookie-banner,
    #cookie-banner {
        flex-direction: column;
        text-align: center;
        bottom: 10px;
        padding: 14px;
    }

    .cookie-btn,
    #accept-cookies-btn {
        width: 100%;
    }
}

html {
    scroll-padding-top: 150px;
    scroll-behavior: smooth;
}

[id], .card, section {
    scroll-margin-top: 150px;
}

a[href^="tel:"] {
    white-space: nowrap;
    color: inherit;
    text-decoration: none;
    font-weight: 600;
}

a[href^="tel:"]:hover {
    color: var(--accent-gold);
    text-decoration: underline;
}

.contact-list li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: 0.4rem 0;
    border-bottom: 1px dashed var(--border-color);
}

@media (max-width: 600px) {
    .contact-list li {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.2rem;
    }
}
