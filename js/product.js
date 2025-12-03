$(".product-item").css('display','none')
$(".product-item1").css('display','block')
$(".product-tab").on("mouseenter", function () {
    var index = $(this)[0].dataset.index
    $(".product-item").css('display','none')
    $(".product-item"+index+"").css('display','block')
    $(".products-tab .tab").removeClass("tab-active");
    $(this).addClass("tab-active");
});