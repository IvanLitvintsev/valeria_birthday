// Обработка формы с использованием EmailJS
document.addEventListener('DOMContentLoaded', function () {
  const guestForm = document.getElementById('guestForm');
  const submitButton = document.getElementById('submitButton');

  // Если форма не найдена на странице - выход
  if (!guestForm) return;

  // Флаг для отслеживания отправки формы
  let formSubmitted = false;

  // =========== ВАЛИДАЦИЯ ФОРМЫ ===========
  function validateForm() {
    // Если форма уже отправлена - проверки нет
    if (formSubmitted) return false;

    const name = document.getElementById('guestName').value.trim();
    const attendance = document.querySelector('input[name="attendance"]:checked');

    // Проверка обязательных полей
    if (!name || !attendance) {
      submitButton.disabled = true;
      submitButton.style.opacity = '0.6';
      return false;
    }

    submitButton.disabled = false;
    submitButton.style.opacity = '1';
    return true;
  }

  // Устанавливка начального состояния кнопки
  validateForm();

  // Слушатели для валидации
  document.getElementById('guestName').addEventListener('input', validateForm);
  document.querySelectorAll('input[name="attendance"]').forEach(radio => {
    radio.addEventListener('change', validateForm);
  });

  // =========== ОГРАНИЧЕНИЕ ВЫБОРА АЛКОГОЛЯ (МАКСИМУМ 2) ===========
  const alcoholCheckboxes = document.querySelectorAll('input[name="alcoholPreference"]');
  alcoholCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function () {
      if (formSubmitted) return;

      const checkedCount = document.querySelectorAll('input[name="alcoholPreference"]:checked').length;
      if (checkedCount > 2) {
        this.checked = false;
        showAlert('Можно выбрать не более 2 вариантов');
      }
    });
  });

  // =========== ОТПРАВКА ФОРМЫ ===========
  guestForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (formSubmitted) return;

    // Проверка валидности формы перед отправкой
    if (!validateForm()) {
      showAlert('Пожалуйста, заполните обязательные поля');
      return;
    }

    // Сбор данных формы
    const formData = {
      name: document.getElementById('guestName').value.trim(),
      attendance: document.querySelector('input[name="attendance"]:checked').value,
      alcoholPreferences: Array.from(document.querySelectorAll('input[name="alcoholPreference"]:checked'))
        .map(cb => cb.value),
      timestamp: new Date().toLocaleString('ru-RU')
    };

    // Формирование текста письма
    const emailBody = `

👤 Имя: ${formData.name}
✅ Присутствие: ${formData.attendance}
🍷 Алкогольные предпочтения: ${formData.alcoholPreferences.length > 0 ? formData.alcoholPreferences.join(', ') : 'не указано'}
📅 Дата заполнения: ${formData.timestamp}

---
Отправлено с сайта приглашения на день рождения.
    `.trim();

    // Отправка через EmailJS
    sendEmail(formData.name, emailBody);
  });

  // =========== ФУНКЦИЯ ОТПРАВКИ EMAIL ===========
  function sendEmail(guestName, emailBody) {
    const serviceID = 'service_7jvhhig'; // user's Service ID
    const templateID = 'template_co112sd'; // user's Template ID

    setButtonState('sending', 'Отправка...');

    // Параметры для EmailJS
    const templateParams = {
      to_name: 'Валерия',
      to_email: 'Lerik-val@mail.ru',
      from_name: guestName,
      message: emailBody,
      reply_to: '', // email гостя, если нужно
      subject: `Ответ на приглашение на день рождения`
    };

    // Отправка письма через EmailJS
    emailjs.send(serviceID, templateID, templateParams)
      .then(function (response) {
        console.log('✅ Письмо успешно отправлено!', response.status, response.text);
        setButtonState('success', 'Успешно!');
        formSubmitted = true;

        showAlert('Ваш ответ успешно отправлен!', 'success');

        disableFormFields();
      })
      .catch(function (error) {
        console.log('❌ Ошибка отправки:', error);
        setButtonState('error', 'Ошибка');

        showAlert('Произошла ошибка при отправке. Пожалуйста, попробуйте ещё раз.', 'error');

        setTimeout(() => {
          setButtonState('default', 'Отправить');
          validateForm();
        }, 3000);
      });
  }

  // =========== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ===========
  function setButtonState(state, text) {
    submitButton.classList.remove('sending', 'success', 'error');

    if (state !== 'default') {
      submitButton.classList.add(state);
    }

    submitButton.textContent = text;

    if (state === 'success') {
      submitButton.disabled = true;
    } else if (state === 'sending') {
      submitButton.disabled = true;
    } else {
      submitButton.disabled = !validateForm();
    }
  }

  function disableFormFields() {
    // Все поля ввода неактивные
    const inputs = guestForm.querySelectorAll('input, textarea, select, button');
    inputs.forEach(input => {
      if (input !== submitButton) {
        input.disabled = true;
        input.style.opacity = '0.7';
        input.style.cursor = 'not-allowed';
      }
    });

    // Неактивность радио-кнопок и чекбоксов
    const radiosAndCheckboxes = guestForm.querySelectorAll('input[type="radio"], input[type="checkbox"]');
    radiosAndCheckboxes.forEach(input => {
      input.disabled = true;
    });
  }

  function showAlert(message, type = 'info') {
    // Цвет в зависимости от типа сообщения
    let backgroundColor = '#9c63a0'; //
    if (type === 'success') {
      backgroundColor = '#87d37c';
    } else if (type === 'error') {
      backgroundColor = '#e74c3c';
    }

    // Стилизованное всплывающее сообщение
    const alertDiv = document.createElement('div');
    alertDiv.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${backgroundColor};
      color: white;
      padding: 15px 20px;
      border-radius: 10px;
      z-index: 10000;
      max-width: 300px;
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.2rem;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
      animation: slideIn 0.3s ease-out;
    `;

    alertDiv.textContent = message;
    document.body.appendChild(alertDiv);

    // Удаление сообщения через 3 секунды
    setTimeout(() => {
      alertDiv.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => {
        if (alertDiv.parentNode) {
          document.body.removeChild(alertDiv);
        }
      }, 300);
    }, 3000);
  }

  // CSS для анимаций алертов и стилей кнопки
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
    
    /* Стили для состояний кнопки отправки */
    .submit-button.sending {
      background: linear-gradient(135deg, #b8a2d2, #9c63a0) !important;
      animation: pulse 1.5s infinite;
    }
    
    .submit-button.success {
      background: linear-gradient(135deg, #87d37c, #a3e29b) !important;
    }
    
    .submit-button.error {
      background: linear-gradient(135deg, #e74c3c, #c0392b) !important;
    }
    
    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.8;
      }
    }
  `;
  document.head.appendChild(style);
});