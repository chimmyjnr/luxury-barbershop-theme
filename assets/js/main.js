const menuToggle = document.querySelector('.menu-toggle');
const menuContainer = document.querySelector('.menu-primary-menu-container');
const body = document.body;

if (menuToggle && menuContainer) {

    menuToggle.addEventListener('click', () => {

        menuContainer.classList.toggle('active');
        body.classList.toggle('menu-open');

        menuToggle.textContent =
            menuContainer.classList.contains('active') ? '✕' : '☰';

    });

    document.querySelectorAll('.menu a').forEach(link => {

        link.addEventListener('click', () => {

            menuContainer.classList.remove('active');
            body.classList.remove('menu-open');
            menuToggle.textContent = '☰';

        });

    });

    // Reset the hamburger on every page load
    menuContainer.classList.remove('active');
    body.classList.remove('menu-open');
    menuToggle.textContent = '☰';

}


/* ==========================
   THEME SWITCH
========================== */

const themeToggle = document.querySelector('.theme-toggle');

function luxuryApplyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);

    if (themeToggle) {
        themeToggle.setAttribute(
            'aria-label',
            theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
        );
    }
}

if (themeToggle) {

    luxuryApplyTheme(
        document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
    );

    themeToggle.addEventListener('click', () => {

        const next =
            document.documentElement.getAttribute('data-theme') === 'light'
                ? 'dark'
                : 'light';

        luxuryApplyTheme(next);

        try {
            localStorage.setItem('luxury-theme', next);
        } catch (e) {}

    });

}


/* ==========================
   BOOKING NOTICES
   Success notices fade out after 8s (paused while hovered).
   Error notices stay until dismissed so they can be read.
========================== */

function luxuryHideNotice(notice) {
    notice.classList.add('is-hiding');

    setTimeout(() => {
        notice.remove();
    }, 500);
}

document.querySelectorAll('.booking-notice').forEach((notice) => {

    const closeButton = notice.querySelector('.booking-notice__close');

    if (closeButton) {
        closeButton.addEventListener('click', () => luxuryHideNotice(notice));
    }

    if (!notice.classList.contains('booking-success')) {
        return;
    }

    let timer = setTimeout(() => luxuryHideNotice(notice), 8000);

    notice.addEventListener('mouseenter', () => clearTimeout(timer));

    notice.addEventListener('mouseleave', () => {
        timer = setTimeout(() => luxuryHideNotice(notice), 3000);
    });

});

/* ==========================
   BOOKING STATUS AJAX
========================== */

const statusSelects = document.querySelectorAll('.booking-status-select');

statusSelects.forEach(function (select) {

    select.addEventListener('change', function () {

        const bookingId = this.dataset.bookingId;
        const status = this.value;

        const formData = new FormData();
        formData.append('action', 'update_booking_status');
        formData.append('booking_id', bookingId);
        formData.append('status', status);

        fetch(luxuryBooking.ajaxurl, {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                this.style.borderColor = '#16a34a';

                setTimeout(() => {
                    this.style.borderColor = '';
                }, 1500);
            }
        });

    });

});

const appointmentTypeInputs = document.querySelectorAll(
    'input[name="appointment_type"]'
);

const homeAddressGroup = document.querySelector('.home-address-group');
const homeAddressInput = document.querySelector('#booking-address');
const homeFeeElement = document.querySelector('#home-fee');
const homeFeeRow = document.querySelector('#home-fee-row');
const bookingTotal = document.querySelector('#booking-total');
const bookingService = document.querySelector('#booking-service');

if (
    appointmentTypeInputs.length &&
    homeAddressGroup &&
    homeAddressInput &&
    homeFeeElement &&
    homeFeeRow &&
    bookingTotal &&
    bookingService
) {

    const fee = parseInt(homeFeeElement.dataset.fee) || 0;
    const symbol = homeFeeElement.textContent.trim().charAt(0);

    function updateBookingSummary() {

        const selectedOption =
            bookingService.options[bookingService.selectedIndex];

        const servicePrice =
            parseInt(selectedOption.dataset.price) || 0;

        const appointmentType =
            document.querySelector(
                'input[name="appointment_type"]:checked'
            );

        if (appointmentType && appointmentType.value === 'home') {

            homeAddressGroup.style.display = 'block';
            homeAddressInput.required = true;
            homeFeeRow.style.display = 'flex';

            const total = servicePrice + fee;

            bookingTotal.textContent =
                symbol + total.toLocaleString();

        } else {

            homeAddressGroup.style.display = 'none';
            homeAddressInput.required = false;
            homeAddressInput.value = '';
            homeFeeRow.style.display = 'none';


            bookingTotal.textContent =
                symbol + servicePrice.toLocaleString();

        }

    }

    appointmentTypeInputs.forEach(input => {

        input.addEventListener('change', function () {
            updateBookingSummary();
        });

    });

    bookingService.addEventListener('change', function () {
        updateBookingSummary();
    });

    updateBookingSummary();

}

const adminBookingType = document.querySelector('#booking_type');
const adminHomeAddress = document.querySelector('#booking-home-address');

if (adminBookingType && adminHomeAddress) {

    adminBookingType.addEventListener('change', function () {

        if (this.value === 'home') {

            adminHomeAddress.style.display = 'block';

        } else {

            adminHomeAddress.style.display = 'none';

        }

    });

}

/* ==========================
   SCROLL REVEAL
   Sections and cards fade up as they enter the viewport.
   Classes are removed afterwards so hover effects work normally.
========================== */

(function () {

    if (
        !('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        return;
    }

    const selectors = [
        'main .section-subtitle',
        'main .section-title',
        'main .section-text',
        '.about-image',
        '.about-content',
        '.service-card',
        '.gallery-item',
        '.team-card',
        '.pricing-item',
        '.contact-item',
        '.contact-map',
        '.booking-form',
        '.booking-info'
    ];

    const items = Array.from(
        document.querySelectorAll(selectors.join(','))
    ).filter((el) => !el.closest('.hero'));

    if (!items.length) {
        return;
    }

    document.documentElement.classList.add('js-reveal');

    items.forEach((el) => {
        el.classList.add('reveal');

        // Stagger siblings in grids/lists.
        const siblings = Array.from(el.parentElement.children)
            .filter((child) => child.classList.contains('reveal'));
        const index = siblings.indexOf(el);

        if (index > 0) {
            el.style.transitionDelay = (Math.min(index, 5) * 90) + 'ms';
        }
    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) {
                return;
            }

            const el = entry.target;

            el.classList.add('is-visible');
            observer.unobserve(el);

            setTimeout(() => {
                el.classList.remove('reveal', 'is-visible');
                el.style.transitionDelay = '';
            }, 1500);

        });

    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach((el) => observer.observe(el));

})();
