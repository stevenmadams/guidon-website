/* Homepage scroll motion, scrubbed to the scrollbar (our own code, no library).
   - Hero: pinned; camera pushes into the hangar, headline lines part, copy falls away
   - Mission: words light up as you read down
   - Pillars: columns rise one after another with the scroll
   - Headings fade and sharpen in place; framed photos drift
   Off entirely for prefers-reduced-motion. */
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var clamp = function (v, a, b) { return Math.min(Math.max(v, a), b); };
    var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

    function init() {
        var root = document.documentElement;
        var vh = window.innerHeight;
        var big = window.innerWidth >= 900;
        var scrubs = [];

        // ---------- Hero stage ----------
        var stage = document.querySelector('.hp-stage');
        if (stage) {
            root.classList.add('motion-on');
            var photo = stage.querySelector('.hp-hero-photo');
            var shade = stage.querySelector('.hp-hero-shade');
            var a = stage.querySelector('.hp-line-a');
            var b = stage.querySelector('.hp-line-b');
            var fades = stage.querySelectorAll('.hp-eyebrow, .hp-hero-lede, .hp-actions');
            var hl = { bg: stage.querySelector('.hhl-bg'), mid: stage.querySelector('.hhl-mid'), fg: stage.querySelector('.hhl-fg') };
            scrubs.push(function () {
                var r = stage.getBoundingClientRect();
                var p = clamp(-r.top / (r.height - vh), 0, 1);
                var e = ease(p);
                // painted flightline: walk in past the toolbox toward the airman
                if (hl.bg) {
                    hl.bg.style.transform = 'scale(' + (1 + .15 * e).toFixed(4) + ')';
                    hl.mid.style.transform = 'scale(' + (1 + .4 * e).toFixed(4) + ')';
                    hl.fg.style.transform = 'scale(' + (1 + 1.6 * e).toFixed(4) + ')';
                    hl.fg.style.opacity = (1 - clamp(e * 2.2, 0, 1)).toFixed(3);
                } else {
                    photo.style.transform = 'scale(' + (1 + .45 * e) + ') translateY(' + (-4 * e) + '%)';
                }
                shade.style.opacity = (1 - .35 * Math.sin(Math.PI * p)).toFixed(3);
                var shift = (big ? 34 : 18) * e;
                a.style.transform = 'translateX(' + (-shift) + 'vw)';
                b.style.transform = 'translateX(' + shift + 'vw)';
                a.style.opacity = b.style.opacity = (1 - clamp((p - .35) / .5, 0, 1)).toFixed(3);
                var f = clamp(p / .35, 0, 1);
                fades.forEach(function (el, i) {
                    el.style.opacity = (1 - f).toFixed(3);
                    el.style.transform = 'translateY(' + (f * (30 + i * 20)) + 'px)';
                });
            });
        }

        // ---------- Mission words light up ----------
        var mt = document.querySelector('.hp-mission-text');
        if (mt) {
            var words = mt.textContent.trim().split(/\s+/);
            mt.innerHTML = words.map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
            var ws = mt.querySelectorAll('.w');
            var mark = document.querySelector('.hp-mission-mark');
            scrubs.push(function () {
                var r = mt.getBoundingClientRect();
                var p = clamp((vh * .95 - r.top) / (vh * .32), 0, 1);
                var lit = p * (ws.length + 2);
                ws.forEach(function (w, i) { w.style.opacity = clamp(lit - i, .14, 1).toFixed(3); });
                if (mark) mark.style.transform = 'scale(' + (.7 + .3 * ease(p)) + ') rotate(' + (-8 + 8 * ease(p)) + 'deg)';
            });
        }

        // ---------- Pillar columns rise in sequence ----------
        document.querySelectorAll('.hp-columns').forEach(function (grid) {
            var cols = [].slice.call(grid.querySelectorAll('.hp-pillar'));
            scrubs.push(function () {
                cols.forEach(function (c, i) {
                    var r = (big ? grid : c).getBoundingClientRect();
                    var stagger = big ? i * .08 : 0;
                    // finish rising while the grid's top is still in the upper half of the screen
                    var p = ease(clamp((vh * 1.05 - r.top) / (vh * .4) - stagger, 0, 1));
                    c.style.transform = 'translateY(' + ((1 - p) * 220) + 'px)';
                    c.style.opacity = (.05 + .95 * p).toFixed(3);
                });
            });
        });

        // ---------- Headings and framed photos drift into place ----------
        document.querySelectorAll('main .hp-section h2, main .hp-split-media img').forEach(function (el) {
            if (el.closest('.hp-stage')) return;
            var isImg = el.tagName === 'IMG';
            el.setAttribute('data-scrub', '');
            scrubs.push(function () {
                var r = el.getBoundingClientRect();
                if (isImg) {
                    var q = clamp((vh - r.top) / (vh + r.height), 0, 1);
                    el.style.transform = 'scale(1.18) translateY(' + ((.5 - q) * 14) + '%)';
                } else {
                    // Fade and sharpen in place: no movement, so it never slides over neighbours.
                    var p = ease(clamp((vh - r.top) / (vh * .3), 0, 1));
                    el.style.opacity = (.08 + .92 * p).toFixed(3);
                    el.style.filter = p < 1 ? 'blur(' + ((1 - p) * 6).toFixed(2) + 'px)' : '';
                }
            });
        });
        document.querySelectorAll('main .hp-split-media').forEach(function (m) { m.style.overflow = 'hidden'; });

        // Gold rules are static: no draw-in animation (Steven, 2026-12-09).

        // ---------- One loop ----------
        var ticking = false;
        var run = function () { scrubs.forEach(function (f) { f(); }); ticking = false; };
        window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
        window.addEventListener('resize', function () { vh = window.innerHeight; big = window.innerWidth >= 900; run(); });
        run();
    }

    if (document.readyState === 'complete') init();
    else window.addEventListener('load', init);
})();
