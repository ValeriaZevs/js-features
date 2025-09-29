const cookie   = document.getElementById('cookie');
const counter  = document.getElementById('clicker__counter');
const speedEl  = document.getElementById('speed');

let count = 0;            // счетчик кликов
let big = false;          // флаг: печенька увеличена или уменьшена
let lastClickTime = null; // время предыдущего клика

cookie.addEventListener('click', () => { //addEvenListener - обработчик, что кликнули картинку
  count += 1;
  counter.textContent = count;

  big = !big;
  const size = big ? 220 : 180;   // два варианта размеров
  cookie.width  = size;
  cookie.height = size;

  const now = Date.now();
  if (lastClickTime !== null) {
    const dt = (now - lastClickTime) / 1000; 
    if (dt > 0) {
      const clicksPerSec = 1 / dt;
      speedEl.textContent = clicksPerSec.toFixed(2); //toFixed(2) округляет до 2 знаков после запятой
    }
  }
  lastClickTime = now;
});
