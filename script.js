// Таймер обратного отсчета до дня рождения
const birthdayDate = new Date('January 7, 2026 17:00:00').getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const timeLeft = birthdayDate - now;

  // Проверка наступления праздника
  if (timeLeft < 0) {
    clearInterval(countdownInterval);
    document.getElementById('countdown-timer').innerHTML =
      '<div class="party-time">🎉 Праздник начался! 🎉</div>';
    return;
  }

  // Расчет дней, часов, минут, секунд
  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  // Обновление элементов на странице
  document.getElementById('days').textContent = days.toString().padStart(2, '0');
  document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
  document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
  document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Запуск обновления таймера каждую секунду
const countdownInterval = setInterval(updateCountdown, 1000);

updateCountdown();


// Слушатель событий
document.addEventListener('DOMContentLoaded', function () {

  // Фоновая музыка
  const audio = document.getElementById('background-music');
  const musicBtn = document.querySelector('.music-btn');
  const musicIcon = document.querySelector('.music-icon');

  if (audio && musicBtn && musicIcon) {
    const updateMusicButton = () => {
      if (audio.paused) {
        // Музыка выключена
        musicBtn.classList.remove('playing');
        musicBtn.classList.add('paused');
        musicIcon.textContent = '♪';
        musicIcon.style.transform = 'scale(0.9)';
        console.log('Музыка выключена - фиолетовая кнопка');
      } else {
        // Музыка играет
        musicBtn.classList.remove('paused');
        musicBtn.classList.add('playing');
        musicIcon.textContent = '♪';
        musicIcon.style.transform = 'scale(1.1)';
        console.log('Музыка включена - зеленая кнопка');
      }
    };

    // Попытка воспроизвести автоматически
    const playMusic = () => {
      audio.volume = 0.5;
      audio.play().catch(error => {
        console.log('Автовоспроизведение заблокировано:', error);
        // Инициализация кнопки в состоянии "выключено"
        updateMusicButton();
        // Показ кнопки для ручного включения
        if (musicBtn) musicBtn.style.display = 'flex';
      });
    };

    playMusic();

    updateMusicButton();

    // Обработчик для кнопки
    musicBtn.addEventListener('click', function () {
      if (audio.paused) {
        audio.play();
      } else {
        audio.pause();
      }
      // Обновление состояния кнопки после изменения состояния музыки
      setTimeout(updateMusicButton, 50);
    });

    // Обновление кнопки при изменении состояния музыки
    audio.addEventListener('play', updateMusicButton);
    audio.addEventListener('pause', updateMusicButton);
    audio.addEventListener('ended', updateMusicButton);

    // Обновление при загрузке метаданных
    audio.addEventListener('loadedmetadata', updateMusicButton);
  }


  // Анимации при скролле
  const animatedElements = document.querySelectorAll('.animate-element');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = Array.from(animatedElements).indexOf(entry.target) * 100;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '50px'
  });

  animatedElements.forEach(element => {
    observer.observe(element);
  });

  // // Обработка формы (внешний вид без отправки)
  // const guestForm = document.getElementById('guestForm');
  // const submitButton = document.getElementById('submitButton');

  // if (guestForm) {
  //   guestForm.addEventListener('submit', function (e) {
  //     e.preventDefault();

  //     // Визуальная обратная связь
  //     const originalText = submitButton.textContent;
  //     submitButton.textContent = 'Отправлено!';
  //     submitButton.disabled = true;
  //     submitButton.style.background = 'linear-gradient(135deg, #87d37c, #a3e29b)';

  //     // Через 3 секунды возвращаем исходное состояние
  //     setTimeout(() => {
  //       submitButton.textContent = originalText;
  //       submitButton.disabled = false;
  //       submitButton.style.background = 'linear-gradient(135deg, #b8a2d2, #9c63a0)';

  //       // Показываем сообщение (временное)
  //       const message = document.createElement('div');
  //       message.className = 'temp-message';
  //       message.innerHTML = `
  //         <div style="text-align: center; margin-top: 20px; padding: 15px; background: rgba(135, 211, 124, 0.2); border-radius: 10px; color: #5a4d41;">
  //           <p>Спасибо! Ваш ответ сохранен.</p>
  //           <p><small>(На данном этапе функционал отправки не реализован)</small></p>
  //         </div>
  //       `;

  //       const existingMessage = document.querySelector('.temp-message');
  //       if (existingMessage) {
  //         existingMessage.remove();
  //       }

  //       guestForm.appendChild(message);

  //       // Удаляем сообщение через 5 секунд
  //       setTimeout(() => {
  //         if (message.parentNode) {
  //           message.remove();
  //         }
  //       }, 5000);
  //     }, 3000);
  //   });
  // }
});