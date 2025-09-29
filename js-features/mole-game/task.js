const deadEl = document.getElementById('dead');
const lostEl = document.getElementById('lost');

function getHole(index) {                               // Функция для доступа к лунке по её индексу 1..9
  return document.getElementById(`hole${index}`);
}

function resetGame() {                                  // Сброс игры
  deadEl.textContent = '0';  
  lostEl.textContent = '0';
}

function checkGame() {                                  // Проверка на победу или поражение
  const wins = Number(deadEl.textContent);
  const losses = Number(lostEl.textContent);

  if (wins >= 10) {
    alert('Вы победили!');
    resetGame();
  }

  if (losses >= 5) {
    alert('Вы проиграли!');
    resetGame();
  }
}

for (let i = 1; i <= 9; i++) {                          // Навешиваем обработчик клика на каждую лунку
  const hole = getHole(i);

  hole.onclick = () => {
    if (hole.classList.contains('hole_has-mole')) {
      deadEl.textContent = String(Number(deadEl.textContent) + 1);
    } else {
      lostEl.textContent = String(Number(lostEl.textContent) + 1);
    }

    checkGame();
  };
}


