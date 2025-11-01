// Language
function setLang(lang) {
    document.querySelectorAll(".flag").forEach(f => f.classList.remove("active"));
    event.target.classList.add("active");
    // Translate content (mock)
    document.querySelectorAll("[data-lang]").forEach(el => {
        el.textContent = el.getAttribute(`data-lang-${lang}`) || el.textContent;
    });
}

// Search
document.getElementById('search').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    document.querySelectorAll('.product-card').forEach(card => {
        const name = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = name.includes(query) ? 'block' : 'none';
    });
});

// Category
document.getElementById('category').addEventListener('change', (e) => {
    const cat = e.target.value.toLowerCase();
    document.querySelectorAll('.product-card').forEach(card => {
        const name = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = cat === '' || name.includes(cat) ? 'block' : 'none';
    });
});

// Quantity Modal
function openQuantityModal(btn) {
    const name = btn.closest('.product-card').dataset.name;
    document.getElementById('modal-title').textContent = `Purchase ${name}`;
    document.getElementById('quantity-modal').style.display = 'block';
    document.getElementById('quantity').focus();
}

function closeQuantityModal() {
    document.getElementById('quantity-modal').style.display = 'none';
}

function confirmPurchase() {
    const qty = document.getElementById('quantity').value;
    if (qty < 1 || qty > 10) return alert('Quantity 1-10 only');
    const btn = document.querySelector('.purchase-btn');  // Get the clicked button
    const p = btn.closest('.product-card');
    const name = p.dataset.name;
    const price = p.dataset.price;
    window.location.href = `payment.html?name=${encodeURIComponent(name)}&price=${encodeURIComponent(price)}&qty=${qty}`;
}

// Close modal on outside click
window.onclick = (e) => {
    if (e.target.id === 'quantity-modal') closeQuantityModal();
};

// Payment page (if on payment.html)
if (window.location.pathname.includes('payment.html')) {
    const params = new URLSearchParams(window.location.search);
    document.getElementById('item-info').innerHTML = `<h3>${params.get('name')}</h3><p>${params.get('price')} x ${params.get('qty') || 1}</p>`;

    function selectPayment(method) {
        const details = document.getElementById('details');
        const info = document.getElementById('info');
        const qr = document.getElementById('qr');
        qr.innerHTML = '';
        details.classList.remove('hidden');

        if (method === 'crypto') {
            info.textContent = `TRC20: TC8tE3S2fjdfQif7pnroViDPi7o8DKkvix`;
            new QRCode(qr, { text: 'TC8tE3S2fjdfQif7pnroViDPi7o8DKkvix', width: 200, height: 200 });
        } else if (method === 'paypal') {
            info.textContent = `PayPal: nirabbix23@gmail.com`;
        } else {
            info.textContent = `IBAN: LT513500010018410685\nName: Lahcene Bensalem`;
        }
    }

    function copy() {
        navigator.clipboard.writeText(document.getElementById('info').textContent);
        alert('Copied!');
    }
}

// GSAP Animations
if (typeof gsap !== 'undefined') {
    gsap.from(".nav", { y: -100, opacity: 0, duration: 1 });
    gsap.from(".hero h1", { y: 50, opacity: 0, duration: 1, delay: 0.5 });
    gsap.from(".product-card", { y: 100, opacity: 0, stagger: 0.3, duration: 0.8 });
    document.querySelectorAll(".purchase-btn").forEach(btn => {
        btn.addEventListener("mouseenter", () => gsap.to(btn, { scale: 1.1, duration: 0.2 }));
        btn.addEventListener("mouseleave", () => gsap.to(btn, { scale: 1, duration: 0.2 }));
    });
}