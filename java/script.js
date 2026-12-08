"use strict";
alert('text!');
let num = 123;
alert(num);

let a;
a = 10;
alert(a);

a = 20;
alert(a);

let b;
b = 1 + 2 + 3
alert(b);

a = 10;
b = 5;
let c = a - b;
let d = 7;
let result = c + d;
alert(result);

a = 1.5;
b = 0.75;
c = a + b;
alert(c);

a = 13;
b = 5;
alert(a % b);

a = 2;
b = 10;
alert(a ** b);

let str = 'Timur';
alert(str);
let str1 = 'Aliev';
alert(str1);


str = "Hello";
str1 = "World";
alert(str + " " + str1);

str = 'Hello'
alert(str.length);

str1 = 'xxx';
let str2 = 'yyy';
let txt  = `aaa ${str1} bbb ${str2} ccc`;
alert(txt)

let num2 = 7;
let num4 = 9;
console.log(num2, num4);

console.log(123);
console.log('123');

const PI = 3.14;
const R = 5
let s = PI * R ** 2;
alert(s);

a = Number('10');
b = Number('20');
s = a + b;
alert(s);

num = parseInt('5px');
let num1 = parseInt('6px');
s = num + num1;
alert(s);

num1 = parseFloat('5.5px');
num2 = parseFloat('6.25px');
s = num1 + num2;
txt = 'px';
alert(s + txt);


num1 = 12345;
num2 = 12345;
let k = String(num1).length;
let m = String(num2).length;
alert(k + m);


str = 'abcde';
alert(str[4] + str[3] + str[2] + str[1] + str[0]);

str = 'abcde';
alert(str[str.length - 1]);

str = 'abcde';
alert(str[str.length - 2]);

str = 'abcde';
alert(str[str.length - 3]);

let test = '12345';
alert(Number(test[0]) + Number(test[1]) + Number(test[2]) + Number(test[3]) + Number(test[4]));

num = 47;
num += 7;
num -= 18;
num *= 10;
num /= 15;
alert(num);

num = 10;
num += 1;
num += 1;
num += 1;
num -= 1;
alert(num);

alert('Ваш возраст: ' + prompt('Сколько вам лет?'));


num1 = prompt('Введите первое число');
num2 = prompt('Введите второе число');

alert(Number(num1) + Number(num2));


num1 = prompt('Введите сторону квадрата');
alert('Площадь квадрата равна: ' + num1 ** 2);

num = prompt('Введите первую сторону прямоугольника');
let num3 = prompt('Введите вторую сторону прямоугольника');
alert('Площадь прямоугольника равна: ' + Number(num) * Number(num3));


num = 60;
num1 = num * 60;
num2 = num1 * 24;
alert('В сутках ' + num2 + ' секунд');

num = 60;
num1 = num * 60;
num2 = num1 * 24;
num3 = num2 * 30;
alert('В месяце ' + num3 + ' секунд');

num = 60;
num1 = num * 60;
num2 = num1 * 24;
num3 = num2 * 30;
num4 = num3 * 12;
alert('В году ' + num4 + ' секунд');

num = 60;
num1 = num * 24;
num2 = num1 * 30;
num3 = num2 * 12;
alert('В году ' + num3 + ' минут');

num = 2;
alert('В мегабайте ' + num ** 20 + ' байт');

num = 2;
alert('В гигабайте ' + num ** 30 + ' байт');

num = 2;
alert('В 10 гигабайтах ' + 10 * (num ** 30) + ' байт');

num = 2;
alert('В терабайте ' + num ** 40 + ' байт');


a = 3;
b = 4;
alert('Периметр прямоугольника: ' + 2*(a + b));

a = 15;
alert('Цельсии в Фаренгейты: ' + (9/5 * a + 32));

a = 45;
alert('Фаренгейты в Цельсии: ' + (5/9 * (a - 32)));