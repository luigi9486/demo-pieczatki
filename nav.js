/**
 * Sprawdza, czy w danym miesiącu panuje pora nocna (orientacyjny harmonogram).
 */
function isNightTime() {
    const now = new Date();
    const month = now.getMonth(); // 0 = Styczeń, 11 = Grudzień
    const currentHour = now.getHours() + (now.getMinutes() / 60);

    // Tabela: [wschód słońca, zachód słońca] w godzinach dziesiętnych
    const sunSchedule = [
        [7.75, 16.0],  // Styczeń
        [7.0,  17.0],  // Luty
        [6.0,  18.0],  // Marzec
        [5.5,  19.75], // Kwiecień
        [4.75, 20.5],  // Maj
        [4.25, 21.0],  // Czerwiec
        [4.5,  20.75], // Lipiec
        [5.25, 20.0],  // Sierpień
        [6.0,  19.0],  // Wrzesień
        [6.75, 17.75], // Październik
        [7.0,  15.75], // Listopad
        [7.75, 15.5]   // Grudzień
    ];

    const [sunrise, sunset] = sunSchedule[month];
    return currentHour < sunrise || currentHour >= sunset;
}

document.addEventListener("DOMContentLoaded", function () {
    // 1. Nagłówek
    const headerHTML = `
        <nav>
            <a href="index.html" class="logo">
                <span>Pieczątki Express</span>
            </a>

            <ul class="nav-links">
                <li><a href="index.html"><span>Start</span></a></li>
                <li><a href="oferta.html"><span>Oferta</span></a></li>
                <li><a href="realizacje.html"><span>Realizacje</span></a></li>
                <li><a href="aktualnosci.html"><span>Aktualności</span></a></li>
                <li><a href="kontakt.html"><span>Kontakt</span></a></li>
            </ul>

            <div class="header-actions" style="display: inline-flex; align-items: center; gap: 0.6rem; flex-wrap: wrap;">
                <a href="kontakt.html" class="theme-toggle" style="text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem;">
                    <span>✉️</span>
                    <span>Zamów</span>
                </a>

                <button class="theme-toggle" type="button" onclick="toggleTheme()">
                    <span id="themeIcon">🌙</span>
                    <span id="themeText">Tryb Nocny</span>
                </button>
            </div>
        </nav>
    `;

    // 2. Stopka
    const footerHTML = `
        <div class="footer-container" style="justify-content: center; text-align: center; display: block; padding: 1.5rem 1rem;">
            <div class="footer-col" style="max-width: 700px; margin: 0 auto; line-height: 1.6;">
                <h3>Pieczątki Express – Demo</h3>
                <p>ul. Przykładowa 12, 00-000 Warszawa</p>
                <p>📞 Tel.: <a href="tel:+48123456789" style="color: inherit; text-decoration: underline;">123 456 789</a></p>
                <p>✉️ E-mail: <a href="mailto:kontakt@twojafirma-demo.pl" style="color: inherit; text-decoration: underline;">kontakt@twojafirma-demo.pl</a></p>

                <div style="margin-top: 1.2rem; display: flex; justify-content: center; gap: 1.5rem; flex-wrap: wrap;">
                    <a href="polityka-prywatnosci.html" style="color: var(--accent-gold, #c5a059); font-weight: bold; text-decoration: underline;">
                        ⚖️ Polityka prywatności
                    </a>
                    <a href="kontakt.html" style="color: var(--accent-gold, #c5a059); font-weight: bold; text-decoration: underline;">
                        ✉️ Formularz kontaktowy
                    </a>
                </div>
            </div>
        </div>

        <div class="footer-bottom">
            <p>&copy; Pieczątki Express – wersja demonstracyjna portfolio</p>
        </div>
    `;

    // 3. Pasek cookies
    const cookieHTML = `
        <div id="cookie-banner" class="cookie-banner">
            <div class="cookie-content">
                <p>Ta strona demonstracyjna używa pamięci przeglądarki (localStorage/sessionStorage) do obsługi motywu i ustawień interfejsu.</p>
                <button type="button" onclick="acceptCookies()" class="cookie-btn">Akceptuję</button>
            </div>
        </div>
    `;

    const headerElement = document.getElementById("main-header");
    if (headerElement) {
        headerElement.innerHTML = headerHTML;
    }

    const footerElement = document.getElementById("main-footer");
    if (footerElement) {
        footerElement.innerHTML = footerHTML;
    }

    if (!localStorage.getItem("cookiesAccepted")) {
        document.body.insertAdjacentHTML("beforeend", cookieHTML);
    }

    // Podświetlenie aktywnej podstrony
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        const linkPage = link.getAttribute("href");
        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });

    // Inicjalizacja motywu
    const savedTheme = sessionStorage.getItem("theme");
    let isDark = false;

    if (savedTheme !== null) {
        isDark = (savedTheme === "dark");
    } else {
        isDark = isNightTime();
    }

    applyTheme(isDark);
});

/* Obsługa akceptacji cookies */
function acceptCookies() {
    localStorage.setItem("cookiesAccepted", "true");
    const banner = document.getElementById("cookie-banner");
    if (banner) {
        banner.style.opacity = "0";
        setTimeout(() => banner.remove(), 300);
    }
}

/* Przełączanie motywu */
function toggleTheme() {
    const isDark = !document.body.classList.contains("dark-mode");
    sessionStorage.setItem("theme", isDark ? "dark" : "light");
    applyTheme(isDark);
}

function applyTheme(isDark) {
    const icon = document.getElementById("themeIcon");
    const text = document.getElementById("themeText");

    if (isDark) {
        document.body.classList.add("dark-mode");
        if (icon) icon.textContent = "☀️";
        if (text) text.textContent = "Tryb Dzień";
    } else {
        document.body.classList.remove("dark-mode");
        if (icon) icon.textContent = "🌙";
        if (text) text.textContent = "Tryb Nocny";
    }

    const sliderImages = document.querySelectorAll(".slider-img");
    sliderImages.forEach(img => {
        const daySrc = img.getAttribute("data-day-src");
        const nightSrc = img.getAttribute("data-night-src");

        if (isDark && nightSrc) {
            img.src = nightSrc;
        } else if (daySrc) {
            img.src = daySrc;
        }
    });
}
