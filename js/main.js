$(document).ready(function() {
    // 移动端菜单切换
    $('.mobile-menu-toggle').on('click', function() {
        $('.nav-list').toggleClass('active');
        $(this).toggleClass('active');
    });

    // 点击导航链接后关闭移动端菜单
    $('.nav-link').on('click', function() {
        if ($(window).width() <= 768) {
            $('.nav-list').removeClass('active');
            $('.mobile-menu-toggle').removeClass('active');
        }
    });

    // 头部滚动效果
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 50) {
            $('.header').addClass('scrolled');
        } else {
            $('.header').removeClass('scrolled');
        }

        // 返回顶部按钮显示/隐藏
        if ($(window).scrollTop() > 300) {
            $('.back-to-top').addClass('show');
        } else {
            $('.back-to-top').removeClass('show');
        }
    });

    // 返回顶部功能
    $('.back-to-top').on('click', function() {
        $('html, body').animate({
            scrollTop: 0
        }, 600);
    });

    // 数字动画效果
    function animateNumber($element, target) {
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // 格式化数字显示
            if (target >= 1000) {
                $element.text(Math.floor(current));
            } else {
                $element.text(Math.floor(current));
            }
        }, 16);
    }

    // 使用 Intersection Observer 触发数字动画
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const $statNumber = $(entry.target).find('.stat-number');
                const target = parseInt($statNumber.data('target'));
                
                if (!$statNumber.data('animated')) {
                    $statNumber.data('animated', true);
                    animateNumber($statNumber, target);
                }
            }
        });
    }, observerOptions);

    // 观察所有统计数字元素
    $('.stat-item').each(function() {
        observer.observe(this);
    });

    // 平滑滚动
    $('a[href^="#"]').on('click', function(e) {
        const target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 600);
        }
    });

    // 导航链接悬停效果增强
    $('.nav-link').on('mouseenter', function() {
        $(this).parent().siblings().find('.nav-link').css('opacity', '0.6');
    }).on('mouseleave', function() {
        $('.nav-link').css('opacity', '1');
    });

    // 卡片悬停效果
    $('.value-card, .feature-item').on('mouseenter', function() {
        $(this).siblings().css('opacity', '0.7');
    }).on('mouseleave', function() {
        $('.value-card, .feature-item').css('opacity', '1');
    });

    // 页面加载动画
    $('.section').each(function(index) {
        $(this).css('opacity', '0');
        setTimeout(() => {
            $(this).animate({ opacity: 1 }, 600);
        }, index * 200);
    });

    // Banner 文字动画（如果还没显示）
    setTimeout(() => {
        $('.banner-title, .banner-subtitle').css('opacity', '1');
    }, 100);
});








