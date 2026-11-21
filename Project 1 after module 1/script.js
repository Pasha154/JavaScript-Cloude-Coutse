const MIN_YEAR = 1900;
const CURRENT_YEAR = 2026;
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
    case "1":{
      //13 ребёнок, 14 подросток, 17 подросток, 18 взрослый, 64 взрослый, 65 пенсионер
      
      const birthYear =(prompt("Год вашего рождения?"));
      if(birthYear === null){
        break;
      }
      if( birthYear.trim() === ""){
        alert("Оставлять поле пустым нельзя!");
        break;
      }

      const year = Number(birthYear);
      if(Number.isNaN(year)){
        alert("Введите число!");
        break;
      }
      if(year % 1 !== 0){
        alert("Введите целое число!");
        break;
      }

      if(year < MIN_YEAR || year > CURRENT_YEAR){
        alert("Диапазон года должен быть от 1900 до 2026");
        break;
      }
      const userAge = CURRENT_YEAR - year ;
       if(userAge < 14){
        alert(`Возраст: ${userAge}, ребёнок`);
      }else if(userAge <= 17){
        alert(`Возраст: ${userAge}, подросток`);
      }else if(userAge <= 64){
        alert(`Возраст: ${userAge}, взрослый`);
      }else{
        alert(`Возраст: ${userAge}, пенсионер`);
      }
      break;
    }

    case "2":
      alert("Конвертер валют");
      break;

    case "3":
      alert("Таблица умножения");
      break;

    case "4":
      alert("Проверка простого числа");
      break;

    case "0": //выход, ничего не показываем
    case null:
      break;

    default:
      alert("Выбран неверный пункт");
  }
} while (choice !== "0" && choice !== null);
alert(`Пока, ${userName}!`);
