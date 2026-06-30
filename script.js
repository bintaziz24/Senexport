// ─── MOBILE MENU ───
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// ─── SCROLL REVEAL ───
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ─── ACTIVE NAV LINK ───
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
});

// ─── WHATSAPP HELPER ───
const WA_NUMBER = '212600000000';
function waLink(msg) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

// ─── CATALOGUE FILTER ───
function filterCatalogue(cat, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.product-card').forEach(card => {
    card.style.display = (cat === 'tous' || card.dataset.cat === cat) ? 'block' : 'none';
  });
}

// ─── ASK PRICE ───
function askPrice(produit) {
  window.open(waLink(`Bonjour SenExport, je souhaite connaître le prix pour : ${produit}`), '_blank');
}

// ─── DEVIS FORM ───
function submitDevis() {
  const nom      = document.getElementById('nom')?.value.trim();
  const wa       = document.getElementById('whatsapp')?.value.trim();
  const pays     = document.getElementById('pays')?.value;
  const produit  = document.getElementById('produit')?.value.trim();
  const quantite = document.getElementById('quantite')?.value.trim();

  if (!nom || !wa || !pays || !produit || !quantite) {
    alert('Merci de remplir tous les champs obligatoires (*)');
    return;
  }

  const budget = document.getElementById('budget')?.value.trim();
  const msg    = document.getElementById('message')?.value.trim();
  const text   = `📋 DEMANDE DE DEVIS SENEXPORT\n\nNom: ${nom}\nWhatsApp: ${wa}\nPays: ${pays}\nProduit: ${produit}\nQuantité: ${quantite}${budget ? '\nBudget: ' + budget : ''}${msg ? '\nMessage: ' + msg : ''}`;

  document.getElementById('devisForm').style.display = 'none';
  document.getElementById('successMsg').classList.add('show');

  setTimeout(() => { window.open(waLink(text), '_blank'); }, 1200);
}