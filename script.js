// Замініть це посилання на справжню адресу відеоконференції.
const CONFERENCE_URL = "https://example.com/conference-placeholder";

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
});