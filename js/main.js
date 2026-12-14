/* Интерфейс: меню, данные, отсчёт, форма. Язык берётся из <html lang> */
(function () {
  var C = window.CLINIC, $ = function (id) { return document.getElementById(id); };
  var L = document.documentElement.lang === 'en' ? 'en' : 'ru';
  var t = function (v) { return v && typeof v === 'object' ? v[L] : v; };
  var S = {
    ru: { open: 'Открыть меню', close: 'Закрыть меню', bad: 'Укажите имя и телефон не короче 9 цифр.', ok: 'Заявка принята. Мы перезвоним в рабочее время.' },
    en: { open: 'Open menu', close: 'Close menu', bad: 'Please enter your name and a phone number of at least 9 digits.', ok: 'Request received. We will call you back during working hours.' }
  }[L];

  // Мобильное меню
  var burger = $('burger'), menu = $('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? S.close : S.open);
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', function () { if (innerWidth > 860) setMenu(false); });

  // Врачи
  $('docs').innerHTML = C.doctors.map(function (d) {
    return '<div class="doc"><div class="av">' + d.initials + '</div><div><b>' + t(d.name) +
           '</b><br><small>' + t(d.role) + ' · ' + t(d.exp) + '</small></div></div>';
  }).join('');

  // Прайс
  $('pricelist').innerHTML = C.prices.map(function (p) {
    return '<div class="row' + (p.sale ? ' sale' : '') + '"><span>' + t(p.name) +
           (p.sale ? '<span class="tag">' + p.sale + '</span>' : '') + '</span><b>' + t(p.price) + '</b></div>';
  }).join('');

  // Обратный отсчёт
  var T = new Date(C.newYear[0], C.newYear[1], C.newYear[2]);
  function tick() {
    var s = Math.max(0, Math.floor((T - new Date()) / 1000));
    $('d').textContent = Math.floor(s / 86400);
    $('h').textContent = Math.floor(s % 86400 / 3600);
    $('m').textContent = Math.floor(s % 3600 / 60);
    $('s').textContent = s % 60;
  }
  tick(); setInterval(tick, 1000);

  // Форма: замените блок отправки на запрос к вашему серверу
  var f = $('f'), msg = $('msg');
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var phone = f.phone.value.replace(/\D/g, '');
    msg.hidden = false;
    if (!f.name.value.trim() || phone.length < 9) {
      msg.className = 'msg err'; msg.textContent = S.bad; return;
    }
    // fetch('/api/callback', { method: 'POST', body: new FormData(f) })
    msg.className = 'msg'; msg.textContent = S.ok; f.reset();
  });
})();
