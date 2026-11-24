/* Tag do Google Ads (anúncios na pesquisa do Google).
   Registra visitas e três conversões de orçamento:
   - clique em qualquer link do WhatsApp
   - clique em qualquer link de telefone (tel:)
   - envio do formulário de orçamento (disparado em main.js)
   Enquanto GOOGLE_ADS_ID estiver vazio, nada é carregado. */
(function () {
  // Preencher com os dados da conta do Google Ads:
  // ID no formato 'AW-123456789'; cada rótulo vem da ação de conversão criada na conta.
  var GOOGLE_ADS_ID = 'AW-18592413939'; // conta RB Industrial 791-696-5245
  var LABELS = {
    whatsapp: 'h_LdCOGbmb4dEPPxxqFF',
    telefone: 'dM_ZCOSbmb4dEPPxxqFF',
    formulario: '35o8COebmb4dEPPxxqFF'
  };

  if (!/^AW-\d+$/.test(GOOGLE_ADS_ID)) return; // sem ID válido, não carrega nada

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GOOGLE_ADS_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GOOGLE_ADS_ID);

  function conversao(tipo) {
    var label = LABELS[tipo];
    if (label) gtag('event', 'conversion', { send_to: GOOGLE_ADS_ID + '/' + label });
  }
  window.rbGoogleConversao = conversao;

  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    if (e.target.closest('a[href*="wa.me"]')) conversao('whatsapp');
    else if (e.target.closest('a[href^="tel:"]')) conversao('telefone');
  }, true);
})();
