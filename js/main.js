/* Интерфейс: меню, данные, отсчёт, форма */
(function () {
  var C = window.CLINIC, $ = function (id) { return document.getElementById(id); };

  // Мобильное меню
  var burger = $('burger'), menu = $('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', function () { if (innerWidth > 860) setMenu(false); });

  // Врачи
  $('docs').innerHTML = C.doctors.map(function (d) {
    return '<div class="doc"><div class="av">' + d.initials + '</div><div><b>' + d.name +
           '</b><br><small>' + d.role + ' · ' + d.exp + '</small></div></div>';
  }).join('');

  // Прайс
  $('pricelist').innerHTML = C.prices.map(function (p) {
    return '<div class="row' + (p.sale ? ' sale' : '') + '"><span>' + p.name +
           (p.sale ? '<span class="tag">' + p.sale + '</span>' : '') + '</span><b>' + p.price + '</b></div>';
  }).join('');

  // Обратный отсчёт
  var T = new Date(C.newYear[0], C.newYear[1], C.newYear[2]);
  function tick() {
    var S = Math.max(0, Math.floor((T - new Date()) / 1000));
    $('d').textContent = Math.floor(S / 86400);
    $('h').textContent = Math.floor(S % 86400 / 3600);
    $('m').textContent = Math.floor(S % 3600 / 60);
    $('s').textContent = S % 60;
  }
  tick(); setInterval(tick, 1000);

  // Форма: замените блок отправки на запрос к вашему серверу
  var f = $('f'), msg = $('msg');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var phone = f.phone.value.replace(/\D/g, '');
    msg.hidden = false;
    if (!f.name.value.trim() || phone.length < 9) {
      msg.className = 'msg err';
      msg.textContent = 'Укажите имя и телефон не короче 9 цифр.';
      return;
    }
    // fetch('/api/callback', { method: 'POST', body: new FormData(f) })
    msg.className = 'msg';
    msg.textContent = 'Заявка принята. Мы перезвоним в рабочее время.';
    f.reset();
  });
})();
