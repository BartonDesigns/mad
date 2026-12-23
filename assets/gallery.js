// Full-screen viewer for the photo gallery.
// Each photo is a plain link to its large version, so it still opens without this script.
(function () {
    const links = Array.from(document.querySelectorAll('.gallery a'));
    if (!links.length || typeof HTMLDialogElement === 'undefined') return;

    function icon(path) {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
    }

    const viewer = document.createElement('dialog');
    viewer.className = 'viewer';
    viewer.setAttribute('aria-label', 'Photo viewer');
    viewer.innerHTML = '<img class="viewer-photo" alt="">' +
        '<p class="viewer-caption" aria-live="polite"><span class="viewer-text"></span> <span class="viewer-count"></span></p>' +
        '<button type="button" class="viewer-prev" aria-label="Previous photo">' + icon('M15 5l-7 7 7 7') + '</button>' +
        '<button type="button" class="viewer-next" aria-label="Next photo">' + icon('M9 5l7 7-7 7') + '</button>' +
        '<button type="button" class="viewer-close" aria-label="Close photo viewer">' + icon('M6 6l12 12M18 6L6 18') + '</button>';
    document.body.append(viewer);

    const photo = viewer.querySelector('.viewer-photo');
    const text = viewer.querySelector('.viewer-text');
    const count = viewer.querySelector('.viewer-count');
    let index = 0;

    function load(i) {
        const large = new Image();
        large.src = links[(i + links.length) % links.length].href;
        return large;
    }

    function show(i) {
        index = (i + links.length) % links.length;
        const thumb = links[index].querySelector('img');
        const shown = index;
        photo.src = thumb.src; // already on the page, so something appears right away
        photo.alt = thumb.alt;
        text.textContent = thumb.alt;
        count.textContent = (index + 1) + ' of ' + links.length;

        const large = load(index);
        large.decode().then(function () {
            if (index === shown) photo.src = large.src;
        }).catch(function () { /* keep the smaller photo */ });
        load(index + 1);
        load(index - 1);
    }

    // The img fills the screen, so work out where the picture itself sits
    function isOnPicture(x, y) {
        const box = photo.getBoundingClientRect();
        const scale = Math.min(box.width / photo.naturalWidth, box.height / photo.naturalHeight);
        return Math.abs(x - (box.left + box.width / 2)) <= photo.naturalWidth * scale / 2 &&
            Math.abs(y - (box.top + box.height / 2)) <= photo.naturalHeight * scale / 2;
    }

    links.forEach(function (link, i) {
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', function (e) {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let people open it in a new tab
            e.preventDefault();
            show(i);
            viewer.showModal();
            viewer.querySelector('.viewer-close').focus();
        });
    });

    viewer.querySelector('.viewer-prev').addEventListener('click', function () { show(index - 1); });
    viewer.querySelector('.viewer-next').addEventListener('click', function () { show(index + 1); });
    viewer.querySelector('.viewer-close').addEventListener('click', function () { viewer.close(); });
    viewer.addEventListener('close', function () { links[index].focus(); });
    viewer.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') show(index + 1);
        if (e.key === 'ArrowLeft') show(index - 1);
    });

    // Swipe left or right to move, tap beside the photo to close
    let startX = null;
    let swiped = false;
    photo.addEventListener('pointerdown', function (e) { startX = e.isPrimary ? e.clientX : null; swiped = false; });
    photo.addEventListener('pointercancel', function () { startX = null; });
    photo.addEventListener('pointerup', function (e) {
        if (startX === null) return;
        const moved = e.clientX - startX;
        startX = null;
        if (Math.abs(moved) > 50) { swiped = true; show(index + (moved < 0 ? 1 : -1)); }
    });
    photo.addEventListener('click', function (e) {
        if (!swiped && !isOnPicture(e.clientX, e.clientY)) viewer.close();
    });
})();
