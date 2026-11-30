const MIN_YEAR = 1900;
const CURRENT_YEAR = 2026;
const USD_TO_EURO = 0.91;
const EURO_TO_USD = 1.1;
const MIN_NUMBER = 1;
const MAX_NUMBER = 20;
const MIN_AGE = 14;
const AVERAGE_AGE = 17;
const OLD_AGE = 64;
const MAX_MULTIPLIER = 10;
const answer = prompt("Как вас зовут?");
const userName =
  answer === null || answer.trim() === "" ? "Гость" : answer.trim();
alert(`Привет, ${userName}!`); //Приветствие с пользователем, когда он заъодит на страницу.

let choice;
do {
  choice = prompt(`Мини-помощник
1 — Калькулятор возраста
2 — Конвертер валют
3 — Таблица умножения
4 — Проверка простого числа
0 — Выход`); //Меню, пользователь может выбрать, какая именно программа ему сейчас нужна.

  switch (choice) {
    case "1": {
      //Здесь мы узнаем возраст человека и определяем его.
      //13 ребёнок, 14 подросток, 17 подросток, 18 взрослый, 64 взрослый, 65 пенсионер

      const birthYear = prompt("Год вашего рождения?");
      if (birthYear === null) {
        break;
      }
      if (birthYear.trim() === "") {
        alert("Оставлять поле пустым нельзя!");
        break;
      }

      const year = Number(birthYear);
      if (Number.isNaN(year)) {
        alert("Введите число!");
        break;
      }
      if (year % 1 !== 0) {
        alert("Введите целое число!");
        break;
      }

      if (year < MIN_YEAR || year > CURRENT_YEAR) {
        alert(`Диапазон года должен быть от ${MIN_YEAR} до ${CURRENT_YEAR}`);
        break;
      }
      const userAge = CURRENT_YEAR - year;
      if (userAge < MIN_AGE) {
        alert(`Возраст: ${userAge}, ребёнок`);
      } else if (userAge <= AVERAGE_AGE) {
        alert(`Возраст: ${userAge}, подросток`);
      } else if (userAge <= OLD_AGE) {
        alert(`Возраст: ${userAge}, взрослый`);
      } else {
        alert(`Возраст: ${userAge}, пенсионер`);
      }
      break;
    }

    case "2": {
      //Здесь мы вычисляем курс валют по веддёной сумме, USD in EUR И EUR in USD.
      const currencyChoice = prompt("Введите валюту USD or EUR!");
      if (currencyChoice === null) {
        break;
      }
      if (currencyChoice !== "USD" && currencyChoice !== "EUR") {
        alert("Введите USD или EUR!");
        break;
      }
      const numberInput = prompt("Введите сумму!");
      if (numberInput === null) {
        break;
      }
      if (numberInput.trim() === "") {
        alert("Нельзя оставлять поле пустым!");
        break;
      }
      const number = Number(numberInput);
      if (Number.isNaN(number)) {
        alert("Сумму нужно вводить цифрами!");
        break;
      }
      if (number === 0) {
        alert("Сумма не может быть равна нулю!");
        break;
      }
      if (number < 0) {
        alert("Сумма не может быть отрицательной!");
        break;
      }
      switch (currencyChoice) {
        case "USD": {
          const result = number * USD_TO_EURO;
          alert(`${number} USD = ${result.toFixed(2)} EUR`);
          break;
        }

        case "EUR": {
          const result = number * EURO_TO_USD;
          alert(`${number} EUR = ${result.toFixed(2)} USD`);
          break;
        }
      }
      break;
    }

    case "3": {
      //Программа которая выдает таблицу умножения для того числа которое вводит пользователь.
      const numberChoice = prompt(
        `Введите число от ${MIN_NUMBER} до ${MAX_NUMBER}`,
      );

      if (numberChoice === null) {
        break;
      }

      if (numberChoice.trim() === "") {
        alert("Нельзя оставлять поле пустым!");
        break;
      }

      const number = Number(numberChoice);

      if (Number.isNaN(number)) {
        alert("Введите число!");
        break;
      }

      if (number % 1 !== 0) {
        alert("Введите целое число!");
        break;
      }

      if (number < MIN_NUMBER || number > MAX_NUMBER) {
        alert(`Число должно быть от ${MIN_NUMBER} до ${MAX_NUMBER}!`);
        break;
      }

      let result = "";

      for (let i = 1; i <= MAX_MULTIPLIER; i++) {
        result += `${number} x ${i} = ${number * i}`;

        if (i < MAX_MULTIPLIER) {
          result += "\n";
        }
      }

      alert(result);
      break;
    }

    case "4": {
      //Программа для проверки числа на простое и не простое.
      const inputNumber = prompt("Введите целое число!");
      if (inputNumber === null) {
        break;
      }
      if (inputNumber.trim() === "") {
        alert("Нельзя оставлять поле пустым!");
        break;
      }
      const number = Number(inputNumber);
      if (Number.isNaN(number)) {
        alert("Введите число!");
        break;
      }
      if (number % 1 !== 0) {
        alert("Введите целое число!");
        break;
      }
      if (number < 2) {
        alert(`Число ${number} не простое!`);
        break;
      }

      let isPrime = true;
      for (let i = 2; i < number; i++) {
        if (number % i === 0) {
          isPrime = false;
          break;
        }
      }
      if (isPrime) {
        alert(`Число ${number} простое!`);
      } else {
        alert(`Число ${number} не простое!`);
      }
      break;
    }

    case "0": //выход, ничего не показываем
    case null:
      break;

    default:
      alert("Выбран неверный пункт");
  }
} while (choice !== "0" && choice !== null);
alert(`Пока, ${userName}!`); //Прощание с пользователем.
