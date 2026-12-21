// ===== ПЛАВНЫЙ СКРОЛЛ ПО ЯКОРЯМ =====
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== ВЫПАДАЮЩЕЕ МЕНЮ (мобильное) =====
// Создаём кнопку-бургер для мобильных
const header = document.querySelector('header');
const nav = document.querySelector('nav');

if (header && nav) {
    const burger = document.createElement('button');
    burger.className = 'burger';
    burger.innerHTML = '☰';
    burger.style.cssText = `
        display: none;
        background: transparent;
        border: 1px solid rgba(212,163,115,0.3);
        color: #d4a373;
        font-size: 22px;
        padding: 6px 14px;
        border-radius: 12px;
        cursor: pointer;
    `;
    header.querySelector('.container').appendChild(burger);

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-open');
    });
}

// ===== СЕКУНДОМЕР ДЛЯ АКЦИЙ =====
// Создаём блок с таймером обратного отсчёта
function createTimer() {
    const timerBlock = document.createElement('div');
    timerBlock.className = 'promo-timer';
    timerBlock.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #14100c;
        border: 1px solid rgba(212,163,115,0.3);
        border-radius: 16px;
        padding: 12px 20px;
        color: #d4a373;
        font-family: 'Segoe UI', sans-serif;
        font-size: 14px;
        z-index: 999;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        gap: 8px;
    `;
    timerBlock.innerHTML = `
        <span style="color:rgba(255,255,255,0.5);">Акция до:</span>
        <span id="timer-value">00:00:00</span>
    `;
    document.body.appendChild(timerBlock);

    // Устанавливаем дату окончания акции (например, через 3 дня)
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 3);

    function updateTimer() {
        const now = new Date();
        const diff = endDate - now;
        if (diff <= 0) {
            document.getElementById('timer-value').textContent = '00:00:00';
            return;
        }
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        document.getElementById('timer-value').textContent =
            `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}

// Запускаем таймер после загрузки страницы
document.addEventListener('DOMContentLoaded', createTimer);

// ===== ПОДСВЕТКА МЕНЮ ПРИ СКРОЛЛЕ =====
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (header) {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10,10,10,0.95)';
        } else {
            header.style.background = 'rgba(10,10,10,0.7)';
        }
    }
});