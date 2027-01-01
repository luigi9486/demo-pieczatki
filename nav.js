function safeStorageGet(storage, key) {
    try {
        return storage.getItem(key);
    } catch (_) {
        return null;
    }
}

function safeStorageSet(storage, key, value) {
    try {
        storage.setItem(key, value);
    } catch (_) {
        // Ignoruj błędy dostępu do pamięci (np. restrykcyjny tryb prywatny)
    }
}

document.addEventListener("DOMContentLoaded", function () {
    // 1. Nagłówek (bez zdublowanego przycisku "Start" – główna jest pod logo)
    const headerHTML = `
        <nav>
            <a href="index.html" class="logo">
                <span>Pieczątki Express</span>
            </a>

            <ul class="nav-links">
                <li><a href="oferta.html"><span>Oferta</span></a></li>
                <li><a href="realizacje.html"><span>Realizacje</span></a></li>
                <li><a href="aktualnosci.html"><span>Aktualności</span></a></li>
                <li><a href="kontakt.html"><span>Kontakt</span></a></li>
            </ul>

            <div class="header-actions" style="display: inline-flex; align-items: center; gap: 0.6rem; flex-wrap: wrap; margin-top: 0.6rem;">
                <a href="kontakt.html" class="action-btn action-btn--primary" style="text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem;">
                    <span>✉️</span>
                    <span>Zamów</span>
                </a>

                <button class="action-btn action-btn--secondary" type="button" id="contrastToggle" aria-pressed="false" onclick="toggleContrast()">
                    <span id="contrastIcon">◐</span>
                    <span id="contrastText">Wysoki kontrast</span>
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
                <p>Ta strona demonstracyjna używa pamięci przeglądarki (localStorage) do obsługi ustawień kontrastu i interfejsu.</p>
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

    if (!safeStorageGet(localStorage, "cookiesAccepted")) {
        document.body.insertAdjacentHTML("beforeend", cookieHTML);
    }

    // Podświetlenie aktywnej podstrony
    const cleanPath = window.location.pathname.replace(/\/+$/, "");
    const currentPage = cleanPath.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        const linkPage = link.getAttribute("href");
        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });

    // Inicjalizacja kontrastu (domyślnie tryb normalny)
    const savedContrast = safeStorageGet(localStorage, "highContrast") === "true";
    applyContrast(savedContrast);
});

/* Obsługa akceptacji cookies */
function acceptCookies() {
    safeStorageSet(localStorage, "cookiesAccepted", "true");
    const banner = document.getElementById("cookie-banner");
    if (banner) {
        banner.style.opacity = "0";
        setTimeout(() => banner.remove(), 300);
    }
}

/* Przełączanie trybu normalnego / wysokiego kontrastu */
function toggleContrast() {
    const isHighContrast = !document.body.classList.contains("high-contrast");
    safeStorageSet(localStorage, "highContrast", isHighContrast ? "true" : "false");
    applyContrast(isHighContrast);
}

function applyContrast(isHighContrast) {
    const btn = document.getElementById("contrastToggle");
    const icon = document.getElementById("contrastIcon");
    const text = document.getElementById("contrastText");

    document.body.classList.toggle("high-contrast", isHighContrast);
    document.body.classList.remove("dark-mode");

    if (btn) btn.setAttribute("aria-pressed", String(isHighContrast));
    if (icon) icon.textContent = isHighContrast ? "◑" : "◐";
    if (text) text.textContent = isHighContrast ? "Tryb normalny" : "Wysoki kontrast";
}
