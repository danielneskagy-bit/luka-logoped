// Статичний мокап: завантаження -> введення 4 цифр -> зелена позначка
document.addEventListener('DOMContentLoaded', function () {
  var LOADER_DURATION = 2200;

  var loader = document.getElementById('loader');
  var codeStep = document.getElementById('code-step');
  var successStep = document.getElementById('success-step');
  var digits = Array.prototype.slice.call(document.querySelectorAll('.code-digit'));

  // 1. Показати анімацію завантаження, потім поле для 4 цифр
  setTimeout(function () {
    loader.classList.add('is-hidden');
    setTimeout(function () {
      loader.hidden = true;
      codeStep.hidden = false;
      digits[0].focus();
    }, 450);
  }, LOADER_DURATION);

  function isComplete() {
    return digits.every(function (input) {
      return input.value.length === 1;
    });
  }

  function showSuccess() {
    codeStep.hidden = true;
    successStep.hidden = false;
  }

  function checkComplete() {
    if (isComplete()) {
      setTimeout(showSuccess, 350);
    }
  }

  function fillDigits(startIndex, text) {
    var numbers = text.replace(/\D/g, '').split('');
    for (var i = 0; i < numbers.length && startIndex + i < digits.length; i++) {
      digits[startIndex + i].value = numbers[i];
    }
    digits.forEach(function (input) {
      input.classList.toggle('is-filled', input.value.length === 1);
    });
    var nextEmpty = digits.findIndex(function (input) {
      return input.value.length === 0;
    });
    if (nextEmpty !== -1) {
      digits[nextEmpty].focus();
    } else {
      digits[digits.length - 1].focus();
    }
    checkComplete();
  }

  digits.forEach(function (input, index) {
    input.addEventListener('input', function () {
      var value = input.value.replace(/\D/g, '');
      input.value = value.slice(-1);
      input.classList.toggle('is-filled', input.value.length === 1);

      if (input.value && index < digits.length - 1) {
        digits[index + 1].focus();
      }
      checkComplete();
    });

    input.addEventListener('keydown', function (event) {
      if (/^[0-9]$/.test(event.key)) {
        // Перезаписувати вже введену цифру без потреби виділяти її
        input.value = event.key;
        input.classList.add('is-filled');
        event.preventDefault();
        if (index < digits.length - 1) {
          digits[index + 1].focus();
        }
        checkComplete();
        return;
      }

      if (event.key === 'Backspace' && !input.value && index > 0) {
        digits[index - 1].focus();
        digits[index - 1].value = '';
        digits[index - 1].classList.remove('is-filled');
        event.preventDefault();
      } else if (event.key === 'ArrowLeft' && index > 0) {
        digits[index - 1].focus();
        event.preventDefault();
      } else if (event.key === 'ArrowRight' && index < digits.length - 1) {
        digits[index + 1].focus();
        event.preventDefault();
      }
    });

    input.addEventListener('focus', function () {
      input.select();
    });

    input.addEventListener('paste', function (event) {
      event.preventDefault();
      var text = (event.clipboardData || window.clipboardData).getData('text');
      fillDigits(index, text);
    });
  });
});
