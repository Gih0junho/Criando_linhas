// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('SW Ativo!', reg))
            .catch(err => console.log('Erro SW:', err));
    });
}

// Splash Screen Logic
window.addEventListener('load', () => {
    const splash = document.getElementById('splash-screen');
    if (splash) {
        setTimeout(() => {
            splash.style.opacity = '0';
            setTimeout(() => splash.style.display = 'none', 800);
        }, 2000);
    }
});

// PWA Installation
let deferredPrompt;
const installBtn = document.getElementById('install-btn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) installBtn.style.display = 'block';
});

if (installBtn) {
    installBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            const { outcome } = await deferredPrompt.userChoice;
            if (outcome === 'accepted') installBtn.style.display = 'none';
            deferredPrompt = null;
        }
    });
}

// Theme Management
const toggleTheme = () => {
    const current = document.documentElement.getAttribute('data-theme');
    const target = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', target);
    localStorage.setItem('theme', target);
    updateThemeIcon();
};

const updateThemeIcon = () => {
    const icon = document.querySelector('.nav-item i.fa-moon, .nav-item i.fa-sun');
    if (icon) {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
};

// Initial Theme Load
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

// Favorites System
const getFavorites = () => JSON.parse(localStorage.getItem('favorites')) || [];
const toggleFavorite = (id) => {
    let favs = getFavorites();
    if (favs.includes(id)) {
        favs = favs.filter(f => f !== id);
    } else {
        favs.push(id);
    }
    localStorage.setItem('favorites', JSON.stringify(favs));
    updateFavButtons();
};

const updateFavButtons = () => {
    const favs = getFavorites();
    document.querySelectorAll('.fav-btn').forEach(btn => {
        const id = btn.getAttribute('data-id');
        if (favs.includes(id)) {
            btn.classList.add('active');
            btn.innerHTML = '<i class="fas fa-heart"></i>';
            btn.style.color = 'var(--accent-color)';
        } else {
            btn.classList.remove('active');
            btn.innerHTML = '<i class="far fa-heart"></i>';
            btn.style.color = '';
        }
    });
};

// Cart System
const getCart = () => JSON.parse(localStorage.getItem('cart')) || [];
const addToCart = (product) => {
    let cart = getCart();
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    
    // Feedback
    const btn = event.currentTarget;
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i>';
    btn.style.background = '#4CAF50';
    setTimeout(() => {
        btn.innerHTML = original;
        btn.style.background = '';
    }, 2000);
};

const updateCartBadge = () => {
    const cart = getCart();
    const badges = document.querySelectorAll('#cart-count');
    badges.forEach(b => b.innerText = cart.length);
};

// Search Filter
const setupSearch = () => {
    const searchInput = document.querySelector('.search-container input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                const text = card.innerText.toLowerCase();
                card.style.display = text.includes(term) ? 'block' : 'none';
            });
        });
    }
};

// Scroll to Top
const setupScrollTop = () => {
    const btn = document.createElement('button');
    btn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    btn.className = 'btn btn-primary';
    btn.style.cssText = `
        position: fixed; bottom: 100px; right: 20px; 
        width: 50px; height: 50px; border-radius: 50%; 
        display: none; z-index: 99; box-shadow: var(--shadow-hover);
    `;
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        btn.style.display = window.scrollY > 400 ? 'block' : 'none';
    });

    btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    updateFavButtons();
    updateCartBadge();
    updateThemeIcon();
    setupSearch();
    setupScrollTop();

    // Attach favorite event listeners
    document.body.addEventListener('click', (e) => {
        const favBtn = e.target.closest('.fav-btn');
        if (favBtn) {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(favBtn.getAttribute('data-id'));
        }
    });
});
