document.addEventListener('DOMContentLoaded', () => {
    // --- Initialize Theme Toggle Logic ---
    const htmlElement = document.documentElement;
    const themeToggleButton = document.getElementById('theme-toggle');
    const storedTheme = localStorage.getItem('theme') || 'dark';
    
    htmlElement.setAttribute('data-theme', storedTheme);
    updateThemeToggleIcon(storedTheme);

    if (themeToggleButton) {
        themeToggleButton.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeToggleIcon(newTheme);
        });
    }

    function updateThemeToggleIcon(theme) {
        if (themeToggleButton) {
            themeToggleButton.textContent = theme === 'dark' ? '🌙' : '☀️';
        }
    }

    // --- Dynamic WWE Page Transition Execution ---
    const sweepOverlay = document.createElement('div');
    sweepOverlay.id = 'wwe-swipe';
    sweepOverlay.className = 'wwe-swipe sweep-out';
    document.body.appendChild(sweepOverlay);

    // Capture standard link clicks to run exit visual sequence
    document.querySelectorAll('a, .bottom-nav-btn, .wwe-logo-nav').forEach(elem => {
        elem.addEventListener('click', e => {
            const dest = elem.getAttribute('href');
            
            // Bypass processing for page-anchors, empty paths, or remote pages
            if (!dest || dest.startsWith('#') || dest.startsWith('http') || dest.startsWith('javascript:')) {
                return;
            }
            
            e.preventDefault();
            sweepOverlay.classList.remove('sweep-out');
            sweepOverlay.classList.add('sweep-in');
            
            setTimeout(() => {
                window.location.href = dest;
            }, 500); // Sequence aligns with sweep-in keyframe length
        });
    });

    // --- Floating Video Modal Elements Construction ---
    const videoModal = document.createElement('div');
    videoModal.className = 'video-modal';
    videoModal.id = 'video-modal';
    videoModal.innerHTML = `
        <div class="video-modal-content">
            <button class="video-modal-close" id="modal-close">✖</button>
            <iframe id="video-iframe" src="" allow="autoplay; encrypted-media" allowfullscreen></iframe>
        </div>
    `;
    document.body.appendChild(videoModal);

    const videoIframe = document.getElementById('video-iframe');
    const modalCloseButton = document.getElementById('modal-close');

    // Superstars matching references mapped to exact YouTube clips
    const videoLibrary = [
        { tags: ['cena', 'last real champion', 'john cena'], url: 'https://www.youtube.com/embed/S2K0sC0N6B0' },
        { tags: ['punk', 'cm punk', 'best in the world'], url: 'https://www.youtube.com/embed/79-H8A6v890' },
        { tags: ['cody', 'rhodes', 'american nightmare'], url: 'https://www.youtube.com/embed/WJ6L92hY12o' },
        { tags: ['rhea', 'ripley', 'mami'], url: 'https://www.youtube.com/embed/7yG0-5uG3rM' },
        { tags: ['liv', 'morgan', 'judgment day'], url: 'https://www.youtube.com/embed/Zq4pY0G1Wrc' },
        { tags: ['roman', 'reigns', 'bloodline'], url: 'https://www.youtube.com/embed/Sshx90wYvS0' },
        { tags: ['mysterio', 'dominik', 'rey'], url: 'https://www.youtube.com/embed/kYF30N4eF5I' },
        { tags: ['aj lee', 'ajlee', 'lee'], url: 'https://www.youtube.com/embed/2_YI07gMMy8' },
        { tags: ['alexa', 'bliss'], url: 'https://www.youtube.com/embed/5U7L-Vw4VvQ' },
        { tags: ['triple', 'hhh', 'hall of fame'], url: 'https://www.youtube.com/embed/1BscW_BfP-Y' }
    ];

    // Assign click capture triggers on content image groups
    document.querySelectorAll('.card img, .rivalry-card img, .star-card img').forEach(img => {
        img.addEventListener('click', () => {
            const altAttr = (img.getAttribute('alt') || '').toLowerCase();
            const idAttr = (img.getAttribute('id') || '').toLowerCase();
            const srcAttr = (img.getAttribute('src') || '').toLowerCase();

            let activeClip = 'https://www.youtube.com/embed/S2K0sC0N6B0'; // default video

            for (const item of videoLibrary) {
                const matches = item.tags.some(tag => altAttr.includes(tag) || idAttr.includes(tag) || srcAttr.includes(tag));
                if (matches) {
                    activeClip = item.url;
                    break;
                }
            }

            videoIframe.src = `${activeClip}?autoplay=1`;
            videoModal.classList.add('active');
        });
    });

    // Safe close logic routines for Video Iframe
    const terminateVideo = () => {
        videoModal.classList.remove('active');
        videoIframe.src = '';
    };

    modalCloseButton.addEventListener('click', terminateVideo);
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) terminateVideo();
    });

    // --- Back to Top Controller ---
    const topScrollBtn = document.getElementById('back-to-top');
    if (topScrollBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                topScrollBtn.classList.add('visible');
            } else {
                topScrollBtn.classList.remove('visible');
            }
        });

        topScrollBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});