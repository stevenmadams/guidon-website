/* Homepage pillar columns: each shaft holds a window onto its painted scene.
   Layers drift at different speeds as the section scrolls; hovering walks you in. */
(function () {
    var wins = [].slice.call(document.querySelectorAll('.hp-col-win'));
    if (!wins.length) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var load = function () {
        wins.forEach(function (w) {
            [].forEach.call(w.querySelectorAll('[data-bg]'), function (l) {
                l.style.backgroundImage = "url('" + l.getAttribute('data-bg') + "')";
                l.removeAttribute('data-bg');
            });
        });
    };
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) {
            if (es.some(function (e) { return e.isIntersecting; })) { load(); io.disconnect(); }
        }, { rootMargin: '120% 0px' });
        wins.forEach(function (w) { io.observe(w); });
    } else { load(); }
    if (reduce) return;
    var layers = [];
    wins.forEach(function (w) {
        [].forEach.call(w.querySelectorAll('.hp-col-l'), function (l) { layers.push({ w: w, el: l, d: +l.dataset.d }); });
    });
    var run = function () {
        var vh = window.innerHeight;
        layers.forEach(function (o) {
            var r = o.w.getBoundingClientRect();
            if (r.bottom < -200 || r.top > vh + 200) return;
            var q = (r.top + r.height / 2) / vh - .5;   // -0.5 (top) .. 0.5 (bottom)
            // Down-only: layers are pinned to the bottom edge, so lifting one would open a gap under it.
            var t = Math.min(Math.max((q + .5) * o.d, 0), o.d);
            o.el.style.translate = '0 ' + t.toFixed(1) + 'px';
        });
    };
    // Hover parallax: layers slide against the cursor, nearer layers farther.
    wins.forEach(function (w) {
        var card = w.closest('.hp-pillar') || w;
        var ls = [].slice.call(w.querySelectorAll('.hp-col-l'));
        var move = function (e) {
            var r = w.getBoundingClientRect();
            var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
            ls.forEach(function (l) {
                var d = l.classList.contains('hp-col-fg') ? 22 : l.classList.contains('hp-col-mid') ? 12 : 4;
                l.style.transform = 'translate(' + (-x * d).toFixed(1) + 'px,' + ((.5 - y) * d * .6).toFixed(1) + 'px)';
            });
        };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', function () { ls.forEach(function (l) { l.style.transform = ''; }); });
    });
    var ticking = false;
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { run(); ticking = false; }); } }, { passive: true });
    window.addEventListener('resize', run);
    run();
})();
