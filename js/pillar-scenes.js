/* Pillar parallax scenes: layered paintings, camera walks in as you scroll. */
(function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var clamp = function (v, a, b) { return Math.min(Math.max(v, a), b); };
    var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    var scenes = [].slice.call(document.querySelectorAll('.pscene'));
    if (!scenes.length || reduce) return;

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

    function run() {
        var vh = window.innerHeight;
        items.forEach(function (it) {
            var r = it.el.getBoundingClientRect();
            if (r.bottom < 0 || r.top > vh) return;
            var p = clamp(-r.top / (r.height - vh), 0, 1);
            var walk = ease(clamp(p / .8, 0, 1));
            it.layers.forEach(function (l) {
                l.el.style.transform = 'scale(' + (1 + l.depth * walk).toFixed(4) + ')';
                if (l.fade !== null) l.el.style.opacity = (1 - clamp((walk - l.fade) / (1 - l.fade) * 1.4, 0, 1)).toFixed(3);
            });
            var c = clamp((p - .6) / .25, 0, 1);
            it.shade.style.opacity = c.toFixed(3);
            it.copy.style.opacity = c.toFixed(3);
            it.copy.style.transform = 'translate(-50%,' + ((1 - c) * 40) + 'px)';
        });
    }
    var ticking = false;
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { run(); ticking = false; }); } }, { passive: true });
    window.addEventListener('resize', run);
    run();
})();
