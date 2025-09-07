const startBtn = document.getElementById('start-btn');
const switchBtn = document.getElementById('switch-btn');
const menuText = document.getElementById('menu-text');
const menu = document.querySelector('.menu');
const circle = document.querySelector('.circle');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const percentText = document.getElementById('percent-text');

switchBtn.style.display = 'none';

// Функция подгонки круга под меню
function updateCircleSize(scaleFactor = 1) {
  const menuRect = menu.getBoundingClientRect();
  const newSize = menuRect.width * scaleFactor; // масштабируем круг
  circle.style.width = `${newSize}px`;
  circle.style.height = `${newSize}px`;
}

startBtn.addEventListener('click', () => {
  menuText.textContent = 'Processing';
  startBtn.style.display = 'none';

  // Увеличиваем меню
  const menuScale = 1.2;
  menu.style.transform = `scale(${menuScale})`;

  // Увеличиваем круг чуть больше меню (чтобы был виден)
  updateCircleSize(1.05);

  // Включаем пульсацию (вибрацию) круга
  circle.classList.add('vibrate');
  
  // Показываем прогресс
  progressContainer.style.display = 'block';
  percentText.style.display = 'block';

  let percent = 0;
  const interval = setInterval(() => {
    percent++;
    progressBar.style.width = percent + '%';
    percentText.textContent = percent + '%';
    if (percent >= 100) {
      clearInterval(interval);
      progressContainer.style.display = 'none';
      percentText.style.display = 'none';
      menuText.textContent = 'Completed\nFinded';
      switchBtn.style.display = 'block';
    }
  }, 100);
});