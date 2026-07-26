// Замініть це посилання на справжню адресу відеоконференції.
const CONFERENCE_URL = "https://www.google.com/url?q=https://us05web.zoom.us/j/87468497989?pwd%3DJfqPxgC5wl9ULl1HeshfInKjzaAu4r.1&sa=D&source=calendar&usd=2&usg=AOvVaw0nQHSxxxC5YYEKSv3D1a5B";

document.addEventListener('DOMContentLoaded', function() {
  // Встановити поточний рік у футері
  const currentYearElement = document.getElementById('current-year');
  if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
  }
  
  // Налаштувати посилання конференції
  const joinButton = document.getElementById('join-conference-btn');
  if (joinButton) {
    joinButton.href = CONFERENCE_URL;
  }
  
  // Додати функціональність для кнопки "Поставити вподобайку"
  const likeButton = document.getElementById('like-button');
  if (likeButton) {
    likeButton.addEventListener('click', function() {
      // Додати анімацію вподобайки
      this.innerHTML = '❤️';
      this.style.backgroundColor = '#ff6b6b';
      this.style.transform = 'scale(1.1)';
      
      // Повернути звичайний вигляд через 1 секунду
      setTimeout(() => {
        this.innerHTML = 'Поставити вподобайку';
        this.style.backgroundColor = '#ffe066';
        this.style.transform = 'scale(1)';
      }, 1000);
    });
  }
  
  // Додати функціональність для кнопки "Перенести заняття"
  const rescheduleButton = document.getElementById('reschedule-button');
  const rescheduleModal = document.getElementById('reschedule-modal');
  const rescheduleDate = document.getElementById('reschedule-date');
  const rescheduleTime = document.getElementById('reschedule-time');
  const rescheduleConfirm = document.getElementById('reschedule-confirm');
  const rescheduleCancel = document.getElementById('reschedule-cancel');

  if (rescheduleButton && rescheduleModal) {
    rescheduleButton.addEventListener('click', function() {
      const now = new Date();
      const y = now.getFullYear();
      const m = String(now.getMonth() + 1).padStart(2, '0');
      const d = String(now.getDate() + 1).padStart(2, '0');
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      rescheduleDate.value = y + '-' + m + '-' + d;
      rescheduleTime.value = hh + ':' + mm;
      rescheduleModal.hidden = false;
      rescheduleDate.focus();
    });
  }

  if (rescheduleCancel) {
    rescheduleCancel.addEventListener('click', function() {
      rescheduleModal.hidden = true;
    });
  }

  if (rescheduleConfirm) {
    rescheduleConfirm.addEventListener('click', function() {
      const dateVal = rescheduleDate.value;
      const timeVal = rescheduleTime.value;
      if (dateVal && timeVal) {
        alert('Заняття перенесено на ' + dateVal + ' о ' + timeVal);
      }
      rescheduleModal.hidden = true;
    });
  }

  if (rescheduleModal) {
    rescheduleModal.addEventListener('click', function(e) {
      if (e.target === rescheduleModal) {
        rescheduleModal.hidden = true;
      }
    });
  }
});
