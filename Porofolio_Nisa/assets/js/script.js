document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            const menuTerbuka = navMenu.classList.toggle("active");

            menuToggle.textContent = menuTerbuka ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", String(menuTerbuka));
            menuToggle.setAttribute(
                "aria-label",
                menuTerbuka ? "Tutup menu" : "Buka menu"
            );
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Buka menu");
            });
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 768) {
                navMenu.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Buka menu");
            }
        });
    }

    const cvFile = "assets/cv/CV_Nisatri_Purwita.pdf";

    document.querySelectorAll(".cv-buttons a").forEach(function (button) {
        const buttonText = button.textContent.trim().toLowerCase();

        button.href = cvFile;

        if (
            buttonText.includes("lihat") ||
            buttonText.includes("view")
        ) {
            button.target = "_blank";
            button.rel = "noopener noreferrer";
            button.removeAttribute("download");
        }

        if (
            buttonText.includes("unduh") ||
            buttonText.includes("download")
        ) {
            button.removeAttribute("target");
            button.download = "CV_Nisatri_Purwita.pdf";
        }
    });

    const typingElements = [
        document.querySelector(".hero-text .greeting"),
        document.querySelector(".hero-text h1"),
        document.querySelector(".hero-text h2"),
        document.querySelector(".hero-text span")
    ].filter(Boolean);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        const originalTexts = typingElements.map(function (element) {
            return element.textContent.trim();
        });

        typingElements.forEach(function (element) {
            element.textContent = "";
        });

        let currentElement = 0;

        function typeNextElement() {
            if (currentElement >= typingElements.length) return;

            const element = typingElements[currentElement];
            const text = originalTexts[currentElement];
            let characterIndex = 0;

            function typeCharacter() {
                if (characterIndex < text.length) {
                    element.textContent += text.charAt(characterIndex);
                    characterIndex++;

                    setTimeout(typeCharacter, 80);
                } else {
                    currentElement++;
                    setTimeout(typeNextElement, 350);
                }
            }

            typeCharacter();
        }

        setTimeout(typeNextElement, 500);
    }

    const revealElements = document.querySelectorAll(
        ".hero-profile, .hero-description, .section-heading, .skills-slider, .project-slider, .cv-content, .contact-links"
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        revealElements.forEach(function (element) {
            element.classList.add("show");
        });
    } else if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(function (element) {
            element.classList.add("show");
        });
    }

    const projectsTrack = document.querySelector(".projects-track");
    const projectCards = document.querySelectorAll(".projects-track .project-card");
    const projectPrev = document.getElementById("projectPrev");
    const projectNext = document.getElementById("projectNext");
    const projectCounter = document.getElementById("projectCounter");

    if (
        projectsTrack &&
        projectCards.length > 0 &&
        projectPrev &&
        projectNext &&
        projectCounter
    ) {
        let currentProject = 0;

        function updateProject() {
            const cardWidth = projectCards[0].getBoundingClientRect().width;

            projectsTrack.style.transform =
                `translateX(-${currentProject * cardWidth}px)`;

            projectCounter.textContent =
                `${String(currentProject + 1).padStart(2, "0")} / ${String(projectCards.length).padStart(2, "0")}`;

            projectPrev.disabled = currentProject === 0;
            projectNext.disabled = currentProject === projectCards.length - 1;
        }

        projectNext.addEventListener("click", function () {
            if (currentProject < projectCards.length - 1) {
                currentProject++;
                updateProject();
            }
        });

        projectPrev.addEventListener("click", function () {
            if (currentProject > 0) {
                currentProject--;
                updateProject();
            }
        });

        window.addEventListener("resize", updateProject);

        updateProject();
    }

    const preview = document.createElement("div");
    preview.className = "image-preview";

    preview.innerHTML = `
        <button class="preview-close" type="button" aria-label="Tutup gambar">×</button>
        <img src="" alt="Preview gambar proyek">
    `;

    document.body.appendChild(preview);

    const previewImage = preview.querySelector("img");
    const previewClose = preview.querySelector(".preview-close");

    document.querySelectorAll(".project-image img").forEach(function (image) {
        image.addEventListener("click", function () {
            previewImage.src = image.src;
            previewImage.alt = image.alt;

            preview.classList.add("show");
            document.body.style.overflow = "hidden";
            previewClose.focus();
        });
    });

    function closePreview() {
        preview.classList.remove("show");
        document.body.style.overflow = "";
    }

    previewClose.addEventListener("click", closePreview);

    preview.addEventListener("click", function (event) {
        if (event.target === preview) {
            closePreview();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closePreview();
        }
    });

    document.querySelectorAll(
        ".btn, .project-link, .contact-links a, .project-navigation button"
    ).forEach(function (button) {

        button.addEventListener("click", function (event) {
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);

            const bubble = document.createElement("span");

            bubble.className = "bubble";
            bubble.style.width = size + "px";
            bubble.style.height = size + "px";
            bubble.style.left =
                (event.clientX - rect.left - size / 2) + "px";
            bubble.style.top =
                (event.clientY - rect.top - size / 2) + "px";

            button.appendChild(bubble);

            setTimeout(function () {
                bubble.remove();
            }, 700);
        });
    });

    const backToTop = document.createElement("button");

    backToTop.className = "back-to-top";
    backToTop.type = "button";
    backToTop.textContent = "↑";
    backToTop.setAttribute("aria-label", "Kembali ke atas");

    document.body.appendChild(backToTop);

    window.addEventListener("scroll", function () {
        backToTop.classList.toggle("show", window.scrollY > 400);
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});
