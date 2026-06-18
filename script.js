function MostrarDetalhes() {
    const d = document.getElementById('detalhes');
    const btn = document.getElementById('btnDetalhes');
    const aberto = d.classList.toggle('open');
    d.setAttribute('aria-hidden', String(!aberto));
    btn.textContent = aberto ? 'Ocultar Detalhes' : 'Mostrar Detalhes';
}