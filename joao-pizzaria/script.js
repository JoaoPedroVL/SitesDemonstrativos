/* =========================================================
   JOÃO PIZZARIA — interações
   ========================================================= */

(function () {
    'use strict';

    const html = document.documentElement;
    html.classList.add('js');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

    /* -----------------------------------------------------
       Header + scroll progress
    ----------------------------------------------------- */
    const header = document.getElementById('header');
    const progressBar = document.getElementById('scroll-progress-bar');
    const scrollProgress = document.querySelector('.scroll-progress');
    const waFloat = document.querySelector('.wa-float');

    let scrollQueued = false;

    function updateScrollUI() {
        const y = window.scrollY || window.pageYOffset;
        if (header) header.classList.toggle('is-scrolled', y > 28);
        if (waFloat) waFloat.classList.toggle('is-visible', y > window.innerHeight * 0.55);

        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? clamp(y / max, 0, 1) : 0;
        if (progressBar) progressBar.style.width = (p * 100).toFixed(2) + '%';
        if (scrollProgress) scrollProgress.hidden = p <= 0.002;

        scrollQueued = false;
    }

    function onScroll() {
        if (scrollQueued) return;
        scrollQueued = true;
        requestAnimationFrame(updateScrollUI);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScrollUI();

    /* -----------------------------------------------------
       Mobile drawer
    ----------------------------------------------------- */
    const menuToggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('drawer');
    const drawerClose = document.getElementById('drawer-close');
    let lastFocused = null;

    function openDrawer() {
        if (!drawer) return;
        lastFocused = document.activeElement;
        drawer.hidden = false;
        document.body.classList.add('drawer-open');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
        if (drawerClose) drawerClose.focus();
    }

    function closeDrawer() {
        if (!drawer || drawer.hidden) return;
        drawer.hidden = true;
        document.body.classList.remove('drawer-open');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    if (menuToggle) menuToggle.addEventListener('click', openDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);

    if (drawer) {
        drawer.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeDrawer);
        });

        drawer.addEventListener('keydown', (event) => {
            if (event.key !== 'Tab') return;
            const focusables = drawer.querySelectorAll('a[href], button:not([disabled])');
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeDrawer();
    });

    /* -----------------------------------------------------
       Reveal on scroll
    ----------------------------------------------------- */
    const revealItems = document.querySelectorAll('[data-reveal]');

    if (reduceMotion || !('IntersectionObserver' in window)) {
        revealItems.forEach((item) => item.classList.add('is-in'));
    } else {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-in');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
        );
        revealItems.forEach((item) => revealObserver.observe(item));
    }

    /* -----------------------------------------------------
       Active nav link
    ----------------------------------------------------- */
    const navLinks = Array.from(document.querySelectorAll('.desktop-nav a'));
    const navSections = ['inicio', 'historia', 'montagem', 'cardapio', 'depoimentos', 'contato']
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    if ('IntersectionObserver' in window && navLinks.length) {
        const navObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    navLinks.forEach((link) => {
                        const target = link.getAttribute('href');
                        link.classList.toggle('is-current', target === '#' + entry.target.id);
                    });
                });
            },
            { rootMargin: '-45% 0px -50% 0px' }
        );
        navSections.forEach((section) => navObserver.observe(section));
    }

    /* -----------------------------------------------------
       Scroll-driven pizza video
    ----------------------------------------------------- */
    const assembly = document.getElementById('montagem');
    const video = document.getElementById('assembly-video');
    const chapters = Array.from(document.querySelectorAll('.chapter'));
    const percentEl = document.getElementById('assembly-pct');
    const assemblyProgress = document.getElementById('assembly-progress');

    if (assembly && video) {
        let duration = 4;
        let smoothTime = 0;
        let targetTime = 0;
        let rafId = null;
        let inView = false;
        let lastPercent = -1;
        let lastChapter = -1;
        let unlocked = false;

        function readDuration() {
            if (Number.isFinite(video.duration) && video.duration > 0) {
                duration = video.duration;
            }
        }

        function parkedFrame() {
            readDuration();
            // The film runs from "assembled" to "apart".
            // We scrub it backwards so scrolling puts the pizza back together.
            const start = Math.max(0, duration - 0.06);
            try {
                video.pause();
                video.currentTime = start;
            } catch (error) {
                /* poster covers this */
            }
            smoothTime = start;
            targetTime = start;
        }

        function getProgress() {
            const rect = assembly.getBoundingClientRect();
            const distance = assembly.offsetHeight - window.innerHeight;
            if (distance <= 0) return 0;
            return clamp(-rect.top / distance, 0, 1);
        }

        function updateAssemblyUI(progress) {
            const percent = Math.round(progress * 100);
            if (percent !== lastPercent) {
                if (percentEl) percentEl.textContent = String(percent).padStart(2, '0');
                if (assemblyProgress) assemblyProgress.style.width = percent + '%';
                lastPercent = percent;
            }

            const chapterIndex = progress < 0.34 ? 0 : progress < 0.72 ? 1 : 2;
            if (chapterIndex !== lastChapter) {
                lastChapter = chapterIndex;
                chapters.forEach((chapter, index) => {
                    const active = index === chapterIndex;
                    chapter.classList.toggle('is-active', active);
                    chapter.setAttribute('aria-hidden', active ? 'false' : 'true');
                });
            }
        }

        function frame() {
            rafId = null;
            if (!inView) return;

            const progress = getProgress();
            targetTime = duration * (1 - progress);
            smoothTime += (targetTime - smoothTime) * 0.22;

            if (Math.abs(targetTime - smoothTime) < 0.008) smoothTime = targetTime;

            if (video.readyState >= 2) {
                const current = video.currentTime;
                if (Math.abs(current - smoothTime) > 0.018) {
                    try {
                        video.currentTime = smoothTime;
                    } catch (error) {
                        /* seeking may fail before the first frame is decoded */
                    }
                }
            }

            updateAssemblyUI(progress);
            rafId = requestAnimationFrame(frame);
        }

        function startLoop() {
            if (rafId === null) rafId = requestAnimationFrame(frame);
        }

        function stopLoop() {
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        }

        video.addEventListener('loadedmetadata', parkedFrame);
        video.addEventListener('loadeddata', () => {
            if (smoothTime === 0) parkedFrame();
        });

        if (video.readyState >= 1) parkedFrame();

        // The film is always scroll-driven: the visitor controls the motion,
        // so it stays useful even when the system asks for reduced motion.
        if ('IntersectionObserver' in window) {
            const videoObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        inView = entry.isIntersecting;
                        if (inView) startLoop();
                        else stopLoop();
                    });
                },
                { rootMargin: '15% 0px 15% 0px' }
            );
            videoObserver.observe(assembly);
        } else {
            inView = true;
            startLoop();
        }

        // iOS unlocks inline video after a gesture. Offer one silent tick.
        function unlockVideo() {
            if (unlocked) return;
            unlocked = true;
            const attempt = video.play();
            if (attempt && typeof attempt.then === 'function') {
                attempt.then(() => video.pause()).catch(() => {});
            }
        }
        window.addEventListener('pointerdown', unlockVideo, { once: true, passive: true });
        window.addEventListener('touchstart', unlockVideo, { once: true, passive: true });
        window.addEventListener('scroll', unlockVideo, { once: true, passive: true });
    }

    /* -----------------------------------------------------
       Menu filters
    ----------------------------------------------------- */
    const filterButtons = Array.from(document.querySelectorAll('.filter'));
    const dishes = Array.from(document.querySelectorAll('.dish'));

    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            filterButtons.forEach((other) => {
                const active = other === button;
                other.classList.toggle('is-active', active);
                other.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            dishes.forEach((dish) => {
                const show = filter === 'todas' || dish.dataset.cat === filter;
                dish.classList.toggle('is-hidden', !show);
            });
        });
    });

    /* -----------------------------------------------------
       Testimonials
    ----------------------------------------------------- */
    const voices = Array.from(document.querySelectorAll('.voice'));
    const voiceIndex = document.getElementById('voice-index');
    const voicePrev = document.getElementById('voice-prev');
    const voiceNext = document.getElementById('voice-next');
    let voiceCurrent = 0;

    function showVoice(index) {
        if (!voices.length) return;
        voiceCurrent = (index + voices.length) % voices.length;
        voices.forEach((voice, i) => {
            const active = i === voiceCurrent;
            voice.classList.toggle('is-active', active);
            voice.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        if (voiceIndex) {
            voiceIndex.textContent = String(voiceCurrent + 1).padStart(2, '0');
        }
    }

    if (voices.length) {
        showVoice(0);
        if (voicePrev) voicePrev.addEventListener('click', () => showVoice(voiceCurrent - 1));
        if (voiceNext) voiceNext.addEventListener('click', () => showVoice(voiceCurrent + 1));

        const stage = document.getElementById('voices-stage');
        if (stage) {
            let touchX = 0;
            stage.addEventListener(
                'touchstart',
                (event) => {
                    touchX = event.touches[0].clientX;
                },
                { passive: true }
            );
            stage.addEventListener(
                'touchend',
                (event) => {
                    const delta = touchX - event.changedTouches[0].clientX;
                    if (Math.abs(delta) > 45) showVoice(voiceCurrent + (delta > 0 ? 1 : -1));
                },
                { passive: true }
            );
        }
    }

    /* -----------------------------------------------------
       Lightbox
    ----------------------------------------------------- */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    if (lightbox && typeof lightbox.showModal === 'function') {
        document.querySelectorAll('.study-open').forEach((button) => {
            button.addEventListener('click', () => {
                if (lightboxImg) {
                    lightboxImg.src = button.dataset.src || '';
                    lightboxImg.alt = button.dataset.caption || '';
                    lightboxImg.hidden = false;
                }
                if (lightboxCaption) lightboxCaption.textContent = button.dataset.caption || '';
                lightbox.showModal();
                document.body.style.overflow = 'hidden';
            });
        });

        function closeLightbox() {
            lightbox.close();
        }

        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (event) => {
            if (event.target === lightbox) closeLightbox();
        });
        lightbox.addEventListener('close', () => {
            document.body.style.overflow = '';
            if (lightboxImg) lightboxImg.hidden = true;
        });
    }

    /* -----------------------------------------------------
       Year
    ----------------------------------------------------- */
    const footerYear = document.querySelector('.footer-bottom span');
    if (footerYear) {
        footerYear.textContent = '© ' + new Date().getFullYear() + ' João Pizzaria';
    }
})();
