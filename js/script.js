document.addEventListener("DOMContentLoaded", function () {
    document.body.classList.add("js-ready");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && !reduceMotion) {
        const revealObserver = new IntersectionObserver(function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
        revealItems.forEach(function (item) { revealObserver.observe(item); });
    } else {
        revealItems.forEach(function (item) { item.classList.add("is-visible"); });
    }

    const gallery = document.getElementById("projectGallery");
    const lightbox = document.getElementById("galleryLightbox");
    if (!gallery || !lightbox) return;

    const emptyState = document.getElementById("galleryEmpty");
    const imageElement = document.getElementById("lightboxImage");
    const caption = document.getElementById("lightboxCaption");
    const closeButton = lightbox.querySelector("[data-lightbox-close]");
    const previousButton = lightbox.querySelector("[data-lightbox-prev]");
    const nextButton = lightbox.querySelector("[data-lightbox-next]");
    const zoomInButton = lightbox.querySelector("[data-zoom-in]");
    const zoomOutButton = lightbox.querySelector("[data-zoom-out]");
    const photos = Array.isArray(window.BIRKHADEM_PHOTOS) ? window.BIRKHADEM_PHOTOS : [];

    photos.forEach(function (photo) {
        if (!photo || !photo.src) return;
        const descriptions = typeof photo.alt === "string" ? { fr: photo.alt } : (photo.alt || {});
        const card = document.createElement("button");
        card.type = "button";
        card.className = "gallery-card";
        card.dataset.src = photo.src;
        card.dataset.altFr = descriptions.fr || "Projet Birkhadem";
        card.dataset.altEn = descriptions.en || descriptions.fr || "Birkhadem project";
        card.dataset.altAr = descriptions.ar || descriptions.fr || "مشروع بئر خادم";
        card.setAttribute("aria-label", card.dataset.altFr);

        const image = document.createElement("img");
        image.src = photo.src;
        image.alt = card.dataset.altFr;
        image.loading = "lazy";
        image.onerror = function () {
            card.remove();
            updateEmptyState();
        };
        card.appendChild(image);
        gallery.appendChild(card);
    });

    function galleryCards() {
        return Array.from(gallery.querySelectorAll(".gallery-card"));
    }

    function updateEmptyState() {
        const hasPhotos = galleryCards().length > 0;
        gallery.hidden = !hasPhotos;
        if (emptyState) emptyState.hidden = hasPhotos;
    }

    updateEmptyState();

    let currentIndex = 0;
    let zoom = 1;
    let activeCards = [];

    function selectedAlt(card) {
        const language = window.SS_CURRENT_LANGUAGE || "fr";
        return card.dataset["alt" + language.toUpperCase()] || card.dataset.altFr || "Projet Birkhadem";
    }

    function updateZoom() {
        imageElement.style.transform = "scale(" + zoom + ")";
        imageElement.style.cursor = zoom > 1 ? "zoom-out" : "zoom-in";
    }

    function showImage(index) {
        if (!activeCards.length) return;
        currentIndex = (index + activeCards.length) % activeCards.length;
        const card = activeCards[currentIndex];
        imageElement.src = card.dataset.src;
        imageElement.alt = selectedAlt(card);
        caption.textContent = selectedAlt(card) + " - " + (currentIndex + 1) + " / " + activeCards.length;
        zoom = 1;
        updateZoom();
        previousButton.hidden = activeCards.length < 2;
        nextButton.hidden = activeCards.length < 2;
    }

    function openLightbox(card) {
        activeCards = galleryCards();
        currentIndex = activeCards.indexOf(card);
        if (currentIndex < 0) currentIndex = 0;
        showImage(currentIndex);
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeButton.focus();
    }

    function closeLightbox() {
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        imageElement.removeAttribute("src");
    }

    gallery.addEventListener("click", function (event) {
        const card = event.target.closest(".gallery-card");
        if (card) openLightbox(card);
    });
    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
    });
    previousButton.addEventListener("click", function () { showImage(currentIndex - 1); });
    nextButton.addEventListener("click", function () { showImage(currentIndex + 1); });
    zoomInButton.addEventListener("click", function () { zoom = Math.min(zoom + .25, 3); updateZoom(); });
    zoomOutButton.addEventListener("click", function () { zoom = Math.max(zoom - .25, 1); updateZoom(); });
    imageElement.addEventListener("click", function () { zoom = zoom > 1 ? 1 : 1.75; updateZoom(); });
    lightbox.addEventListener("wheel", function (event) {
        if (!lightbox.classList.contains("is-open")) return;
        event.preventDefault();
        zoom = Math.max(1, Math.min(3, zoom + (event.deltaY < 0 ? .15 : -.15)));
        updateZoom();
    }, { passive: false });
    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("is-open")) return;
        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") showImage(currentIndex - 1);
        if (event.key === "ArrowRight") showImage(currentIndex + 1);
    });
});
