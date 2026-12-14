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
    // finale: the four summary cards fade in over the last scene (wide screens), else they follow in the flow
    var fin = document.getElementById('pillars-summary');
    var skip = j.querySelector('.hpj-skip');
    function place() {
        if (!fin) return;
        if (fin.parentNode !== pin) { pin.appendChild(fin); fin.classList.add('is-pinned'); }
        else if (false) { j.parentNode.insertBefore(fin, j.nextSibling); fin.classList.remove('is-pinned'); fin.style.opacity = ''; fin.style.visibility = ''; }
        j.classList.toggle('hpj-has-finale', !!fin);
        // shrink the cards to fit short screens
        if (fin && fin.parentNode === pin) {
            var box = fin.firstElementChild;
            box.style.transform = '';
            var k = Math.min(1, (pin.clientHeight - 32) / box.offsetHeight);
            box.style.transform = k < 1 ? 'scale(' + k.toFixed(3) + ')' : '';
        }
    }
    if (skip) skip.addEventListener('click', function (e) {
        if (!fin || fin.parentNode !== pin) return;
        e.preventDefault();
        var top = j.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({ top: top - navH + (j.offsetHeight - pin.offsetHeight), behavior: 'smooth' });
    });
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
        place();
    }
    // Scrolling back UP from below: don't rewind the whole journey. The section folds down to
    // just the finale (the four cards) while it is above the viewport, and unfolds again once
    // the visitor has scrolled back above it, so scrolling down still plays every scene.
    var lastY = window.pageYOffset, folded = false, fullTotal = 0;
    var sec = j.closest('section'), after = sec && sec.nextElementSibling;
    function setFold(on) {
        if (on === folded) return;
        var ref = after || document.body, before = ref.getBoundingClientRect().top;
        var html = document.documentElement;
        if (on) fullTotal = j.offsetHeight - pin.offsetHeight;
        folded = on;
        html.style.overflowAnchor = 'none';   // we keep the view steady ourselves
        j.classList.toggle('hpj-folded', on);
        var shift = ref.getBoundingClientRect().top - before;
        if (on && shift) window.scrollTo({ top: window.pageYOffset + shift, behavior: 'instant' });
        requestAnimationFrame(function () { html.style.overflowAnchor = ''; });
    }
    function fold(up) {
        if (!fin || fin.parentNode !== pin) return;
        var vh = window.innerHeight, r = j.getBoundingClientRect();
        if (!folded && up && r.bottom <= navH + pin.offsetHeight + 1) setFold(true);
        else if (folded && r.top >= vh) setFold(false);
    }
    function run() {
        var vh = window.innerHeight, r = j.getBoundingClientRect();
        if (r.top < vh * 2.5) load(scenes[0]);
        if (r.bottom < 0 || r.top > vh) return;
        var total = folded ? fullTotal : j.offsetHeight - pin.offsetHeight;
        var finLen = fin && fin.parentNode === pin ? vh * 1.2 : 0;
        var walked = folded ? total : navH - r.top;
        var P = clamp(walked / (total - finLen), 0, 1) * N;   // 0..N
        var cur = Math.min(Math.floor(P), N - 1), curDot = cur;
        if (finLen) {
            var f = clamp((walked - (total - finLen)) / (finLen * .45), 0, 1);
            fin.style.opacity = f.toFixed(3);
            fin.style.visibility = f > 0 ? 'visible' : 'hidden';
            fin.style.transform = 'translateY(' + ((1 - f) * 24).toFixed(1) + 'px)';
            if (f > .5) curDot = -1;
            j.classList.toggle('hpj-at-finale', f > .5);
        }
        scenes.forEach(function (sc, i) {
            if (i <= cur + 1) load(sc);
            var lp = clamp(P - i, 0, 1);
            // the next scene fades in over the last 10% of the one before it
            var vis = i === 0 ? 1 : clamp((P - i + .1) / .1, 0, 1);
            sc.el.style.opacity = vis.toFixed(3);
            sc.el.style.visibility = vis > 0 && i <= cur + 1 && i >= cur - 1 ? 'visible' : 'hidden';
            if (sc.el.style.visibility === 'hidden') return;
            var walk = ease(clamp(lp / .55, 0, 1));
            sc.layers.forEach(function (l) {
                l.el.style.transform = 'scale(' + (1 + l.depth * walk).toFixed(4) + ')';
                if (l.fade !== null) l.el.style.opacity = (1 - clamp((walk - l.fade) / (1 - l.fade) * 1.4, 0, 1)).toFixed(3);
            });
            var b = clamp((lp - .12) / .14, 0, 1);   // the question holds, then fades
            sc.big.style.opacity = (1 - b).toFixed(3);
            sc.big.style.transform = 'translate(-50%,calc(-50% - ' + (b * 30).toFixed(1) + 'px))';
            // the title arrives centred, then steps left (up on phones) as the objective fades in
            var c = clamp((lp - .3) / .1, 0, 1);
            var s2 = ease(clamp((lp - .42) / .1, 0, 1));
            var o = clamp((lp - .5) / .08, 0, 1);
            sc.shade.style.opacity = c.toFixed(3);
            // everything steps aside just before the next scene fades in over it
            var out = i < N - 1 ? 1 - clamp((lp - .85) / .04, 0, 1) : 1;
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
        dots.forEach(function (d, i) { d.classList.toggle('on', i === curDot); });
    }
    var ticking = false;
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(function () {
        var y = window.pageYOffset; fold(y < lastY); lastY = window.pageYOffset; run(); ticking = false; }); } }, { passive: true });
    window.addEventListener('resize', function () { measure(); run(); });
    window.addEventListener('load', function () { measure(); run(); });
    measure();
    run();
})();
