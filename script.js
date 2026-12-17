// Форма заказа обратного звонка: проверку выполняют HTML5-атрибуты.
document.getElementById("callbackForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(this);
  const values = Object.fromEntries(formData.entries());
  const result = document.getElementById("callbackResult");

  result.innerHTML = `
    <div class="result-card">
      <strong>Заявка принята (демонстрация).</strong><br>
      Имя: ${escapeHtml(values.name)}<br>
      Телефон: ${escapeHtml(values.phone)}<br>
      Email: ${escapeHtml(values.email)}<br>
      Дата и время: ${escapeHtml(values.date)} ${escapeHtml(values.time)}<br>
      Тема: ${escapeHtml(values.topic)}<br>
      Комментарий: ${escapeHtml(values.comment || "не указан")}
    </div>`;
  this.reset();
});

// Вторая форма: отключена встроенная браузерная валидация (novalidate).
// Все проверки ниже выполняются вручную на чистом JavaScript.
const feedbackForm = document.getElementById("feedbackForm");
const feedbackFields = ["feedbackName", "feedbackEmail", "age", "rating", "message"];

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const error = document.querySelector(`[data-error-for="${fieldId}"]`);
  error.textContent = message;
  field.classList.toggle("invalid", Boolean(message));
}

feedbackForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("feedbackName").value.trim();
  const email = document.getElementById("feedbackEmail").value.trim();
  const ageText = document.getElementById("age").value.trim();
  const rating = document.getElementById("rating").value;
  const message = document.getElementById("message").value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const age = Number(ageText);
  const errors = {
    feedbackName: name.length < 2 ? "Введите имя (минимум 2 символа)." : "",
    feedbackEmail: !emailPattern.test(email) ? "Введите корректный email." : "",
    age: ageText === "" || !Number.isInteger(age) || age < 14 || age > 100
      ? "Укажите целый возраст от 14 до 100." : "",
    rating: !["1", "2", "3", "4", "5"].includes(rating) ? "Выберите оценку." : "",
    message: message.length < 10 || message.length > 500
      ? "Сообщение должно содержать от 10 до 500 символов." : ""
  };

  feedbackFields.forEach(id => showError(id, errors[id]));
  if (Object.values(errors).some(Boolean)) return;

  document.getElementById("feedbackResult").innerHTML = `
    <div class="result-card">
      <strong>Отзыв успешно проверен и принят (демонстрация).</strong><br>
      Имя: ${escapeHtml(name)}<br>
      Email: ${escapeHtml(email)}<br>
      Возраст: ${age}<br>
      Оценка: ${rating}<br>
      Сообщение: ${escapeHtml(message)}
    </div>`;
  feedbackForm.reset();
});

feedbackFields.forEach(id => {
  document.getElementById(id).addEventListener("input", () => showError(id, ""));
  document.getElementById(id).addEventListener("change", () => showError(id, ""));
});

// Защита вывода пользовательского текста от интерпретации как HTML.
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

// Изменение CSS двух элементов с помощью JavaScript:
// 1) заголовок меняет цвет фона при клике;
// 2) блок игры слегка приподнимается и получает усиленную тень при наведении.
const pageHeader = document.getElementById("pageHeader");
pageHeader.addEventListener("click", () => {
  pageHeader.style.backgroundColor =
    pageHeader.style.backgroundColor === "rgb(42, 91, 145)" ? "#203b63" : "#2a5b91";
});

const gamePanel = document.querySelector(".game-panel");
gamePanel.addEventListener("mouseenter", () => {
  gamePanel.style.transform = "translateY(-4px)";
  gamePanel.style.boxShadow = "0 12px 28px rgba(30, 50, 80, .16)";
});
gamePanel.addEventListener("mouseleave", () => {
  gamePanel.style.transform = "translateY(0)";
  gamePanel.style.boxShadow = "";
});

// Игра из исходного архива лабораторной работы №6.
function startGame() {
  let playAgain = true;
  while (playAgain) {
    const secretNumber = Math.floor(Math.random() * 10) + 1;
    let attempts = 5;
    let guessed = false;
    alert("Я загадал число от 1 до 10. Попробуйте угадать!");

    while (attempts > 0) {
      let userNumber = prompt("Введите число от 1 до 10.\\nОсталось попыток: " + attempts);
      if (userNumber === null) {
        alert("Игра завершена.");
        return;
      }
      userNumber = Number(userNumber);
      if (!Number.isInteger(userNumber) || userNumber < 1 || userNumber > 10) {
        alert("Введите целое число от 1 до 10!");
        continue;
      }
      attempts--;
      if (userNumber === secretNumber) {
        alert("Поздравляем! Вы угадали число!");
        guessed = true;
        break;
      } else if (userNumber > secretNumber) {
        alert("Загаданное число меньше!");
      } else {
        alert("Загаданное число больше!");
      }
    }
    if (!guessed) alert("Попытки закончились! Загаданное число было: " + secretNumber);
    playAgain = confirm("Хотите сыграть еще раз?");
  }
  alert("Спасибо за игру!");
}
document.getElementById("startGameButton").addEventListener("click", startGame);
