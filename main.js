// 1. تشغيل التمرير السلس (Lenis Smooth Scroll)
const lenis = new Lenis({
    duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    smoothTouch: false
    });

    function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    // 2. تشغيل مكتبة AOS
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic'
    });

    // 3. التحكم بشاشة التحميل الفاخرة (Loader Timeline)
    window.addEventListener('DOMContentLoaded', () => {
      const progressBar = document.getElementById('progressBar');
      const loader = document.getElementById('loader');
      
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 20) + 10;
        if (progress > 100) progress = 100;
        progressBar.style.width = `${progress}%`;

        if (progress === 100) {
          clearInterval(interval);
          setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
          }, 400);
        }
      }, 100);
    });

    // 4. تغيير خلفية النافبار عند النزول (Sticky Glass Navbar)
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    // 5. نظام التبديل بين النهار والليل (Dark / Light Theme Toggle)
    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;

    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      
      htmlElement.setAttribute('data-theme', newTheme);
      
      const icon = themeToggleBtn.querySelector('i');
      if (newTheme === 'light') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      }
    });


    // 6. عداد الأرقام التفاعلي (Animated Counter on Scroll)
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = +entry.target.getAttribute('data-target');
          let count = 0;
          const increment = Math.ceil(target / 40);

          const updateCounter = () => {
            count += increment;
            if (count < target) {
              entry.target.innerText = count + (target > 90 ? '%' : '+');
              requestAnimationFrame(updateCounter);
            } else {
              entry.target.innerText = target + (target === 98 ? '%' : '+');
            }
          };
          
          updateCounter();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
    