(() => {
  const mobileMenu = document.querySelector('.js-menu-container');
  const openMenuBtn =
    document.querySelector('.js-open-menu') ||
    document.querySelector('[open-modal]');
  const closeMenuBtn = document.querySelector('.js-close-menu');

  if (!mobileMenu || !openMenuBtn || !closeMenuBtn) return;

  const anchors = mobileMenu.querySelectorAll('a[href*="#"]');
  const desktopMediaQuery = window.matchMedia('(min-width: 1280px)');

  const setBodyScrollLock = lock => {
    if (
      window.bodyScrollLock &&
      typeof window.bodyScrollLock.disableBodyScroll === 'function' &&
      typeof window.bodyScrollLock.enableBodyScroll === 'function'
    ) {
      if (lock) {
        window.bodyScrollLock.disableBodyScroll(document.body);
      } else {
        window.bodyScrollLock.enableBodyScroll(document.body);
      }
      return;
    }

    document.body.style.overflow = lock ? 'hidden' : '';
  };

  const openMenu = () => {
    mobileMenu.classList.remove('is-hidden');
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    openMenuBtn.setAttribute('aria-expanded', 'true');
    setBodyScrollLock(true);
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('is-open');
    mobileMenu.classList.add('is-hidden');
    mobileMenu.setAttribute('aria-hidden', 'true');
    openMenuBtn.setAttribute('aria-expanded', 'false');
    setBodyScrollLock(false);
  };

  const toggleMenu = () => {
    const isMenuOpen = mobileMenu.classList.contains('is-open');
    if (isMenuOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  openMenuBtn.addEventListener('click', toggleMenu);
  closeMenuBtn.addEventListener('click', closeMenu);

  mobileMenu.addEventListener('click', e => {
    if (e.target === mobileMenu) {
      closeMenu();
    }
  });

  anchors.forEach(anchor => {
    anchor.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMenu();
      openMenuBtn.focus();
    }
  });

  const handleViewportChange = e => {
    if (e.matches && mobileMenu.classList.contains('is-open')) {
      closeMenu();
    }
  };

  if (typeof desktopMediaQuery.addEventListener === 'function') {
    desktopMediaQuery.addEventListener('change', handleViewportChange);
  } else {
    desktopMediaQuery.addListener(handleViewportChange);
  }
})();
