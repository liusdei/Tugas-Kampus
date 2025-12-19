document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.experience-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal');
            document.getElementById(modalId).style.display = 'block';

            document.body.classList.add('no-scroll');
        });
    });
    
    const closeButtons = document.querySelectorAll('.close');
    
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.style.display = 'none';

            document.body.classList.remove('no-scroll');
        });
    });
    
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';

            document.body.classList.remove('no-scroll');
        }
    });
    
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        const slides = modal.querySelectorAll('.slide');
        const dots = modal.querySelectorAll('.dot');
        const prevBtn = modal.querySelector('.prev');
        const nextBtn = modal.querySelector('.next');
        let currentIndex = 0;

        function showSlide(index) {
            if (index >= slides.length) index = 0;
            if (index < 0) index = slides.length - 1;
            
            currentIndex = index;

            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            slides[currentIndex].classList.add('active');
            dots[currentIndex].classList.add('active');
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                showSlide(currentIndex - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                showSlide(currentIndex + 1);
            });
        }

        dots.forEach(dot => {
            dot.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                showSlide(index);
            });
        });
    });

    // Testimonial slider - setiap dot menampilkan 3 card
    const testimonialTrack = document.querySelector('.testimonial-cards');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');
    const CARDS_PER_SLIDE = 3; // 3 card per dot
    let testimonialIndex = 0;

    function showTestimonial(dotIndex) {
        if (!testimonialTrack || testimonialCards.length === 0 || testimonialDots.length === 0) return;

        // Validasi index dot
        if (dotIndex < 0) dotIndex = testimonialDots.length - 1;
        if (dotIndex >= testimonialDots.length) dotIndex = 0;

        testimonialIndex = dotIndex;

        // Hitung card index (setiap dot = 3 card)
        const cardIndex = dotIndex * CARDS_PER_SLIDE;
        
        // Pastikan tidak melebihi jumlah card yang tersedia
        const maxCardIndex = Math.max(0, testimonialCards.length - CARDS_PER_SLIDE);
        const finalCardIndex = Math.min(cardIndex, maxCardIndex);

        // Geser slider: setiap dot menggeser 100% viewport (3 card sekaligus)
        // Karena setiap card = 33.333% width, maka 3 card = 100% viewport
        const translateX = dotIndex * 100;
        
        testimonialTrack.style.transform = `translateX(-${translateX}%)`;

        // Update active state untuk 3 card yang terlihat
        testimonialCards.forEach((card, i) => {
            const isVisible = i >= finalCardIndex && i < finalCardIndex + CARDS_PER_SLIDE;
            card.classList.toggle('testimonial-card-active', isVisible);
        });

        // Update dot active state
        testimonialDots.forEach((dot, i) => {
            dot.classList.toggle('active', i === dotIndex);
        });
    }

    if (testimonialTrack && testimonialDots.length && testimonialCards.length) {
        testimonialDots.forEach((dot, i) => {
            dot.addEventListener('click', () => showTestimonial(i));
        });

        showTestimonial(0);
    }
});