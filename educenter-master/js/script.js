(function ($) {
    'use strict';

    // Respect reduced motion preferences.
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    $(function () {
        if (!$('#page-transition').length) {
            $('body').prepend('<div id="page-transition" class="page-transition-overlay" aria-hidden="true"></div>');
        }
        $('body').addClass('page-loaded');
    });

    // Sticky header + compact top bar on scroll
    $(window).on('scroll', function () {
        var st = $(window).scrollTop();
        if ($('header').offset().top > 10) {
            $('.top-header').addClass('hide');
            $('.navigation').addClass('nav-bg');
            $('header').addClass('header--scrolled');
        } else {
            $('.top-header').removeClass('hide');
            $('.navigation').removeClass('nav-bg');
            $('header').removeClass('header--scrolled');
        }
        if (st > 80) {
            $('header').addClass('header--sticky-active');
        } else {
            $('header').removeClass('header--sticky-active');
        }
    }).trigger('scroll');

    // Background-images
    $('[data-background]').each(function () {
        $(this).css({
            'background-image': 'url(' + $(this).data('background') + ')'
        });
    });

    // Hero Slider (index only)
    var $hero = $('.hero-slider');
    if ($hero.length) {
        $hero.slick({
            autoplay: !prefersReducedMotion,
            autoplaySpeed: 7500,
            pauseOnFocus: false,
            pauseOnHover: false,
            infinite: true,
            arrows: true,
            fade: true,
            prevArrow: '<button type=\'button\' class=\'prevArrow\'><i class=\'ti-angle-left\'></i></button>',
            nextArrow: '<button type=\'button\' class=\'nextArrow\'><i class=\'ti-angle-right\'></i></button>',
            dots: true
        });
        $hero.slickAnimation();
    }

    // Scroll animations
    if (typeof AOS !== 'undefined') {
        var animationTargets = {
            '.section-title': 'fade-right',
            '.card': 'slide-up',
            '.feature-blocks > div': 'fade-up',
            '.card .btn, .section .btn-primary-outline, .section .btn-secondary': 'zoom-in',
            '.success-video': 'zoom-in-right',
            '.newsletter-block': 'flip-up',
            '.footer .col-lg-2': 'fade-left',
            '.footer .col-lg-4': 'fade-right',
            '.about img, .banner-feature img': 'zoom-in',
            'section.section': 'fade-up',
            'section.section-sm': 'fade-up',
            '.stats-bar': 'fade-up'
        };

        Object.keys(animationTargets).forEach(function (selector) {
            $(selector).each(function (index) {
                if (!this.hasAttribute('data-aos')) {
                    this.setAttribute('data-aos', animationTargets[selector]);
                    this.setAttribute('data-aos-delay', String((index % 5) * 80));
                    this.setAttribute('data-aos-duration', '850');
                }
            });
        });

        if (!prefersReducedMotion) {
            AOS.init({
                once: true,
                offset: 50,
                duration: 850,
                easing: 'ease-out-cubic'
            });
            $(window).on('load', function () {
                AOS.refresh();
            });
        }
    }

    // Smooth multi-page transition (internal .html links only)
    $(document).on('click', 'a[href]', function (e) {
        var href = $(this).attr('href');
        if (!href || href.charAt(0) === '#' || href.indexOf('javascript:') === 0) return;
        if ($(this).is('[data-bs-toggle], [data-toggle]')) return;
        if (this.getAttribute('target') === '_blank') return;
        if (href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0) return;
        if (!/\.html($|[?#])/i.test(href)) return;
        if (prefersReducedMotion) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        var $overlay = $('#page-transition');
        if ($overlay.length) {
            $overlay.addClass('is-visible');
            window.setTimeout(function () {
                window.location.href = href;
            }, 320);
        } else {
            window.location.href = href;
        }
    });

    // venobox popup
    $(document).ready(function(){
        $('.venobox').venobox(); 
    });

    
    // mixitup filter
    var containerEl = document.querySelector('[data-ref~="mixitup-container"]');
    var mixer;
    if (containerEl) {
        mixer = mixitup(containerEl, {
            selectors: {
                target: '[data-ref~="mixitup-target"]'
            }
        });
    }

    // Animated counters (run once when in view)
    function runCounters() {
        $('.count:not([data-counted])').each(function () {
            var $this = $(this);
            var countTo = parseInt($this.attr('data-count'), 10);
            if (isNaN(countTo)) return;
            var top = $this.offset().top;
            var trigger = $(window).scrollTop() + $(window).height() - 80;
            if (trigger > top) {
                $this.attr('data-counted', 'true');
                $({ n: 0 }).animate({ n: countTo }, {
                    duration: prefersReducedMotion ? 0 : 1600,
                    easing: 'swing',
                    step: function () {
                        $this.text(Math.floor(this.n).toLocaleString());
                    },
                    complete: function () {
                        $this.text(countTo.toLocaleString());
                    }
                });
            }
        });
    }
    $(window).on('scroll load', function () {
        runCounters();
    });

    // AI Hero Canvas Animation
    function initAIHero() {
        var canvas = document.getElementById('ai-particles-bg');
        if (!canvas) return;
        var ctx = canvas.getContext('2d');
        var w, h;
        var particles = [];
        var numParticles = 250; // Increased density
        var colors = ['#4f46e5', '#0ea5e9', '#d946ef', '#f97316']; // Vibrant blue, cyan, fuchsia, orange
        var mouse = { x: -1000, y: -1000 };

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = document.querySelector('.hero-section--modern').offsetHeight || window.innerHeight * 0.85;
            canvas.style.width = w + 'px';
            canvas.style.height = h + 'px';
            var dpr = window.devicePixelRatio || 1;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.scale(dpr, dpr);
        }
        window.addEventListener('resize', resize);
        resize();

        window.addEventListener('mousemove', function(e) {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        class Particle {
            constructor() {
                this.reset(true);
            }
            reset(randomizeParams = false) {
                var r = randomizeParams ? Math.random() * (w/2) : 10 + Math.random() * 50;
                var angle = Math.random() * Math.PI * 2;
                this.x = w/2 + Math.cos(angle) * r;
                this.y = h/2 + Math.sin(angle) * r;
                
                this.baseAngle = angle;
                this.layer = Math.floor(Math.random() * 4) + 1; // 1 to 4 layers for deeper parallax
                this.size = (Math.random() * 3.5 + 1.5) * (this.layer / 1.5); // Much larger sizes
                this.speed = (Math.random() * 0.3 + 0.1) * (this.layer / 2); // Slightly faster scaling with depth
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.life = randomizeParams ? Math.random() * Math.PI : 0;
                this.lifeSpeed = Math.random() * 0.003 + 0.001;
                this.angularVelocity = (Math.random() - 0.5) * 0.002;
            }

            update() {
                this.baseAngle += this.angularVelocity;
                this.x += Math.cos(this.baseAngle) * this.speed;
                this.y += Math.sin(this.baseAngle) * this.speed;
                
                var dx = mouse.x - w/2;
                var dy = mouse.y - h/2;
                var px = this.x - (dx * 0.02 * this.layer);
                var py = this.y - (dy * 0.02 * this.layer);

                this.life += this.lifeSpeed;
                if(this.life >= Math.PI) {
                    this.reset(false);
                }

                var opacity = Math.sin(this.life) * 0.85 + 0.15; // Solid and highly visible
                ctx.beginPath();
                ctx.arc(px, py, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.globalAlpha = opacity;
                
                if (this.layer <= 2) {
                    ctx.shadowBlur = 15;
                    ctx.shadowColor = this.color;
                } else {
                    ctx.shadowBlur = 5;
                    ctx.shadowColor = this.color;
                }
                
                ctx.fill();
                ctx.globalAlpha = 1;
                ctx.shadowBlur = 0;
            }
        }

        for(var i=0; i<numParticles; i++) {
            particles.push(new Particle());
        }

        function animate() {
            ctx.clearRect(0, 0, w, h);
            for(var i=0; i<particles.length; i++) {
                particles[i].update();
            }
            if (!prefersReducedMotion) requestAnimationFrame(animate);
        }
        animate();
    }
    
    $(document).ready(function(){
        initAIHero();
    });

})(jQuery);