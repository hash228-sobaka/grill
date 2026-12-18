document.addEventListener("DOMContentLoaded", function () {
  const style = document.createElement("style");
  style.textContent = `
    .chat-widget-btn {
      position: fixed;
      bottom: 24px;
      right: 24px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #ff7b00, #e65100);
      color: #fff;
      border: none;
      box-shadow: 0 4px 14px rgba(230, 81, 0, 0.4);
      cursor: pointer;
      font-size: 26px;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .chat-widget-btn:hover {
      transform: scale(1.07);
      box-shadow: 0 6px 18px rgba(230, 81, 0, 0.55);
    }
    .chat-box {
      position: fixed;
      bottom: 96px;
      right: 24px;
      width: 320px;
      max-width: calc(100vw - 48px);
      background: #fff;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
      display: none;
      flex-direction: column;
      overflow: hidden;
      font-family: Arial, sans-serif;
      z-index: 9999;
      border: 1px solid #ffd8b8;
    }
    .chat-box.open {
      display: flex;
    }
    .chat-header {
      background: linear-gradient(135deg, #ff6b00, #d84315);
      color: #fff;
      padding: 12px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .chat-header-title {
      font-size: 14px;
      font-weight: bold;
    }
    .chat-header-status {
      font-size: 11px;
      color: #e8ffe8;
    }
    .chat-close {
      background: none;
      border: none;
      color: #fff;
      font-size: 22px;
      line-height: 1;
      cursor: pointer;
      opacity: 0.9;
    }
    .chat-close:hover {
      opacity: 1;
    }
    .chat-messages {
      height: 240px;
      padding: 12px;
      overflow-y: auto;
      background: #fffaf5;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 13px;
    }
    .msg {
      padding: 8px 12px;
      border-radius: 10px;
      max-width: 80%;
      line-height: 1.4;
      word-wrap: break-word;
    }
    .msg-bot {
      background: #fff;
      color: #2b2b2b;
      align-self: flex-start;
      border: 1px solid #ffe0c2;
    }
    .msg-user {
      background: #ff6b00;
      color: #fff;
      align-self: flex-end;
    }
    .chat-error {
      background: #ffe6e6;
      color: #b30000;
      font-size: 12px;
      padding: 6px 12px;
      display: none;
      border-top: 1px solid #ffcccc;
    }
    .chat-form {
      display: flex;
      flex-direction: column;
      border-top: 1px solid #ffe0c2;
      background: #fff;
      padding: 8px;
      gap: 6px;
    }
    .chat-input {
      width: 100%;
      box-sizing: border-box;
      padding: 8px;
      border: 1px solid #e0c8b0;
      border-radius: 6px;
      font-size: 13px;
      outline: none;
      transition: border-color 0.2s;
    }
    .chat-input:focus {
      border-color: #ff6b00;
    }
    .chat-input.invalid {
      border-color: #d93025;
      background: #fff8f8;
    }
    .chat-row {
      display: flex;
      gap: 6px;
    }
    .chat-send {
      background: #ff6b00;
      color: #fff;
      border: none;
      border-radius: 6px;
      padding: 0 14px;
      cursor: pointer;
      font-weight: bold;
      font-size: 14px;
      transition: background 0.2s;
    }
    .chat-send:hover {
      background: #e65c00;
    }
  `;
  document.head.appendChild(style);

  // 2. Создаем разметку виджета
  const widgetHTML = `
    <button class="chat-widget-btn" id="chatToggleBtn" title="Онлайн-консультант">💬</button>
    <div class="chat-box" id="chatBox">
      <div class="chat-header">
        <div>
          <div class="chat-header-title">Консультант GrillStore</div>
          <div class="chat-header-status">● В сети</div>
        </div>
        <button class="chat-close" id="chatCloseBtn">&times;</button>
      </div>
      <div class="chat-messages" id="chatMessages">
        <div class="msg msg-bot">Здравствуйте! Помочь подобрать гриль или аксессуары? Напишите ваш вопрос и контакт для связи.</div>
      </div>
      <div class="chat-error" id="chatError"></div>
      <form class="chat-form" id="chatForm" novalidate>
        <input type="text" id="chatContact" class="chat-input" placeholder="Ваш телефон или Email (обязательно)">
        <div class="chat-row">
          <input type="text" id="chatText" class="chat-input" placeholder="Введите сообщение...">
          <button type="submit" class="chat-send">➤</button>
        </div>
      </form>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", widgetHTML);

  // 3. Логика работы и обработка ошибок
  const toggleBtn = document.getElementById("chatToggleBtn");
  const closeBtn = document.getElementById("chatCloseBtn");
  const chatBox = document.getElementById("chatBox");
  const chatForm = document.getElementById("chatForm");
  const chatContact = document.getElementById("chatContact");
  const chatText = document.getElementById("chatText");
  const chatError = document.getElementById("chatError");
  const chatMessages = document.getElementById("chatMessages");

  toggleBtn.addEventListener("click", () => chatBox.classList.toggle("open"));
  closeBtn.addEventListener("click", () => chatBox.classList.remove("open"));

  function showError(message, inputElement) {
    chatError.textContent = message;
    chatError.style.display = "block";
    if (inputElement) inputElement.classList.add("invalid");
  }

  function clearErrors() {
    chatError.style.display = "none";
    chatContact.classList.remove("invalid");
    chatText.classList.remove("invalid");
  }

  function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.className = `msg ${sender === "user" ? "msg-user" : "msg-bot"}`;
    msgDiv.textContent = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  chatForm.addEventListener("submit", function (e) {
    e.preventDefault();
    clearErrors();

    const contactVal = chatContact.value.trim();
    const textVal = chatText.value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = contactVal.replace(/\D/g, "");
    const isValidPhone = phoneDigits.length >= 10 && phoneDigits.length <= 15;

    if (!contactVal) {
      showError("Ошибка: укажите телефон или Email для ответа.", chatContact);
      return;
    }
    if (!emailRegex.test(contactVal) && !isValidPhone) {
      showError("Ошибка: введите корректный Email или телефон (от 10 цифр).", chatContact);
      return;
    }

    if (!textVal) {
      showError("Ошибка: сообщение не может быть пустым.", chatText);
      return;
    }
    if (textVal.length < 3) {
      showError("Ошибка: сообщение слишком короткое (минимум 3 символа).", chatText);
      return;
    }

    addMessage(`${textVal} (Контакт: ${contactVal})`, "user");
    chatText.value = "";

    setTimeout(() => {
      addMessage("Спасибо! Ваше сообщение получено. Менеджер свяжется с вами в течение 5 минут.", "bot");
    }, 800);
  });
});
