const timerEl = document.getElementById('timer'); //из html формата забираем точ то с id=timer

let total = Number(timerEl.textContent); //текстовый контент -Ю число

function fmt(t) {
  const h = String(Math.floor(t / 3600)).padStart(2, '0'); // если цифра добавляем "0" -> "01" 
  const m = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
  const s = String(t % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

timerEl.textContent = fmt(total); //форматируем число в текстовый контент

const id = setInterval(() => { //setInterval(..., 1000) — запускает функцию каждую 1 секунду
  total -= 1;
  timerEl.textContent = fmt(total);

  if (total <= 0) {
    clearInterval(id);  //останавливаем таймер
    alert('Вы победили в конкурсе!');
  }
}, 1000);

//чтобы посмотреть код надо запустить в данной папке "start task.html"
