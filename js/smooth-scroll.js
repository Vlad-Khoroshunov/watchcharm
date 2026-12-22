// плавная прокрутка для всех ссылок вида href="#..."
(() => {
    const DURATION = 900;
    const ease = t => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
    let frame = 0;

    const stop = () => cancelAnimationFrame(frame);

    const scrollToY = getTarget => {
        stop();
        const from = window.scrollY;
        const start = performance.now();

        const step = now => {
            const progress = Math.min(Math.max((now - start) / DURATION, 0), 1);
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const to = Math.min(Math.max(getTarget(), 0), max);
            window.scrollTo(0, from + (to - from) * ease(progress));
            if (progress < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
    };

    document.addEventListener('click', event => {
        if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const link = event.target.closest('a[href^="#"]');
        if (!link) return;

        const hash = link.getAttribute('href');
        const section = hash === '#' ? null : document.getElementById(hash.slice(1));
        if (hash !== '#' && !section) return;

        event.preventDefault();
        history.pushState(null, '', hash);

        const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        scrollToY(() => (section ? section.getBoundingClientRect().top + window.scrollY - offset : 0));
    });

    // не мешаем, если человек начал прокручивать сам
    ['wheel', 'touchstart', 'keydown'].forEach(type =>
        window.addEventListener(type, stop, { passive: true }));
})();
