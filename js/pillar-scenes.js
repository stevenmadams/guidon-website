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
        // Opening frame: the question alone, large, over the full painting
        var q = s.querySelector('.pscene-q'), big = s.querySelector('.pscene-bigq');
        if (q && !big) {
            big = document.createElement('p');
            big.className = 'pscene-bigq';
            big.setAttribute('aria-hidden', 'true');
            big.textContent = q.textContent;
            s.querySelector('.pscene-pin').appendChild(big);
        }
        var walkEl = s.querySelector('.pscene-walk');
        if (walkEl) s.classList.add('pscene-split');
        var detail = s.querySelector('.pscene-detail');
        return {
            detail: detail,
            home: detail ? detail.previousElementSibling : null,
            pin: s.querySelector('.pscene-pin'),
            walk: walkEl,
            big: big,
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
    // Wide screens: the details card lives inside the pinned scene and fades in beside the title.
    var wide = null;
    function place() {
        var w = window.innerWidth >= 980;
        if (w === wide) return;
        wide = w;
        items.forEach(function (it) {
            if (!it.detail) return;
            if (w) { it.pin.appendChild(it.detail); it.detail.classList.add('is-pinned'); }
            else {
                it.home.parentNode.insertBefore(it.detail, it.home.nextSibling);
                it.detail.classList.remove('is-pinned');
                it.detail.style.opacity = ''; it.detail.style.transform = '';
            }
        });
    }
    function run() {
        var vh = window.innerHeight;
        items.forEach(function (it) {
            var r = it.el.getBoundingClientRect();
            if (r.bottom < 0 || r.top > vh) return;
            // With a walk spacer the camera finishes as the details start rising.
            var span = it.walk ? it.walk.offsetHeight : (r.height - vh + navH);
            var p = clamp((navH - r.top) / span, 0, 1);
            var walk = ease(clamp(p / .8, 0, 1));
            it.layers.forEach(function (l) {
                l.el.style.transform = 'scale(' + (1 + l.depth * walk).toFixed(4) + ')';
                if (l.fade !== null) l.el.style.opacity = (1 - clamp((walk - l.fade) / (1 - l.fade) * 1.4, 0, 1)).toFixed(3);
            });
            // Big question first, fading as you walk in; then the scene darkens and the title arrives.
            var b = clamp(p / .35, 0, 1);
            if (it.big) {
                it.big.style.opacity = (1 - b).toFixed(3);
                it.big.style.transform = 'translate(-50%,calc(-50% - ' + (b * 30).toFixed(1) + 'px))';
            }
            var c = clamp((p - .5) / .3, 0, 1);
            it.shade.style.opacity = c.toFixed(3);
            it.copy.style.opacity = c.toFixed(3);
            var dy = ((1 - c) * 30).toFixed(1);
            it.copy.style.transform = (it.walk && window.innerWidth >= 980)
                ? 'translate(-50%,calc(-50% + ' + dy + 'px))'
                : 'translate(-50%,' + dy + 'px)';
            if (it.detail && wide) {
                // Fades in with the title; a card taller than the screen then glides up to show the rest.
                var ph = it.pin.clientHeight, h = it.detail.offsetHeight, m = 40;
                var over = Math.max(h - (ph - 2 * m), 0);
                var top = over ? m - over * clamp((p - .82) / .13, 0, 1) : (ph - h) / 2;
                it.detail.style.opacity = c.toFixed(3);
                it.detail.style.transform = 'translateY(' + (top + (1 - c) * 30).toFixed(1) + 'px)';
            }
        });
    }
    var ticking = false;
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { run(); ticking = false; }); } }, { passive: true });
    window.addEventListener('resize', function () { measureNav(); place(); run(); });
    window.addEventListener('load', function () { measureNav(); run(); });
    measureNav();
    place();
    run();
})();
