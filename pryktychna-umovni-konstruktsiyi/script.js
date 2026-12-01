function readNumber(message) {
const value = prompt(message);
if (value === null) return { cancelled: true };
if (value.trim() === "") return { error: true };
const number = Number(value);
if (Number.isNaN(number)) return { error: true };
return { number };
}

function task1() {
const result = readNumber("Введіть ціле число:");
if (result.cancelled) return console.log("Введення скасовано");
if (result.error || !Number.isInteger(result.number)) {
return console.log("Потрібно ввести ціле число");
}
console.log(Число ${result.number} ${result.number % 2 === 0 ? "парне" : "непарне"});
}

function task2() {
const result = readNumber("Введіть число:");
if (result.cancelled) return console.log("Введення скасовано");
if (result.error) return console.log("Потрібно ввести число");

if (result.number > 0) console.log(Число ${result.number} додатне);
else if (result.number < 0) console.log(Число ${result.number} від'ємне);
else console.log("Це нуль");
}

function task3() {
const first = readNumber("Введіть перше число:");
if (first.cancelled) return console.log("Введення скасовано");
if (first.error) return console.log("Потрібно ввести число");

const second = readNumber("Введіть друге число:");
if (second.cancelled) return console.log("Введення скасовано");
if (second.error) return console.log("Потрібно ввести число");

if (first.number > second.number) console.log(Більше число: ${first.number});
else if (second.number > first.number) console.log(Більше число: ${second.number});
else console.log("Числа рівні");
}

function task4() {
const result = readNumber("Введіть оцінку від 1 до 12:");
if (result.cancelled) return console.log("Введення скасовано");

const score = result.number;

if (result.error  !Number.isInteger(score)  score < 1 || score > 12) {
console.log("Оцінка має бути цілим числом від 1 до 12");
} else if (score <= 3) {
console.log("Початковий рівень");
} else if (score <= 6) {
console.log("Середній рівень");
} else if (score <= 9) {
console.log("Достатній рівень");
} else {
console.log("Високий рівень");
}
}

function task5() {
const result = readNumber("Введіть номер місяця (1–12):");
if (result.cancelled) return console.log("Введення скасовано");

const month = result.number;

if (result.errorисло");
}
console.log(Число ${remonth < 1 || month > 12) {
console.log("Такого місяця немає");
} else if (month === 12  month === 1  month === 2) {
console.log("Зима");
} else if (month >= 3 && month <= 5) {
console.log("Весна");
} else if (month >= 6 && month <= 8) {
console.log("Літо");
} else {
console.log("Осінь");
}
}

function task6() {
const result = readNumber("Введіть температуру повітря:");
if (result.cancelled) return console.log("Введення скасовано");

const t = result.number;

if (result.error) console.log("Потрібно ввести число");
else if (t < -10) console.log("Дуже холодно, краще залишитися вдома");
else if (t >= -10 && t <= 0) console.log("Зимова куртка, шапка й рукавиці");
else if (t > 0 && t <= 10) console.log("Демісезонна куртка");
else if (t > 10 && t <= 20) console.log("Светр або вітровка");
else console.log("Футболка");
}

function task7() {
const result = readNumber("Введіть рік:");
if (result.cancelled) return console.log("Введення скасовано");

const year = result.number;

if (result.error ${result.number} від'ємне);
elyear <= 0) {
return console.log("Потрібно ввести правильний рік");
}

const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

console.log(isLeap ? ${year} — високосний рік : ${year} — звичайний рік);
}

function task8() {
const result = readNumber("Введіть вік:");
if (result.cancelled) return console.log("Введення скасовано");

const age = result.number;

if (result.error  !Number.isInteger(age)  age < 0) {
return console.log("Введіть коректний вік");
}

const isWeekend = confirm("Сьогодні вихідний?");
const isStudent = confirm("Ви студент?");

const basePrice = isWeekend ? 200 : 150;
let price;

if (age < 6) price = 0;
else if ((age >= 6 && age <= 17) || age >= 60) price = basePrice * 0.7;
else if (isStudent) price = basePrice * 0.8;
else price = basePrice;

console.
log(Ціна квитка: ${price} грн);
}

function task9() {
const correctLogin = "student";
const correctPassword = "js2026";

const loginInput = prompt("Введіть логін:");
if (loginInput === null) return console.log("Вхід скасовано");

const login = loginInput.trim().toLowerCase();

if (login === "") return console.log("Логін не може бути порожнім");
if (login !== correctLogin) return console.log("Користувача не знайдено");

const password = prompt("Введіть пароль:");
if (password === null) return console.log("Вхід скасовано");

if (password === correctPassword) console.log("Вітаємо, student!");
else console.log("Неправильний пароль");
}

function task10() {
const a = readNumber("Введіть першу сторону:");
if (a.cancelled) return console.log("Введення скасовано");

const b = readNumber("Введіть другу сторону:");
if (b.cancelled) return console.log("Введення скасовано");

const c = readNumber("Введіть третю сторону:");
if (c.cancelled) return console.log("Введення скасовано");

if (a.errorog(Більше числоc.error  a.number <= 0  b.number <= 0 || c.number <= 0) {
return console.log("Сторони мають бути додатними числами");
}

const x = a.number;
const y = b.number;
const z = c.number;

if (x + y <= z  x + z <= y  y + z <= x) {
return console.log("Трикутник з такими сторонами не існує");
}

let kind;

if (x === y && y === z) kind = "Рівносторонній трикутник";
else if (x === y  x === z  y === z) kind = "Рівнобедрений трикутник";
else kind = "Різносторонній трикутник";

const sides = [x, y, z].sort((m, n) => m - n);
const isRight = Math.abs(sides[0]  2 + sides[1]  2 - sides[2] ** 2) < 1e-10;

console.log(isRight ? ${kind}, прямокутний : kind);
}

function task11() {
const countResult = readNumber("Введіть кількість товарів:");
if (countResult.cancelled) return console.log("Введення скасовано");

const sumResult = readNumber("Введіть суму замовлення:");
if (sumResult.cancelled) return console.log("Введення скасовано");

const n = countResult.number;
const sum = sumResult.number;

if (countResult.error  !Number.isInteger(n)  n < 0  sumResult.error  sum < 0) {
return console.log("Введіть коректні значення");
}

const lastTwo = n % 100;
const lastOne = n % 10;
let word;

if (lastOne === 1 && lastTwo !== 11) word = "товар";
else if (lastOne >= 2 && lastOne <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) word = "товари";
else word = "товарів";

console.log(У кошику ${n} ${word}. Доставка: ${sum >= 1000 ? "безкоштовна" : "80 грн"});
}

function task12() {
const age = 75;

if (age >= 18 && age <= 60) {
console.log("Робочий вік");
}

let role = "user";

if (role === "admin") {
console.log("Панель адміністратора");
}

const count = 0;

if (count >= 0) {
console.log(На складі: ${count});
} else {
console.log("Кількість не вказано");
}

const isAdmin = false;

if (isAdmin) {
console.log("Доступ дозволено");
console.log("Усі записи видалено");
}

const score = 95;

if (score >= 90) console.log("Відмінно");
else if (score >= 75) console.log("Добре");
else if (score >= 60) console.log("Задовільно");
else console.log("Незадовільно");

const answer = Number(prompt("Скільки буде 2 + 3?"));

if (answer === 5) console.log("Правильно!");
else console.log("Неправильно");
}

function task13() {
const age = 20;
const hasTicket = true;

const a1 = !(age >= 18 && hasTicket);
const a2 = age < 18 || !hasTicket;

console.log("а)", a1, a2);

const isWeekend = false;
const isHoliday = false;

const b1 = !(isWeekend || isHoliday);
const b2 = !isWeekend && !isHoliday;

console.log("б)", b1, b2);

const x = 5;

const c1 = !(x > 0 && x < 10);
const c2 = x <= 0 || x >= 10;

console.log("в)", c1, c2);

const user = {
age: 20,
balance: 1500,
isBlocked: false
};

const price = 1000;

const isAdult = user.age >= 18;
const canAfford = user.balance >= price;
const isActive = !user.isBlocked;

if (isAdult && canAfford && isActive) {
console.log("Можна купити");
} else {
console.log("Покупку не дозволено");
}
}

function task14() {
const weightResult = readNumber("Введіть вагу в кг:");
if (weightResult.cancelled) return console.log("Введення скасовано");
}