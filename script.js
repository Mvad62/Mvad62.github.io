// Smooth scroll для навигации
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Изменение стиля навбара при скролле
let lastScroll = 0;
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        nav.style.boxShadow = 'none';
    } else {
        nav.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.3)';
    }
    
    lastScroll = currentScroll;
});

// Intersection Observer для анимации появления элементов
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Наблюдаем за карточками проектов и другими элементами
document.querySelectorAll('.project-card, .skill-category, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Анимация чисел в статистике
const animateNumber = (element, target) => {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '') + (element.textContent.includes('%') ? '%' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '') + (element.textContent.includes('%') ? '%' : '');
        }
    }, 16);
};

// Запуск анимации чисел при появлении секции статистики
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                const hasPlus = text.includes('+');
                const hasPercent = text.includes('%');
                const number = parseInt(text.replace(/\D/g, ''));
                if (Number.isNaN(number)) return;
                
                stat.textContent = '0' + (hasPlus ? '+' : '') + (hasPercent ? '%' : '');
                
                setTimeout(() => {
                    animateNumber(stat, number);
                }, 200);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Активная ссылка в навигации при скролле
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Параллакс эффект для hero секции
const hero = document.querySelector('.hero');
if (hero) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    });
}

// Копирование контактов при клике
document.querySelectorAll('.contact-card').forEach(card => {
    const email = card.querySelector('.contact-value');
    if (email && email.textContent.includes('@')) {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('a')) {
                navigator.clipboard.writeText(email.textContent);
                
                // Показываем уведомление
                const originalText = email.textContent;
                email.textContent = '✓ Скопировано!';
                email.style.color = 'var(--color-success)';
                
                setTimeout(() => {
                    email.textContent = originalText;
                    email.style.color = '';
                }, 2000);
            }
        });
    }
});

// Фильтрация проектов по технологиям (можно добавить кнопки фильтров)
const filterProjects = (tech) => {
    const projects = document.querySelectorAll('.project-card');
    projects.forEach(project => {
        const techs = Array.from(project.querySelectorAll('.tech-tag')).map(tag => tag.textContent);
        if (tech === 'all' || techs.includes(tech)) {
            project.style.display = 'flex';
        } else {
            project.style.display = 'none';
        }
    });
};

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K для быстрого перехода к контактам
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    }
});

// Preload критичных ресурсов
const preloadImage = (url) => {
    const img = new Image();
    img.src = url;
};

// Lazy loading для изображений (если добавите)
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// Добавление эффекта печати для hero title (опционально)
const typeWriter = (element, text, speed = 50) => {
    let i = 0;
    element.textContent = '';
    
    const type = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    };
    
    type();
};

// Console Easter Egg для разработчиков 😉
console.log('%c👋 Привет, любопытный разработчик!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cЕсли ты читаешь это, значит ты тоже любишь копаться в коде.', 'color: #22d3ee; font-size: 14px;');
console.log('%cДавай работать вместе! 🚀', 'color: #a1a1aa; font-size: 14px;');

// Защита от копирования всей страницы (опционально)
// document.addEventListener('selectstart', (e) => {
//     if (e.target.tagName === 'BODY') {
//         e.preventDefault();
//     }
// });

// Отслеживание времени на странице (для аналитики)
let timeOnPage = 0;
setInterval(() => {
    timeOnPage++;
    // Здесь можно отправлять данные в аналитику
}, 1000);

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Страница загружена за ${pageLoadTime}ms`);
    });
}
