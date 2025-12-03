
var interleaveOffset = 0.5; //视差比值
var swiperOptions = {
    loop: true,
    autoplay: true,
    speed: 1000,
    grabCursor: true,
    watchSlidesProgress: true,
    mousewheelControl: true,
    keyboardControl: true,
    on: {
        slideChange: function () {
            // alert('改变了，activeIndex为'+this.activeIndex);
            var squares = $(".pagination-section")
            for (var i = 0; i < squares.length - 1; i++) {
                $(squares[i]).removeClass('pagination-section-active')
            }
            $(squares[this.activeIndex]).addClass('pagination-section-active')
        },
        progress: function (swiper) {
            for (var i = 0; i < swiper.slides.length; i++) {
                var slideProgress = swiper.slides[i].progress;
                var innerOffset = swiper.width * interleaveOffset;
                var innerTranslate = slideProgress * innerOffset;
                swiper.slides[i].querySelector(".slide-inner").style.transform =
                    "translate3d(" + innerTranslate + "px, 0, 0)";
            }
        },
        touchStart: function (swiper) {
            for (var i = 0; i < swiper.slides.length; i++) {
                swiper.slides[i].style.transition = "";
            }
        },
        setTransition: function (swiper, speed) {
            for (var i = 0; i < swiper.slides.length; i++) {
                swiper.slides[i].style.transition = speed + "ms";
                swiper.slides[i].querySelector(".slide-inner").style.transition =
                    speed + "ms";
            }
        }
    }
};

var swiper = new Swiper(".swiper-container", swiperOptions);

var productSwiper1 = new Swiper(".product-swiper1", {
    slidesPerView: 3,
    spaceBetween: 30,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + '"><span class="swiper-pagination-bullet-inner"></span></span>';
        },
    },
});

var productSwiper2 = new Swiper(".product-swiper2", {
    slidesPerView: 3,
    spaceBetween: 30,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + '"><span class="swiper-pagination-bullet-inner"></span></span>';
        },
    },
});
var productSwiper3 = new Swiper(".product-swiper3", {
    slidesPerView: 3,
    spaceBetween: 30,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + '"><span class="swiper-pagination-bullet-inner"></span></span>';
        },
    },
});
var productSwiper4 = new Swiper(".product-swiper4", {
    slidesPerView: 3,
    spaceBetween: 30,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + '"><span class="swiper-pagination-bullet-inner"></span></span>';
        },
    },
});
$(".pagination-section").on("click", function () {
    $(".pagination-section").removeClass('pagination-section-active')
    $(this).addClass('pagination-section-active')
    swiper.slideTo($(this)[0].dataset.index, 1000, false);
});
