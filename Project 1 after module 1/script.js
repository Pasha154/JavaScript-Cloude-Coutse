const MIN_YEAR = 1900;
const CURRENT_YEAR = 2026;
const USD_TO_EURO = 1.1;
const EURO_TO_USD = 0.91;
const MIN_NUMBER = 1;
const MAX_NUMBER = 20;
const answer = prompt("Как вас зовут?");
let userName =
  answer === null || answer.trim() === "" ? "Гость" : answer.trim();
alert(`Привет, ${userName}!`);

let choice;
do {
  choice = prompt(`Мини-помощник
1 — Калькулятор возраста
2 — Конвертер валют
3 — Таблица умножения
4 — Проверка простого числа
0 — Выход`);

  switch (choice) {
    case "1": {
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
        alert("Диапазон года должен быть от 1900 до 2026");
        break;
      }
      const userAge = CURRENT_YEAR - year;
      if (userAge < 14) {
        alert(`Возраст: ${userAge}, ребёнок`);
      } else if (userAge <= 17) {
        alert(`Возраст: ${userAge}, подросток`);
      } else if (userAge <= 64) {
        alert(`Возраст: ${userAge}, взрослый`);
      } else {
        alert(`Возраст: ${userAge}, пенсионер`);
      }
      break;
    }

    case "2": {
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

      for (let i = 1; i <= 10; i++) {
        result += `${number} x ${i} = ${number * i}`;

        if (i < 10) {
          result += "\n";
        }
      }

      alert(result);
      break;
    }

    case "4": {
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
      alert("Введите допустимую валюту!");
  }
} while (choice !== "0" && choice !== null);
alert(`Пока, ${userName}!`);
