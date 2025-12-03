var swiper = new Swiper(".company-swiper", {
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    speed: 500,
    spaceBetween: 30,
    effect: 'fade',
    loop: true,//必须
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});