/* Menu responsivo */
(function () {
  const botao = document.querySelector('.menu-botao');
  const menu = document.getElementById('menu');
  if (!botao || !menu) return;
  function fechar(devolverFoco) {
    menu.classList.remove('aberto');
    botao.setAttribute('aria-expanded', 'false');
    if (devolverFoco) botao.focus();
  }
  botao.addEventListener('click', function () {
    const aberto = menu.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', String(aberto));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('aberto')) fechar(true);
  });
})();

/* Vídeos: o player do YouTube só é carregado quando a pessoa pede */
(function () {
  document.querySelectorAll('.video-play').forEach(function (botao) {
    botao.addEventListener('click', function () {
      const id = botao.dataset.id;
      const titulo = botao.dataset.titulo;
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&cc_load_policy=1&hl=pt-BR&cc_lang_pref=pt';
      iframe.title = 'Vídeo: ' + titulo;
      iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.setAttribute('tabindex', '0');
      botao.replaceWith(iframe);
      iframe.focus();
    });
  });

  const campo = document.getElementById('filtro-videos');
  const status = document.getElementById('contagem-videos');
  if (!campo) return;
  const itens = Array.from(document.querySelectorAll('.lista-videos > li'));
  const normalizar = function (t) {
    return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  };
  campo.addEventListener('input', function () {
    const termo = normalizar(campo.value.trim());
    let visiveis = 0;
    itens.forEach(function (li) {
      const mostra = !termo || normalizar(li.querySelector('h3').textContent).includes(termo);
      li.hidden = !mostra;
      if (mostra) visiveis++;
    });
    status.textContent = visiveis === 1 ? '1 vídeo encontrado' : visiveis + ' vídeos encontrados';
  });
})();
