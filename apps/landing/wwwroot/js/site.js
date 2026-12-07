const menuToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.getElementById("primary-navigation");

if (menuToggle instanceof HTMLButtonElement && navLinks) {
    const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        navLinks.classList.toggle("is-open", !isExpanded);
    });

    navLinks.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
            closeMenu();
            menuToggle.focus();
        }
    });

    window.matchMedia("(min-width: 821px)").addEventListener("change", (event) => {
        if (event.matches) {
            closeMenu();
        }
    });
}

document.querySelectorAll("[data-demo-app]").forEach((app) => {
    const root = app.closest(".hero-visual");
    if (!(root instanceof HTMLElement)) {
        return;
    }

    let activeView = "projects";
    let previousView = activeView;
    let detailTrigger = null;
    const detailPanel = app.querySelector("[data-demo-detail-panel]");

    const showView = (view) => {
        activeView = view;
        app.querySelectorAll("[data-demo-panel]").forEach((panel) => {
            panel.hidden = panel.dataset.demoPanel !== view;
        });
        if (detailPanel instanceof HTMLElement) {
            detailPanel.hidden = true;
        }
        app.querySelectorAll("[data-demo-view]").forEach((button) => {
            const isSelected = button.dataset.demoView === view;
            button.classList.toggle("selected", isSelected);
            if (isSelected) {
                button.setAttribute("aria-current", "page");
            } else {
                button.removeAttribute("aria-current");
            }
        });
    };

    root.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }

        const viewButton = event.target.closest("[data-demo-view]");
        if (viewButton instanceof HTMLElement) {
            showView(viewButton.dataset.demoView);
            return;
        }

        if (event.target.closest("[data-demo-home]")) {
            showView("overview");
            return;
        }

        if (event.target.closest("[data-demo-back]")) {
            showView(previousView);
            if (detailTrigger instanceof HTMLElement) {
                detailTrigger.focus();
            }
            return;
        }

        const detailButton = event.target.closest("[data-demo-detail]");
        if (!(detailButton instanceof HTMLElement) || !(detailPanel instanceof HTMLElement)) {
            return;
        }

        previousView = activeView;
        detailTrigger = detailButton;
        const title = detailPanel.querySelector("[data-demo-detail-title]");
        const description = detailPanel.querySelector("[data-demo-detail-description]");
        if (title) {
            title.textContent = detailButton.dataset.demoDetail ?? "";
        }
        if (description) {
            description.textContent = detailButton.dataset.demoDescription ?? "";
        }

        app.querySelectorAll("[data-demo-panel]").forEach((panel) => {
            panel.hidden = true;
        });
        detailPanel.hidden = false;
        detailPanel.querySelector("[data-demo-back]")?.focus();
    });

    root.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && detailPanel instanceof HTMLElement && !detailPanel.hidden) {
            showView(previousView);
            if (detailTrigger instanceof HTMLElement) {
                detailTrigger.focus();
            }
        }
    });
});

document.querySelectorAll("[data-password-toggle]").forEach((toggle) => {
    if (!(toggle instanceof HTMLButtonElement)) {
        return;
    }

    const inputId = toggle.getAttribute("data-password-toggle");
    const passwordInput = inputId ? document.getElementById(inputId) : null;
    if (!(passwordInput instanceof HTMLInputElement)) {
        return;
    }

    toggle.addEventListener("click", () => {
        const isVisible = passwordInput.type === "text";
        passwordInput.type = isVisible ? "password" : "text";
        toggle.textContent = isVisible ? "Show" : "Hide";
        toggle.setAttribute("aria-label", isVisible ? "Show password" : "Hide password");
        toggle.setAttribute("aria-pressed", String(!isVisible));
    });
});
