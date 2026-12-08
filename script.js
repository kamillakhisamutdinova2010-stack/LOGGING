document.addEventListener('DOMContentLoaded', () => {
    /* 1. МОБИЛЬНОЕ БУРГЕР-МЕНЮ */
    const burgerBtn = document.getElementById('burger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    burgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });

    /* 2. СЛАЙДЕР ПРОДУКЦИИ (ДЕСКТОП + СВАЙП НА ТЕЛЕФОНЕ) */
    const track = document.getElementById('products-track');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    const cards = document.querySelectorAll('.product-card');

    let currentIndex = 0;

    function getVisibleCardsCount() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 920) return 2;
        if (window.innerWidth <= 1100) return 3;
        return 4;
    }

    function updateSlider() {
        const visibleCount = getVisibleCardsCount();
        const maxIndex = Math.max(0, cards.length - visibleCount);

        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;

        const cardWidth = cards[0].offsetWidth;
        const gap = 24;
        const offset = currentIndex * (cardWidth + gap);

        track.style.transform = `translateX(-${offset}px)`;
    }

    nextBtn.addEventListener('click', () => {
        const visibleCount = getVisibleCardsCount();
        const maxIndex = cards.length - visibleCount;
        currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        const visibleCount = getVisibleCardsCount();
        const maxIndex = cards.length - visibleCount;
        currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
        updateSlider();
    });

    // Поддержка свайпа пальцем на сенсорных экранах
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 40) {
            if (diff > 0) nextBtn.click();
            else prevBtn.click();
        }
    });

    window.addEventListener('resize', updateSlider);

    /* 3. МОДАЛЬНОЕ ОКНО ЗАЯВКИ */
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalSubjectText = document.getElementById('modal-subject-text');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const subject = btn.getAttribute('data-subject');
            if (subject) {
                modalSubjectText.textContent = subject;
            }
            modalOverlay.classList.add('active');
        });
    });

    modalClose.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
        }
    });

    /* 4. ОТПРАВКА ФОРМ И УВЕДОМЛЕНИЕ */
    const toast = document.getElementById('toast');
    const callbackForm = document.getElementById('callback-form');
    const subscribeForm = document.getElementById('subscribe-form');

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    }

    callbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        modalOverlay.classList.remove('active');
        callbackForm.reset();
        showToast('Заявка успешно отправлена! Менеджер скоро свяжется с вами.');
    });

    subscribeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        subscribeForm.reset();
        showToast('Вы успешно подписались на рассылку прайс-листа!');
    });
});
/* 5. ФИЛЬТР КАТЕГОРИЙ И ПОИСК В КАТАЛОГЕ */
    const catBtns = document.querySelectorAll('.cat-btn');
    const catalogTitle = document.getElementById('catalog-title');
    const searchInput = document.getElementById('catalog-search-input');
    const catalogCards = document.querySelectorAll('.catalog-card');

    function filterCatalog() {
        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
        catalogCards.forEach(card => {
            const name = card.querySelector('.product-name').textContent.toLowerCase();
            const cat = card.querySelector('.product-category').textContent.toLowerCase();
            const matchesQuery = !query || name.includes(query) || cat.includes(query);
            card.style.display = matchesQuery ? '' : 'none';
        });
    }

    catBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            catBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            if (catalogTitle && btn.dataset.title) {
                catalogTitle.textContent = btn.dataset.title;
            }
            filterCatalog();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', filterCatalog);
    }

    /* 6. ПРОСМОТР СЕРТИФИКАТА НА СТРАНИЦЕ О КОМПАНИИ */
    const certBtn = document.getElementById('certificate-preview-btn');
    const certLightbox = document.getElementById('cert-lightbox');
    const certClose = document.getElementById('cert-close');

    if (certBtn && certLightbox) {
        certBtn.addEventListener('click', () => {
            certLightbox.classList.add('active');
        });
    }

    if (certClose && certLightbox) {
        certClose.addEventListener('click', () => {
            certLightbox.classList.remove('active');
        });

        certLightbox.addEventListener('click', (e) => {
            if (e.target === certLightbox) {
                certLightbox.classList.remove('active');
            }
        });
    }