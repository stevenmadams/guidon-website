/* Restrained scroll motion: hero photo drift, gold rules drawing in, pillar columns rising. */
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function init() {
        var vh = window.innerHeight;

        // 1. Homepage hero photo drifts as you scroll past it
        var hero = document.querySelector('.hp-hero');
        if (hero) {
            var ticking = false;
            var drift = function () {
                var p = Math.min(Math.max(window.scrollY / hero.offsetHeight, 0), 1);
                hero.style.backgroundPosition = 'center, 70% ' + (60 - 30 * p).toFixed(2) + '%';
                ticking = false;
            };
            window.addEventListener('scroll', function () {
                if (!ticking) { ticking = true; requestAnimationFrame(drift); }
            }, { passive: true });
            drift();
        }

        if (!('IntersectionObserver' in window)) return;

        // 2. Gold triple rules draw in as each section arrives
        var rules = [];
        document.querySelectorAll('main *, .why-guidon *, section *').forEach(function (el) {
            var cs = getComputedStyle(el);
            if (cs.backgroundImage.indexOf('linear-gradient') === -1) return;
            if (cs.backgroundImage.indexOf('repeating') !== -1) return;
            if (!/\b[1-4]px\b/.test(cs.backgroundSize)) return;
            if (el.getBoundingClientRect().top < vh * 0.9) return;
            if (rules.indexOf(el) === -1) rules.push(el);
        });
        rules.forEach(function (el) { el.classList.add('rule-pending'); });
        // let the pending state paint before enabling the transition
        requestAnimationFrame(function () {
            rules.forEach(function (el) { el.classList.add('rule-draw'); });
        });
        var ruleObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { e.target.classList.remove('rule-pending'); ruleObs.unobserve(e.target); }
            });
        }, { rootMargin: '0px 0px -12% 0px' });
        rules.forEach(function (el) { ruleObs.observe(el); });

        // 3. Pillar columns rise into place one after another
        document.querySelectorAll('.hp-columns').forEach(function (grid) {
            if (grid.getBoundingClientRect().top < vh * 0.85) return;
            var cols = grid.querySelectorAll('.hp-pillar');
            cols.forEach(function (c, i) {
                c.classList.add('rise', 'rise-pending');
                c.style.transitionDelay = (i * 0.16) + 's';
            });
            var obs = new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    if (e.isIntersecting) { e.target.classList.remove('rise-pending'); obs.unobserve(e.target); }
                });
            }, { rootMargin: '0px 0px -10% 0px' });
            cols.forEach(function (c) { obs.observe(c); });
        });
    }

    if (document.readyState === 'complete') init();
    else window.addEventListener('load', init);
})();
