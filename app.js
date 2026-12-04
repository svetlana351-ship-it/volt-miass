// Заявка уходит в WhatsApp: без бэкенда, без сохранения данных на сайте.
(function () {
  const form = document.getElementById('zayavka');
  if (!form) return;

  const phone = '79512431772';
  const what = form.querySelector('#what');
  const name = form.querySelector('#name');
  const tel = form.querySelector('#tel');
  const hint = document.getElementById('form-hint');

  function message() {
    const lines = ['Здравствуйте! Пишу с сайта мастерской «Вольт».'];
    const problem = what.value.trim();
    if (problem) lines.push('Что случилось: ' + problem);
    const n = name.value.trim();
    if (n) lines.push('Меня зовут ' + n + '.');
    const t = tel.value.trim();
    if (t) lines.push('Телефон для связи: ' + t + '.');
    return lines.join('\n');
  }

  function show(text) {
    if (!hint) return;
    hint.textContent = text;
    hint.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (what.value.trim().length < 3) {
      show('Напишите пару слов о поломке – так сразу поймём, что случилось.');
      what.focus();
      return;
    }
    const url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message());
    window.open(url, '_blank', 'noopener');
    show('Открыли WhatsApp в новой вкладке: там уже готовое сообщение. Если окно не появилось – позвоните по телефону.');
  });
})();

// Год в подвале
(function () {
  const y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();

// Меню на телефоне закрывается после выбора раздела
(function () {
  const menu = document.querySelector('.menu');
  if (!menu) return;
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) menu.open = false;
  });
})();
