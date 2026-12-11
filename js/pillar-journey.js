/* Homepage: all four pillar scenes in one pinned section. Each opens on its big question,
   the camera walks in, the scene darkens and the title arrives; then the next scene fades in. */
(function () {
    var j = document.querySelector('.hpj');
    if (!j) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // no motion: each scene stands still, already split into title and objective
        [].forEach.call(j.querySelectorAll('[data-jbg]'), function (l) {
            l.style.backgroundImage = "url('" + l.getAttribute('data-jbg') + "')";
        });
        return;
    }
    var clamp = function (v, a, b) { return Math.min(Math.max(v, a), b); };
    var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    var pin = j.querySelector('.hpj-pin');
    var dots = [].slice.call(j.querySelectorAll('.hpj-dots span'));
    var scenes = [].slice.call(j.querySelectorAll('.hpj-scene')).map(function (s) {
        var q = s.querySelector('.pscene-q');
        var big = document.createElement('p');
        big.className = 'pscene-bigq';
        big.setAttribute('aria-hidden', 'true');
        big.textContent = q ? q.textContent : '';
        s.appendChild(big);
        return {
            el: s, big: big, loaded: false,
            shade: s.querySelector('.pscene-shade'), copy: s.querySelector('.pscene-copy'), obj: s.querySelector('.hpj-obj'),
            layers: [].slice.call(s.querySelectorAll('.pscene-layer')).map(function (l) {
                return { el: l, depth: +l.dataset.depth, fade: l.dataset.fade ? +l.dataset.fade : null };
            })
        };
    });
    var N = scenes.length;
    function load(sc) {
        if (sc.loaded) return;
        sc.loaded = true;
        [].forEach.call(sc.el.querySelectorAll('[data-jbg]'), function (l) {
            l.style.backgroundImage = "url('" + l.getAttribute('data-jbg') + "')";
        });
    }
    var navH = 0, wide = true;
    function measure() {
        var n = document.querySelector('.navbar');
        navH = n && getComputedStyle(n).position === 'fixed' ? n.getBoundingClientRect().height : 0;
        document.documentElement.style.setProperty('--nav-h', navH + 'px');
        wide = window.innerWidth >= 900;
    }
    function run() {
        var vh = window.innerHeight, r = j.getBoundingClientRect();
        if (r.top < vh * 2.5) load(scenes[0]);
        if (r.bottom < 0 || r.top > vh) return;
        var total = j.offsetHeight - pin.offsetHeight;
        var P = clamp((navH - r.top) / total, 0, 1) * N;   // 0..N
        var cur = Math.min(Math.floor(P), N - 1);
        scenes.forEach(function (sc, i) {
            if (i <= cur + 1) load(sc);
            var lp = clamp(P - i, 0, 1);
            // the next scene fades in over the last 10% of the one before it
            var vis = i === 0 ? 1 : clamp((P - i + .1) / .1, 0, 1);
            sc.el.style.opacity = vis.toFixed(3);
            sc.el.style.visibility = vis > 0 && i <= cur + 1 && i >= cur - 1 ? 'visible' : 'hidden';
            if (sc.el.style.visibility === 'hidden') return;
            var walk = ease(clamp(lp / .6, 0, 1));
            sc.layers.forEach(function (l) {
                l.el.style.transform = 'scale(' + (1 + l.depth * walk).toFixed(4) + ')';
                if (l.fade !== null) l.el.style.opacity = (1 - clamp((walk - l.fade) / (1 - l.fade) * 1.4, 0, 1)).toFixed(3);
            });
            var b = clamp(lp / .25, 0, 1);
            sc.big.style.opacity = (1 - b).toFixed(3);
            sc.big.style.transform = 'translate(-50%,calc(-50% - ' + (b * 30).toFixed(1) + 'px))';
            // the title arrives centred, then steps left (up on phones) as the objective fades in
            var c = clamp((lp - .38) / .12, 0, 1);
            var s2 = ease(clamp((lp - .52) / .12, 0, 1));
            var o = clamp((lp - .6) / .1, 0, 1);
            sc.shade.style.opacity = c.toFixed(3);
            // everything steps aside just before the next scene fades in over it
            var out = i < N - 1 ? 1 - clamp((lp - .86) / .05, 0, 1) : 1;
            sc.copy.style.opacity = (c * out).toFixed(3);
            var y = (1 - c) * 30;
            if (wide) {
                sc.copy.style.transform = 'translate(calc(-50% - ' + (s2 * 24).toFixed(2) + 'vw),' + y.toFixed(1) + 'px)';
            } else {
                var lift = sc.obj ? sc.obj.offsetHeight + 28 : 0;
                sc.copy.style.transform = 'translate(-50%,' + (y - s2 * lift).toFixed(1) + 'px)';
            }
            if (sc.obj) {
                sc.obj.style.opacity = (o * out).toFixed(3);
                sc.obj.style.transform = 'translateY(' + ((1 - o) * 20).toFixed(1) + 'px)';
                sc.obj.style.visibility = o * out > 0 ? 'visible' : 'hidden';
            }
        });
        dots.forEach(function (d, i) { d.classList.toggle('on', i === cur); });
    }
    var ticking = false;
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { run(); ticking = false; }); } }, { passive: true });
    window.addEventListener('resize', function () { measure(); run(); });
    window.addEventListener('load', function () { measure(); run(); });
    measure();
    run();
})();
