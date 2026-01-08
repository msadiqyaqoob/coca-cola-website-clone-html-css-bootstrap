

  const swiper = new Swiper('.mySwiper', {
    slidesPerView: 'auto',  // Show multiple cards if space available
    spaceBetween: 30,
    loop: true,

    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });

