/* 东成大学主页 - 轻量交互脚本 */
(function () {
    "use strict";

    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (e) {
            var href = this.getAttribute("href");
            if (href.length > 1 && document.querySelector(href)) {
                e.preventDefault();
                var target = document.querySelector(href);
                var headerOffset = 80;
                var offsetTop =
                    target.getBoundingClientRect().top + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetTop,
                    behavior: "smooth"
                });
            }
        });
    });

    // 滚动淡入动画
    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: "0px 0px -50px 0px" }
    );

    document
        .querySelectorAll(
            ".academy-card, .path-card, .path-step, .tool-card, .resource-card, .about-point, .feature-block"
        )
        .forEach(function (el) {
            el.style.opacity = "0";
            el.style.transform = "translateY(20px)";
            el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
            observer.observe(el);
        });

    // 导航栏滚动高亮
    var sections = document.querySelectorAll("section[id]");
    var navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", function () {
        var current = "";
        var scrollY = window.pageYOffset;

        sections.forEach(function (section) {
            var sectionTop = section.offsetTop - 120;
            if (scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(function (link) {
            link.classList.remove("active");
            var href = link.getAttribute("href");
            if (href && href === "#" + current) {
                link.classList.add("active");
            }
        });
    });
})();
