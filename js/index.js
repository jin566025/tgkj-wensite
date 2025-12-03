$(".product-swiper").css('display', 'none')
$(".product-swiper1").css('display', 'block')
$(".product-tab").on("mouseenter", function () {
  var index = $(this)[0].dataset.index
  $(".product-swiper").css('display', 'none')
  $(".product-swiper" + index + "").css('display', 'block')
  $(".products-tab .tab").removeClass("tab-active");
  $(this).addClass("tab-active");
});

// var hideTimer = null;
// function showProductsDropdown() {
//     clearTimeout(hideTimer);
//     $(".nav-products").addClass("visible");
// }
// function hideProductsDropdown() {
//     hideTimer = setTimeout(function () {
//     $(".nav-products").removeClass("visible");
//     }, 150);
// }
// $(".nav-products-trigger, .nav-products").on("mouseenter", function(){
//     showProductsDropdown()
//     $(".nav-dropdown-inner-item").css("display", "none")
//     var index = $(this)[0].dataset.index
//     $(".nav-dropdown-inner"+index+"").css('display','block')
// }).on("mouseleave",function(){
//     hideProductsDropdown()
//     $(".nav-dropdown-inner-item").css("display", "none")
// })

// 通用滚动显隐动画
const revealElements = document.querySelectorAll('.scroll-reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('revealed'));
}

$(document).on('click', '.lang-toggle', function () {
  var current = $('body').attr('data-lang') === 'en' ? 'zh' : 'en';
  // location.href='index_en.html'
  var sites = location.href.split("/")
  var currentSite = sites[sites.length - 1]
  var site = currentSite.split(".")
  var en = site[0].slice(-3)
  if (en === '_en') {
    var htmlText = site[0].slice(0, -3) + '.html'
    location.href = htmlText
  } else {
    var htmlText = site[0] + '_en.html'
    location.href = htmlText
  }
});