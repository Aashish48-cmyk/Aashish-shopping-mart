// ── CART ──
let cartCount = 0;
const cartCountEl = document.getElementById('cartCount');
const toast = document.getElementById('toast');

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        cartCount++;
        cartCountEl.textContent = cartCount;
        const name = btn.closest('.product-card').querySelector('.product-name').textContent;
        showToast(`✅ "${name}" added!`);
        btn.textContent = '✅ Added!';
        btn.style.background = '#27ae60';
        setTimeout(() => {
            btn.textContent = 'Add to Cart';
            btn.style.background = '';
        }, 1600);
    });
});

// ── WISHLIST ──
document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        btn.textContent = btn.classList.contains('active') ? '❤️' : '♡';
    });
});

// ── CATEGORY FILTER ──
const catCards = document.querySelectorAll('.cat-card');
const productCards = document.querySelectorAll('.product-card');
const noResults = document.getElementById('noResults');

catCards.forEach(card => {
    card.addEventListener('click', () => {
        catCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        const filter = card.dataset.filter;
        let visible = 0;

        productCards.forEach(p => {
            const match = filter === 'all' || p.dataset.category === filter;
            p.style.display = match ? 'block' : 'none';
            if (match) visible++;
        });

        noResults.style.display = visible === 0 ? 'block' : 'none';
    });
});

// ── SEARCH ──
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();

    // Reset category buttons
    catCards.forEach(c => c.classList.remove('active'));
    catCards[0].classList.add('active'); // "All" stays active

    let visible = 0;
    productCards.forEach(p => {
        const name = p.querySelector('.product-name').textContent.toLowerCase();
        const cat = p.querySelector('.product-cat').textContent.toLowerCase();
        const match = name.includes(query) || cat.includes(query) || query === '';
        p.style.display = match ? 'block' : 'none';
        if (match) visible++;
    });

    noResults.style.display = visible === 0 ? 'block' : 'none';
});

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });

productCards.forEach((card, i) => {
    card.style.transitionDelay = `${(i % 4) * 0.07}s`;
    observer.observe(card);
});

// ── STICKY NAV SHADOW ──
window.addEventListener('scroll', () => {
    document.getElementById('navbar').style.boxShadow =
        window.scrollY > 15
            ? '0 4px 32px rgba(0,0,0,0.13)'
            : '0 2px 20px rgba(0,0,0,0.07)';
});

// ── CONTACT FORM ──
document.getElementById('sendBtn').addEventListener('click', () => {
    const fields = ['fname', 'femail', 'fphone', 'fmsg'];
    let valid = true;

    fields.forEach(id => {
        const el = document.getElementById(id);
        if (!el.value.trim()) {
            el.style.borderColor = '#e74c3c';
            valid = false;
        } else {
            el.style.borderColor = '#27ae60';
        }
    });

    if (valid) {
        const btn = document.getElementById('sendBtn');
        btn.textContent = '✅ Message Sent!';
        btn.style.background = '#27ae60';
        fields.forEach(id => {
            const el = document.getElementById(id);
            el.value = '';
            el.style.borderColor = '';
        });
        setTimeout(() => {
            btn.textContent = 'Send Message 📨';
            btn.style.background = '';
        }, 3000);
    }
});

// ── PROMO CODE COPY ──
document.querySelector('.offer-code').addEventListener('click', function () {
    navigator.clipboard.writeText('AASHISH10').then(() => {
        this.textContent = '✅ COPIED!';
        setTimeout(() => this.textContent = 'AASHISH10', 1800);
    });
});