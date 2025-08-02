window.addEventListener('DOMContentLoaded', () => {
  const carrusel = document.querySelector('.carrusel-imagenes');
  const slides = document.querySelectorAll('.slide');
  const btnPrev = document.querySelector('.carrusel-btn.prev');
  const btnNext = document.querySelector('.carrusel-btn.next');

  let currentIndex = 0;

  function updateCarousel() {
    const slideWidth = slides[0].clientWidth;
    carrusel.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
  }

  btnNext.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  });

  btnPrev.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);
  updateCarousel();
});
