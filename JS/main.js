
//Мінімум
/* Запитай у користувача його вік і визначи, ким він є: дитиною (0-11), підлітком (12-17), дорослим (18_59)
або пенсіонером (60 ...), передбач можливість введення невірних даних.*/

let input = prompt("Введіть cвій вік:");
let userAge = Number(input);

if (userAge < 0) {
  alert(`Введіть число більше 0`);
} else if (input.trim() === "" || Number.isNaN(userAge)) {
  alert(`Введіть число!!!`);
} else if (userAge >= 0 && userAge < 12) {
  alert(`Ви дитина!`);
} else if (userAge >= 12 && userAge <= 17) {
  alert(`Ви підліток!`);
} else if (userAge >= 18 && userAge <= 59) {
  alert(`Ви доросла людина!`);
} else if (userAge >= 60) {
  alert(`Ви пенсіонер!`);
}

//Запитай у користувача число від 0 до 9 і виведи йому спецсимвол, який розташований на цій клавіші (1 !, 2 @, 3 # і т. д).

let userNumber = Number(prompt("Введіть число від 0 до 9: "));

switch (userNumber) {
  case 0:
    alert(')');
    break;
  case 1:
    alert('!');
    break;
  case 2:
    alert('@');
    break;
  case 3:
    alert('#');
    break;
  case 4:
    alert('$');
    break;
  case 5:
    alert('%');
    break;
  case 6:
    alert('^');
    break;
  case 7:
    alert('&');
    break;
  case 8:
    alert('*');
    break;
  case 9:
    alert('(');
    break;
  default:
    alert('Введіть корректне значення');
}

//Підрахуй суму всіх чисел в заданому користувачем діапазоні.

let InputNumberStart = prompt("Введіть початок діапазону:");
let InputNumberFinish = prompt("Введіть кінець діапазону:");
let UserNumberStart = Number(InputNumberStart);
let UserNumberFinish = Number(InputNumberFinish);
let i = InputNumberStart;
let SumUserNumber = 0;

if (
  InputNumberStart.trim() === "" ||
  Number.isNaN(UserNumberStart) ||
  InputNumberFinish.trim() === "" ||
  Number.isNaN(UserNumberFinish)
) {
  alert("Введіть число!!!");
} else {
  let i = UserNumberStart;
  let sum = 0;
  while (i <= UserNumberFinish) {
    sum += i;
    i++;
  }
  alert(`Cума чисел ${sum}`);
}
//Запитай у користувача 2 числа і знайди найбільший спільний дільник.

let input_num1 = prompt("Введіть перше число:");
let input_num2 = prompt("Введіть друге число:");

let user_num1 = Number(input_num1);
let user_num2 = Number(input_num2);

if (
  input_num1 === null ||
  input_num2 === null ||
  input_num1.trim() === "" ||
  input_num2.trim() === "" ||
  Number.isNaN(input_num1) ||
  Number.isNaN(input_num2)
) {
  alert("Введіть коректні числа!");
} else {
  user_num1 = Math.abs(user_num1);
  user_num2 = Math.abs(user_num2);

  while (user_num2 !== 0) {
    let greatest_common_divisor = user_num2;
    user_num2 = user_num1 % user_num2;
    user_num1 = greatest_common_divisor;
  }

  alert(`Найбільший спільний дільник  ${user_num1}`);
}

//Запитай у користувача число і виведи всі дільники цього числа.

let InputUserNumber = +prompt("Введіть число:");

for (let i = 1; i <= InputUserNumber; i++) {
  let res = InputUserNumber % i;
  if (res == 0) {
    alert(`${i}`);
  }
}


//Норма
//Запитай у користувача п’ятирозрядне число і визначи, чи є воно паліндромом.
let UserNumberPol = +prompt("Введіть 5-ти значне число");


if (UserNumberPol < 10000 || UserNumberPol > 99999 || Number.isNaN(UserNumberPol)) {
  alert("Введіть коректне п’ятирозрядне число");
} else {
  n1 = Math.floor(UserNumberPol / 10000);
  n2 = Math.floor((UserNumberPol % 10000) / 1000);
  n4 = Math.floor((UserNumberPol % 100) / 10);
  n5 = Math.floor(UserNumberPol % 10);

  if (n1 === n5 && n2 === n4) {
    alert("Це паліндром!!")
  } else {
    alert("Це  не паліндром!!")
  }
}

/*Запитай у користувача суму покупки і виведи суму до оплати зі знижкою:
від 200 до 300 - знижка буде 3%; 
від 300 до 500 - 5%;
від 500 і вище - 7%.
*/

let purchase_amount = +prompt('Введіть сумму покупки');

let discount3 = purchase_amount - (purchase_amount / 100 * 3);
let discount5 = purchase_amount - (purchase_amount / 100 * 5);
let discount7 = purchase_amount - (purchase_amount / 100 * 7);

if (purchase_amount >= 200 && purchase_amount < 300) {
  alert(`Вартість Вашої покупки з урахуванням 3% знижки становить: ${discount3}`);
} else if (purchase_amount >= 300 && purchase_amount < 500) {
  alert(`Вартість Вашої покупки з урахуванням 5% знижки становить: ${discount5}`);
} else if (purchase_amount >= 500) {
  alert(`Вартість Вашої покупки з урахуванням 7% знижки становить: ${discount7}`);
} else {
  alert(`Знижку не передбачено!`);
}



/*Запитай у користувача 10 чисел і порахуй, скільки він ввів додатніх, від’ємних і нулів. При цьому також порахуй, 
скільки з них парних і непарних. Виведи статистику на екран. Враховуй, що достатньо однієї змінної 
(не 10) для введення чисел користувачем. */

let inputNumberUser = prompt("Введіть від 1 до 10 чисел через пробіл:");

let numbers = inputNumberUser.split(" ");

let positive = 0;
let negative = 0;
let zeros = 0;
let even = 0;
let odd = 0;

if (numbers.length <= 1 || numbers.length >= 10) {
  alert("Введіть від 1 до 10 чисел!");
} else {
  for (let i = 0; i < numbers.length; i++) {
    let num = +numbers[i];

    if (Number.isNaN(num)) {
      alert("Є некоректне значення!");
      break;
    }

    if (num > 0) {
      positive++;
    } else if (num < 0) {
      negative++;
    } else {
      zeros++;
    }

    if (num % 2 === 0) {
      even++;
    } else {
      odd++;
    }
  }

  alert(`
Додатні: ${positive}
Від’ємні: ${negative}
Нулі: ${zeros}
Парні: ${even}
Непарні: ${odd}
`);
}

/* Зацикли відображення днів тижня таким чином: «День тижня. Хочеш побачити наступний день? » 
 і так до тих пір, поки користувач натискає OK. */

let days = [
  "Понеділок",
  "Вівторок",
  "Середа",
  "Четвер",
  "П’ятниця",
  "Субота",
  "Неділя"
];

let k = 0;

while (confirm(`${days[k]}.\nХочеш побачити наступний день?`)) {
  k++;

  if (k === days.length) {
    k = 0;
  }
}

/*Гра «Вгадай число». Запропонуй користувачеві загадати число від 0 до 100 і відгадай його наступним способом: 
кожну ітерацію циклу діли діапазон чисел навпіл, записуй результат в N і питай у користувача 
«Ваше число> N, <N або == N?». Залежно від того що вказав користувач, зменшуй діапазон. 
Початковий діапазон від 0 до 100, поділи навпіл і отримай 50. Якщо користувач вказав, 
що його число> 50, то зміни діапазон на від 50 до 100. 
І так до тих пір, поки користувач не вибере == N 
(буде корисним почитати про алгоритм: "бінарний пошук").*/

alert('Загадайте число від 0 до 100')

let min = 0;
let max = 100;
let numberBinarSearch;

while (true) {

  let N = Math.floor((max + min) / 2);
  numberBinarSearch = prompt(`Ваше число > ${N}, < ${N} або == ${N}?`);

  if (numberBinarSearch === '==') {
    alert(`Я вгадав! Це ${N}`);
    break;
  } else if (numberBinarSearch === '>') {
    min = N + 1;
  } else if (numberBinarSearch === '<') {
    max = N - 1;
  } else {
    alert('Некоректне введення');
  }
}

/* Виведи таблицю множення для всіх чисел від 2 до 9.
 Кожне число необхідно помножити на числа від 1 до 10.*/

for (let i = 2; i <= 9; i++) {

  for (let j = 1; j <= 10; j++) {
    let res = i * j;
    console.log(`${i} * ${j} = ${res}`);
  }

}

//Запитай дату (день, місяць, рік) і виведи наступну за нею дату. Враховуй можливість переходу на наступний місяць, рік, а також високосний рік.

let day = +prompt("Введіть день:");
let month = +prompt("Введіть місяць:");
let year = +prompt("Введіть рік:");

let date = new Date(year, month - 1, day);

date.setDate(date.getDate() + 1);

alert(`Наступна дата: ${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`);



