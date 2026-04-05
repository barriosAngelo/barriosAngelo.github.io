// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
  // Pequeño delay para asegurar que Swiper está cargado
  setTimeout(function() {
    const swiperGallery = new Swiper('.swiper-gallery', {
      direction: 'horizontal',
      loop: true,
      slidesPerView: 1,
      spaceBetween: 30,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },

      // Pagination
      pagination: {
        el: '.swiper-pagination-gallery',
        clickable: true,
        dynamicBullets: false,
      },

      // Navigation arrows
      navigation: {
        nextEl: '.swiper-button-next-gallery',
        prevEl: '.swiper-button-prev-gallery',
      },

      // Responsive design
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },
    });

    console.log('Galería de fotos inicializada correctamente');
  }, 100);
});
