// script.js - utilitários compartilhados para o site

document.addEventListener("DOMContentLoaded", () => {
  // ativa link do nav
  const links = document.querySelectorAll(".navbar a");
  links.forEach(link => {
    try {
      const href = new URL(link.href, location.href).pathname;
      const current = location.pathname.replace(/^.*[\\/]/, '') || 'index.html';
      if (href.endsWith(current)) link.classList.add("active");
    } catch (e) {}
  });
});

// helper formato moeda BRL
function formatBRL(v) {
  return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

