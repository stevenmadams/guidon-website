/* Homepage photo fan: on phones, swipe (or tap a side photo) to bring the next one to the front. */
(function () {
    var fan = document.querySelector('.hp-fan');
    if (!fan) return;
    var mq = window.matchMedia('(max-width: 860px)');
    // Campfire starts in front, range on the left, lake on the right.
    var photos = [fan.querySelector('.hp-fan-l'), fan.querySelector('.hp-fan-c'), fan.querySelector('.hp-fan-r')];
    var cur = 1;
    var dots = document.createElement('div');
    dots.className = 'hp-fan-dots';
    dots.setAttribute('aria-hidden', 'true');
    photos.forEach(function () { dots.appendChild(document.createElement('span')); });
    fan.appendChild(dots);

    function paint() {
        var live = mq.matches;
        fan.classList.toggle('is-live', live);
        photos.forEach(function (p, i) {
            p.classList.remove('is-l', 'is-c', 'is-r');
            if (!live) return;
            var d = (i - cur + 3) % 3;
            p.classList.add(d === 0 ? 'is-c' : d === 1 ? 'is-r' : 'is-l');
        });
        [].forEach.call(dots.children, function (s, i) { s.classList.toggle('on', i === cur); });
    }
    function go(step) { cur = (cur + step + 3) % 3; paint(); }

    photos.forEach(function (p, i) {
        p.addEventListener('click', function () {
            if (!mq.matches || moved) return;
            if (p.classList.contains('is-r')) go(1);
            else if (p.classList.contains('is-l')) go(-1);
        });
    });
    // Drag: the fan follows the finger, then snaps so one photo sits centered.
    var x0 = null, y0 = 0, dx = 0, moved = false, horiz = null;
    fan.addEventListener('touchstart', function (e) {
        if (!mq.matches) return;
        x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; horiz = null; moved = false;
    }, { passive: true });
    fan.addEventListener('touchmove', function (e) {
        if (x0 === null) return;
        dx = e.touches[0].clientX - x0;
        var dy = e.touches[0].clientY - y0;
        if (horiz === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) horiz = Math.abs(dx) > Math.abs(dy);
        if (!horiz) return;
        e.preventDefault();
        moved = true;
        fan.classList.add('is-dragging');
        fan.style.setProperty('--dx', (dx * .85).toFixed(1) + 'px');
    }, { passive: false });
    function release() {
        if (x0 === null) return;
        x0 = null;
        fan.classList.remove('is-dragging');
        fan.style.setProperty('--dx', '0px');
        if (horiz && Math.abs(dx) > window.innerWidth * .18) go(dx < 0 ? 1 : -1);
        setTimeout(function () { moved = false; }, 350);
    }
    fan.addEventListener('touchend', release);
    fan.addEventListener('touchcancel', release);
    (mq.addEventListener ? mq.addEventListener('change', paint) : mq.addListener(paint));
    paint();
})();
