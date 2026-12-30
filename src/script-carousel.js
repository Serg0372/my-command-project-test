(() => {
  const carousel = document.querySelector('.carousel');
  const carouselTrack = document.querySelector('.carousel-track');
  const items = document.querySelectorAll('.carousel-item');
  const totalItems = items.length;

  let currentIndex = 0;
  let intervalId = null;
  const intervalMs = 2500;

  const updateCarousel = () => {
    if (!carousel || !carouselTrack || totalItems === 0) return;

    const width = carousel.clientWidth || carousel.offsetWidth;
    carouselTrack.style.transform = `translateX(-${currentIndex * width}px)`;
  };

  const nextSlide = () => {
    if (totalItems === 0) return;
    currentIndex = (currentIndex + 1) % totalItems;
    updateCarousel();
  };

  const startAutoplay = () => {
    if (totalItems <= 1 || intervalId !== null) return;
    intervalId = window.setInterval(nextSlide, intervalMs);
  };

  const stopAutoplay = () => {
    if (intervalId === null) return;
    window.clearInterval(intervalId);
    intervalId = null;
  };

  if (carousel && carouselTrack && totalItems > 0) {
    updateCarousel();
    startAutoplay();

    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
    carousel.addEventListener('focusin', stopAutoplay);
    carousel.addEventListener('focusout', e => {
      if (!carousel.contains(e.relatedTarget)) {
        startAutoplay();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });

    window.addEventListener('resize', updateCarousel, { passive: true });
  }

  window.toggleFavorite = element => {
    if (!element) return;

    const isActive = element.classList.toggle('active');
    element.setAttribute('aria-pressed', String(isActive));
  };
})();
