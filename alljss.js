// ==============================================================================
// УСЛОВИЯ
// ==============================================================================

// Операторы больше и меньше
if (test > 10) console.log('+++'); else console.log('---');
if (test < 10) console.log('+++'); else console.log('---');
if (test >= 10) console.log('+++'); else console.log('---');
if (test <= 10) console.log('+++'); else console.log('---');

// Проверка на равенство и неравенство
if (test == 10) console.log('+++'); else console.log('---');
if (test != 10) console.log('+++'); else console.log('---');

// Сравнение переменных
if (test1 > test2) {
	console.log('test1 больше test2');
} else if (test2 > test1) {
	console.log('test2 больше test1');
} else {
	console.log('равны');
}

if (test1 == test2) console.log('равны'); else console.log('не равны');

// Равенство строк
let test1 = 'abc', test2 = 'abc';
if (test1 == test2) console.log('+++'); else console.log('---');

// Равенство строк и чисел
let test1 = '123', test2 = 123;
if (test1 == test2) console.log('+++'); else console.log('---');

// Равенство по значению и типу
'3' == '3';   // +++
'3' === '3';  // +++
3 == '3';     // +++
3 === '3';    // ---
3 === 3;      // +++

// Неравенство по значению и типу
'3' != '3';   // ---
'3' !== '3';  // ---
3 != '3';     // ---
3 !== '3';    // +++
3 !== 2;      // +++

// Логическое И (&&)
if (num > 0 && num < 5) console.log('+++');
if (num >= 10 && num <= 20) console.log('+++');
if (num1 <= 1 && num2 >= 3) console.log('+++');

// Логическое ИЛИ (||)
num1 = -10, num2 = -10; (num1 >= 0 || num2 >= 0); // ---
num1 = 0,   num2 = 0;   (num1 >= 0 || num2 >= 0); // +++
num1 = 0,   num2 = 5;   (num1 >= 0 || num2 >= 0); // +++
num1 = 5,   num2 = 5;   (num1 >= 0 || num2 >= 0); // +++
num1 = -5,  num2 = 15;  (num1 >= 0 || num2 >= 0); // +++
num = 1; (num == 0 || num == 1); // +++
num = 2; (num == 0 || num == 1); // ---
num = 2; (num == 0 || num == 1 || num == 2); // +++

// Группировка условий и инверсия
if ((num > 5 && num < 10) || num == 20) console.log('+++');
if (num > 5 || (num > 0 && num < 3)) console.log('+++');
if (num == 9 || (num > 10 && num < 20) || (num > 20 && num < 30)) console.log('+++');
if (!(num1 >= 0 || num2 <= 10)) console.log('+++');

// Булевы значения и сокращенная форма
if (test === true) console.log('+++');
if (test === false) console.log('+++');

if (test) console.log('+++'); else console.log('---');
if (!test) console.log('+++'); else console.log('---');

// Сложные условия в сокращенной форме
if (test1 && test2) console.log('+++');
if (test1 && !test2) console.log('+++');
if (!test1 && !test2) console.log('+++');
if (test1 && test2) console.log('+++');
if (test1 && test2 && test3) console.log('+++');
if (test1 || test2 && test3) console.log('+++');
if (test1 || !test2 && !test3) console.log('+++');

// else if
let day = 15;
if (day <= 10) {
	console.log('1 декада');
} else if (day <= 20) {
	console.log('2 декада');
} else {
	console.log('3 декада');
}

let day = 35;
if (day >= 1 && day <= 10) {
	console.log('1 декада');
} else if (day >= 11 && day <= 20) {
	console.log('2 декада');
} else if (day >= 21 && day <= 31) {
	console.log('3 декада');
} else {
	console.log('ошибка');
}

// Вложенные if-else
let num = 45;
if (num >= 10 && num <= 99) {
	let digits = String(num);
	let sum = Number(digits[0]) + Number(digits[1]);
	if (sum <= 9) console.log('сумма однозначна'); else console.log('сумма двухзначна');
}

// switch-case
let lang = 'ru';
switch (lang) {
	case 'ru': console.log('rus'); break;
	case 'en': console.log('eng'); break;
	case 'de': console.log('deu'); break;
	default: console.log('language not supported'); break;
}

// Тернарный оператор
let num = 1;
let res = num >= 0 ? '1' : '2';

// Логические операции
let a = 2 * (3 - 1), b = 6 - 2; console.log(a == b);
let a = 5 * (7 - 4), b = 1 + 2 + 7; console.log(a > b);
let a = 2 ** 4, b = 4 ** 2; console.log(a != b);

// confirm
let isAdult = confirm('Вам уже есть 18 лет?');
if (isAdult) alert('Доступ разрешен'); else alert('Доступ запрещен');

// Исправление области видимости
let age = 17, adult;
if (age >= 18) adult = true; else adult = false;
console.log(adult);

let age = 17, res;
if (age >= 18) {
	if (age <= 23) res = 'от 18 до 23'; else res = 'больше 23';
} else {
	res = 'меньше 18';
}
console.log(res);

// Проверка частей часа
let min = 25;
if (min >= 0 && min <= 19) {
	console.log('1 треть');
} else if (min >= 20 && min <= 39) {
	console.log('2 треть');
} else if (min >= 40 && min <= 59) {
	console.log('3 треть');
}

// Проверка длины строк и массивов
let arr = [1, 2, 3];
if (arr.length === 3) console.log(arr[0] + arr[1] + arr[2]);

// Проверка символов строки
let str = 'apple';
if (str[0] === 'a') console.log('+++');
if (str[str.length - 1] === 'x') console.log('+++');
if (str[0] === 'a' || str[0] === 'b') console.log('+++');

// Проверка цифр числа
let num = 120, str = String(num);
if (str[str.length - 1] === '0') console.log('+++');

let num = 48, last = String(num).slice(-1);
if (last === '0' || last === '2' || last === '4' || last === '6' || last === '8') {
	console.log('четное');
} else {
	console.log('нечетное');
}

// Остаток от деления
if (num % 2 === 0) console.log('четное'); else console.log('нечетное');
if (num % 3 === 0) console.log('делится на 3'); else console.log('не делится');

// Исправление ошибок
let num1 = '1', num2 = '2';
if (Number(num1) + Number(num2) === 3) console.log('+++'); else console.log('---');

let num = 123;
if (String(num)[0] === '1') console.log('+++'); else console.log('---');

let num = 12;
if (String(num).length === 2) console.log('+++'); else console.log('---');

let num = '123033';
let sum1 = Number(num[0]) + Number(num[1]) + Number(num[2]);
let sum2 = Number(num[3]) + Number(num[4]) + Number(num[5]);
if (sum1 == sum2) console.log('суммы равны'); else console.log('не равны');

// Практика
let month = 5;
if (month === 12 || month === 1 || month === 2) console.log('зима');
else if (month >= 3 && month <= 5) console.log('весна');
else if (month >= 6 && month <= 8) console.log('лето');
else if (month >= 9 && month <= 11) console.log('осень');

let str = 'abcde';
if (str[0] === 'a') console.log('+++');

let num = 12345, first = String(num)[0];
if (first === '1' || first === '2' || first === '3') console.log('+++');

let num = 357, s = String(num);
console.log(Number(s[0]) + Number(s[1]) + Number(s[2]));

let num = 123321, s = String(num);
if (Number(s[0]) + Number(s[1]) + Number(s[2]) === Number(s[3]) + Number(s[4]) + Number(s[5])) {
	console.log('суммы равны');
} else {
	console.log('суммы не равны');
}


// ==============================================================================
// ЦИКЛЫ
// ==============================================================================

// for-of
let arr = [1, 2, 3, 4, 5];
for (let elem of arr) {
	console.log(elem);
}

// for-in
let obj = {x: 1, y: 2, z: 3};
for (let key in obj) console.log(key);
for (let key in obj) console.log(obj[key]);

// while
let i = 1;
while (i <= 100) { console.log(i); i++; }

let i = 11;
while (i <= 33) { console.log(i); i++; }

let num = 100, count = 0;
while (num >= 10) { num /= 2; count++; }
console.log(num, count);

let num = 1, count = 0;
while (num <= 1000) { num *= 3; count++; }
console.log(num, count);

// for
for (let i = 1; i <= 100; i++) console.log(i);
for (let i = 11; i <= 33; i++) console.log(i);
for (let i = 0; i <= 100; i += 2) console.log(i);
for (let i = 1; i <= 99; i += 2) console.log(i);
for (let i = 100; i >= 0; i--) console.log(i);

// for для массивов
let arr = ['a', 'b', 'c', 'd', 'e'];
for (let i = 0; i < arr.length; i++) console.log(arr[i]);
for (let i = 1; i < arr.length - 1; i++) console.log(arr[i]);
for (let i = arr.length - 1; i >= 0; i--) console.log(arr[i]);

// Условия в циклах
let arr = [1, 2, 3, 4, 5];
for (let elem of arr) if (elem % 2 === 0) console.log(elem);
for (let elem of arr) if (elem > 0 && elem < 10) console.log(elem);

// Накопление суммы
let sum = 0;
for (let i = 1; i <= 100; i++) sum += i;
console.log(sum);

let sum = 0;
for (let i = 2; i <= 100; i += 2) sum += i;
console.log(sum);

let sum = 0;
for (let i = 1; i <= 99; i += 2) sum += i;
console.log(sum);

let arr = [1, 2, 3, 4, 5], sum = 0;
for (let elem of arr) sum += elem;
console.log(sum);

let arr = [1, 2, 3, 4, 5], sum = 0;
for (let elem of arr) if (elem % 2 === 0) sum += elem;
console.log(sum);

let arr = [1, 2, 3, 4, 5], sum = 0;
for (let elem of arr) sum += elem ** 2;
console.log(sum);

let arr = [1, 2, 3, 4, 5], sum = 0;
for (let elem of arr) sum += elem;
console.log(sum / arr.length);

// Формирование строк
let str = '';
for (let i = 0; i <= 9; i++) str += i;
console.log(str);

let str = '';
for (let i = 1; i <= 9; i++) str += i;
console.log(str);

let str = '';
for (let i = 9; i >= 1; i--) str += i;
console.log(str);

let str = '-';
for (let i = 1; i <= 9; i++) str += i + '-';
console.log(str);

// Цифры числа
let num = 12345;
for (let digit of String(num)) console.log(digit);

let num = 12345, sum = 0;
for (let d of String(num)) sum += Number(d);
console.log(sum);

let num = 12345, prod = 1;
for (let d of String(num)) prod *= Number(d);
console.log(prod);

let num = 12345, str = String(num);
for (let i = str.length - 1; i >= 0; i--) console.log(str[i]);

// break и continue
let arr = [1, 2, 0, 4, 5];
for (let elem of arr) {
	if (elem === 0) { console.log('найден ноль'); break; }
}

let arr = [1, 2, 3, -4, 5], sum = 0;
for (let elem of arr) {
	if (elem < 0) break;
	sum += elem;
}
console.log(sum);

let arr = [1, 2, 3, 4, 3, 5];
for (let i = 0; i < arr.length; i++) {
	if (arr[i] === 3) { console.log(i); break; }
}

let sum = 0, count = 0;
for (let i = 1; ; i++) {
	sum += i;
	count++;
	if (sum > 100) break;
}
console.log(count);

// Вложенные циклы
for (let i = 1; i <= 9; i++) {
	for (let j = 1; j <= 9; j++) {
		console.log(`${i} * ${j} = ${i * j}`);
	}
}

// Заполнение и изменение массивов
let arr = [];
for (let i = 1; i <= 10; i++) arr.push(i);

let arr = [];
for (let i = 1; i <= 10; i++) arr.push('x');

let arr = [];
for (let i = 1; i <= 10; i++) if (i % 2 !== 0) arr.push(i);

let arr = [1, 2, 3, 4, 5];
for (let i = 0; i < arr.length; i++) arr[i] **= 2;

let arr = [1, 2, 3, 4, 5];
for (let i = 0; i < arr.length; i++) arr[i] -= 1;

let arr = [1, 2, 3, 4, 5];
for (let i = 0; i < arr.length; i++) arr[i] += 10;

// Заполнение и изменение объектов
let keys = ['a', 'b', 'c', 'd', 'e'], vals = [1, 2, 3, 4, 5], obj = {};
for (let i = 0; i < keys.length; i++) obj[keys[i]] = vals[i];

let obj = {x: 1, y: 2, z: 3};
for (let key in obj) obj[key] **= 2;
for (let key in obj) obj[key] += 1;

// Работа с флагами
let arr = ['a', 'b', 'c', 'd', 'e'], flag = false;
for (let elem of arr) {
	if (elem === 'c') { flag = true; break; }
}
console.log(flag ? '+++' : '---');

let num = 31, isPrime = true;
for (let i = 2; i < num; i++) {
	if (num % i === 0) { isPrime = false; break; }
}
console.log(isPrime ? 'простое' : 'составное');

// Исправление ошибок в циклах
for (let i = 0; i <= 10; i++) console.log(i);
for (let i = 10; i >= 0; i--) console.log(i);
let i = 0; while (i <= 10) { console.log(i); i++; }

let res = 0; for (let i = 1; i <= 10; i++) res += i;
let res = 1; for (let i = 1; i <= 10; i++) res *= i;

let arr = ['1', '2', '3', '4', '5'], sum = 0;
for (let elem of arr) sum += Number(elem);

let arr = [1, 2, 3, 4, 5];
for (let i = 0; i < arr.length; i++) arr[i] **= 2;

let arr = [];
for (let i = 1; i <= 5; i++) arr.push(i);

let obj = {a: 1, b: 2, c: 3}, sum = 0;
for (let key in obj) sum += obj[key];

// Практика
for (let i = 1; i <= 100; i++) console.log(i);
for (let i = 100; i >= 1; i--) console.log(i);
for (let i = 2; i <= 100; i += 2) console.log(i);

let arr = [];
for (let i = 0; i < 10; i++) arr.push('x');

let arr = [];
for (let i = 1; i <= 10; i++) arr.push(i);

let arr = [-2, 3, 8, -5, 12];
for (let elem of arr) if (elem > 0 && elem < 10) console.log(elem);

let arr = [1, 2, 5, 4], hasFive = false;
for (let elem of arr) if (elem === 5) { hasFive = true; break; }

let arr = [1, 2, 3, 4, 5], sum = 0, sqSum = 0;
for (let elem of arr) { sum += elem; sqSum += elem ** 2; }
let avg = sum / arr.length;

let num = 5, fact = 1;
for (let i = 1; i <= num; i++) fact *= i;

let arr = [];
for (let i = 10; i >= 1; i--) arr.push(i);

let arr = [-1, 2, -3, 4, 5], posSum = 0;
for (let elem of arr) if (elem > 0) posSum += elem;

let arr = [10, 20, 30, 50, 235, 3000];
for (let elem of arr) {
	let s = String(elem)[0];
	if (s === '1' || s === '2' || s === '5') console.log(elem);
}

let arr = [1, 2, 3, 4, 5];
for (let i = arr.length - 1; i >= 0; i--) console.log(arr[i]);

let arr = [0, 2, 2, 3, 7];
for (let i = 0; i < arr.length; i++) if (arr[i] === i) console.log(arr[i]);

let days = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
for (let day of days) {
	if (day === 'сб' || day === 'вс') console.log(`<b>${day}</b>`);
	else console.log(day);
}

let obj = { employee1: 100, employee2: 200, employee3: 300 };
for (let key in obj) obj[key] *= 1.1;

let arr1 = [1, 2, 3, 4, 5], arr2 = [6, 7, 8, 9, 10], resObj = {};
for (let i = 0; i < arr1.length; i++) resObj[arr1[i]] = arr2[i];

let obj = {1: 6, 2: 7, 3: 8, 4: 9, 5: 10}, keySum = 0;
for (let key in obj) keySum += Number(key);

let obj = {'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5};
let keysArr = [], valsArr = [];
for (let key in obj) { keysArr.push(key); valsArr.push(obj[key]); }

let arr = ['a', 'b', 'c', 'd', 'e'], resObj = {};
for (let i = 0; i < arr.length; i++) resObj[arr[i]] = i + 1;
