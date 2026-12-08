if (test > 10) console.log('+++'); else console.log('---');
if (test < 10) console.log('+++'); else console.log('---');
if (test >= 10) console.log('+++'); else console.log('---');
if (test <= 10) console.log('+++'); else console.log('---');
if (test == 10) console.log('+++'); else console.log('---');
if (test != 10) console.log('+++'); else console.log('---');
if (test1 > test2) {
	console.log('test1 больше test2');
} else if (test2 > test1) {
	console.log('test2 больше test1');
} else {
	console.log('равны');
}
if (test1 == test2) console.log('равны'); else console.log('не равны');
let test1 = 'abc', test2 = 'abc';
if (test1 == test2) console.log('+++'); else console.log('---');
let test1 = '123', test2 = 123;
if (test1 == test2) console.log('+++'); else console.log('---');
'3' == '3';   
'3' === '3';  
3 == '3';     
3 === '3';    
3 === 3;      
'3' != '3';   
'3' !== '3';  
3 != '3';     
3 !== '3';    
3 !== 2;      
if (num > 0 && num < 5) console.log('+++');
if (num >= 10 && num <= 20) console.log('+++');
if (num1 <= 1 && num2 >= 3) console.log('+++');
num1 = -10, num2 = -10; (num1 >= 0 || num2 >= 0); 
num1 = 0,   num2 = 0;   (num1 >= 0 || num2 >= 0); 
num1 = 0,   num2 = 5;   (num1 >= 0 || num2 >= 0); 
num1 = 5,   num2 = 5;   (num1 >= 0 || num2 >= 0); 
num1 = -5,  num2 = 15;  (num1 >= 0 || num2 >= 0); 
num = 1; (num == 0 || num == 1); 
num = 2; (num == 0 || num == 1); 
num = 2; (num == 0 || num == 1 || num == 2); 
if ((num > 5 && num < 10) || num == 20) console.log('+++');
if (num > 5 || (num > 0 && num < 3)) console.log('+++');
if (num == 9 || (num > 10 && num < 20) || (num > 20 && num < 30)) console.log('+++');
if (!(num1 >= 0 || num2 <= 10)) console.log('+++');
if (test === true) console.log('+++');
if (test === false) console.log('+++');
if (test) console.log('+++'); else console.log('---');
if (!test) console.log('+++'); else console.log('---');
if (test1 && test2) console.log('+++');
if (test1 && !test2) console.log('+++');
if (!test1 && !test2) console.log('+++');
if (test1 && test2) console.log('+++');
if (test1 && test2 && test3) console.log('+++');
if (test1 || test2 && test3) console.log('+++');
if (test1 || !test2 && !test3) console.log('+++');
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
let num = 45;
if (num >= 10 && num <= 99) {
	let digits = String(num);
	let sum = Number(digits[0]) + Number(digits[1]);
	if (sum <= 9) console.log('сумма однозначна'); else console.log('сумма двухзначна');
}
let lang = 'ru';
switch (lang) {
	case 'ru': console.log('rus'); break;
	case 'en': console.log('eng'); break;
	case 'de': console.log('deu'); break;
	default: console.log('language not supported'); break;
}
let num = 1;
let res = num >= 0 ? '1' : '2';
let a = 2 * (3 - 1), b = 6 - 2; console.log(a == b);
let a = 5 * (7 - 4), b = 1 + 2 + 7; console.log(a > b);
let a = 2 ** 4, b = 4 ** 2; console.log(a != b);
let isAdult = confirm('Вам уже есть 18 лет?');
if (isAdult) alert('Доступ разрешен'); else alert('Доступ запрещен');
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
let min = 25;
if (min >= 0 && min <= 19) {
	console.log('1 треть');
} else if (min >= 20 && min <= 39) {
	console.log('2 треть');
} else if (min >= 40 && min <= 59) {
	console.log('3 треть');
}
let arr = [1, 2, 3];
if (arr.length === 3) console.log(arr[0] + arr[1] + arr[2]);
let str = 'apple';
if (str[0] === 'a') console.log('+++');
if (str[str.length - 1] === 'x') console.log('+++');
if (str[0] === 'a' || str[0] === 'b') console.log('+++');
let num = 120, str = String(num);
if (str[str.length - 1] === '0') console.log('+++');
let num = 48, last = String(num).slice(-1);
if (last === '0' || last === '2' || last === '4' || last === '6' || last === '8') {
	console.log('четное');
} else {
	console.log('нечетное');
}
if (num % 2 === 0) console.log('четное'); else console.log('нечетное');
if (num % 3 === 0) console.log('делится на 3'); else console.log('не делится');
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
