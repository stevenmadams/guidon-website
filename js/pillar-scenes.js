/* Pillar parallax scenes: layered paintings, camera walks in as you scroll. */
(function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var clamp = function (v, a, b) { return Math.min(Math.max(v, a), b); };
    var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    var scenes = [].slice.call(document.querySelectorAll('.pscene'));
    if (!scenes.length) return;

    // Load each scene's paintings only when it gets close to the screen.
    var load = function (s) {
        [].forEach.call(s.querySelectorAll('[data-bg]'), function (l) {
            l.style.backgroundImage = "url('" + l.getAttribute('data-bg') + "')";
            l.removeAttribute('data-bg');
        });
    };
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting) { load(e.target); io.unobserve(e.target); } });
        }, { rootMargin: '150% 0px' });
        scenes.forEach(function (s) { io.observe(s); });
    } else { scenes.forEach(load); }
    if (reduce) return;

    var items = scenes.map(function (s) {
        return {
            el: s,
            layers: [].slice.call(s.querySelectorAll('.pscene-layer')).map(function (l) {
                return { el: l, depth: +l.dataset.depth, fade: l.dataset.fade ? +l.dataset.fade : null };
            }),
            shade: s.querySelector('.pscene-shade'),
            copy: s.querySelector('.pscene-copy')
        };
    });

    var navH = 0;
    function measureNav() {
        var n = document.querySelector('.navbar');
        navH = n && getComputedStyle(n).position === 'fixed' ? n.getBoundingClientRect().height : 0;
        document.documentElement.style.setProperty('--nav-h', navH + 'px');
    }
    function run() {
        var vh = window.innerHeight;
        items.forEach(function (it) {
            var r = it.el.getBoundingClientRect();
            if (r.bottom < 0 || r.top > vh) return;
            var p = clamp((navH - r.top) / (r.height - vh + navH), 0, 1);
            var walk = ease(clamp(p / .8, 0, 1));
            it.layers.forEach(function (l) {
                l.el.style.transform = 'scale(' + (1 + l.depth * walk).toFixed(4) + ')';
                if (l.fade !== null) l.el.style.opacity = (1 - clamp((walk - l.fade) / (1 - l.fade) * 1.4, 0, 1)).toFixed(3);
            });
            // The question is there from the first frame; the scene darkens behind it as you walk in.
            var c = ease(clamp(p / .85, 0, 1));
            it.shade.style.opacity = c.toFixed(3);
            it.copy.style.opacity = 1;
            it.copy.style.transform = 'translate(-50%,0)';
        });
    }
    var ticking = false;
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { run(); ticking = false; }); } }, { passive: true });
    window.addEventListener('resize', function () { measureNav(); run(); });
    window.addEventListener('load', function () { measureNav(); run(); });
    measureNav();
    run();
})();
