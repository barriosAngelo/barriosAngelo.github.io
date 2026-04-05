document.addEventListener('DOMContentLoaded', function() {
  const swiper2 = new Swiper('.swiper-two', {
    loop: true,
    slidesPerView: 'auto',
    spaceBetween: 0,

    speed: 6000, // más alto = más fluido

    autoplay: {
      delay: 0,
      disableOnInteraction: false,
    },

    freeMode: true,
    freeModeMomentum: false,

    allowTouchMove: false,
  });


  console.log('Carrusel continuo funcionando 🚀');
});