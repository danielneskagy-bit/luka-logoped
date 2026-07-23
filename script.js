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
});