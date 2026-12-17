/* Effets Dot Grid + Spotlight Card (inspirés de React Bits, sans dépendance) */
(function () {
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function track(zone, target) {
        zone.addEventListener("pointermove", function (e) {
            var r = zone.getBoundingClientRect();
            target.style.setProperty("--mx", (e.clientX - r.left) + "px");
            target.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
    }

    var hero = document.querySelector(".hero");
    if (hero) {
        var dots = document.createElement("div");
        dots.className = "hero-dots";
        dots.setAttribute("aria-hidden", "true");
        hero.insertBefore(dots, hero.firstChild);
        if (fine && !reduce) track(hero, dots);
    }

    if (!fine || reduce) return;
    document.querySelectorAll(".principle-card, .service-panel").forEach(function (card) {
        var spot = document.createElement("span");
        spot.className = "spot";
        spot.setAttribute("aria-hidden", "true");
        card.appendChild(spot);
        track(card, spot);
    });
})();

/* Emblème 3D (suit la souris), inclinaison des cartes, barre de progression, reflet aluminium */
(function () {
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    function progress() {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ")";
    }
    window.addEventListener("scroll", progress, { passive: true });
    progress();

    var alu = document.querySelector(".aluminium-visual");
    if (alu) {
        var sheen = document.createElement("span");
        sheen.className = "sheen";
        sheen.setAttribute("aria-hidden", "true");
        alu.appendChild(sheen);
    }

    var coin = document.getElementById("coin");
    if (coin) {
        for (var i = 1; i <= 10; i++) {
            var layer = document.createElement("i");
            layer.style.setProperty("--z", (-i * 2) + "px");
            coin.insertBefore(layer, coin.firstChild);
        }
    }

    var scene = document.getElementById("tiltScene");
    if (scene && !reduce) {
        var rx = -8, ry = 14, tx = -8, ty = 14, lastMove = -9999;
        if (fine) {
            window.addEventListener("pointermove", function (e) {
                ty = (e.clientX / window.innerWidth - 0.5) * 2 * 32;
                tx = -(e.clientY / window.innerHeight - 0.5) * 2 * 22;
                lastMove = performance.now();
            });
        }
        (function frame(now) {
            if (now - lastMove > 2500) {
                ty = Math.sin(now / 2200) * 18;
                tx = -8 + Math.cos(now / 2800) * 7;
            }
            rx += (tx - rx) * 0.08;
            ry += (ty - ry) * 0.08;
            scene.style.setProperty("--rx", rx.toFixed(2) + "deg");
            scene.style.setProperty("--ry", ry.toFixed(2) + "deg");
            requestAnimationFrame(frame);
        })(performance.now());
    }

    if (!fine || reduce) return;
    document.querySelectorAll(".principle-card, .service-panel").forEach(function (card) {
        card.addEventListener("pointermove", function (e) {
            var r = card.getBoundingClientRect();
            var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform = "perspective(900px) rotateX(" + (-y * 5) + "deg) rotateY(" + (x * 6) + "deg)";
        });
        card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
})();
