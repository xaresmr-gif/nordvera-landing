// Botón «Quiero mi diseño» dentro de los recorridos 3D: abre WhatsApp indicando de qué recorrido viene.
(function () {
  var NOMBRES = { 'vivienda-1': 'la vivienda', 'apartamento-centro': 'el apartamento turístico', 'estudio-cordoba': 'el apartamento turístico' };
  var p = location.pathname, q = new URLSearchParams(location.search);
  var id = q.get('f') || (p.match(/\/(?:recorridos|visita)\/([^\/]+)\//) || [])[1] || 'recorrido';
  var tipo = /\/visita\//.test(p) ? 'recorrido hiperrealista' : 'recorrido 3D';
  var ref = ''; try { ref = sessionStorage.getItem('nv_ref') || ''; } catch (e) {}
  var origen = tipo.replace(' ', '-') + '-' + id + (ref ? ',' + ref : '');
  var texto = 'Hola, os escribo desde la web nordvera.es (' + origen + '). Acabo de ver el ' + tipo + ' de ' + (NOMBRES[id] || 'la vivienda') + ' y quiero mi diseño para mi vivienda.';
  var a = document.createElement('a');
  a.href = 'https://wa.me/34681050765?text=' + encodeURIComponent(texto);
  a.target = '_blank'; a.rel = 'noopener noreferrer';
  a.textContent = 'Quiero mi diseño';
  a.style.cssText = 'position:fixed;left:12px;bottom:calc(300px + env(safe-area-inset-bottom));z-index:60;background:#d9a62e;color:#14110f;font:700 12px system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;padding:11px 15px;border-radius:26px;box-shadow:0 8px 24px -8px rgba(0,0,0,.6)';
  document.body.appendChild(a);
})();
