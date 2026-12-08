{
	function showName() {
		console.log('Иван');
	}
	showName();
}
{
	function showSum() {
		let sum = 0;
		for (let i = 1; i <= 100; i++) {
			sum += i;
		}
		console.log(sum);
	}
	showSum();
}
{
	function cube(num) {
		console.log(num ** 3);
	}
	cube(3);
}
{
	function checkSign(num) {
		if (num >= 0) {
			console.log('+++');
		} else {
			console.log('---');
		}
	}
	checkSign(5);
}
{
	function sumThree(a, b, c) {
		console.log(a + b + c);
	}
	sumThree(1, 2, 3);
}
{
	function func(a, b, c) {
		console.log(a + b + c);
	}
	let param1 = 1, param2 = 2, param3 = 3;
	func(param1, param2, param3);
}
{
	function func(num = 5) {
		console.log(num * num);
	}
	func(2);
	func(3);
	func();
}
{
	function func(num1 = 0, num2 = 0) {
		console.log(num1 + num2);
	}
	func(2, 3);
	func(3);
	func();
}
{
	function cube(num) {
		return num ** 3;
	}
	let res = cube(3);
	console.log(res);
}
{
	function getSqrt(num) {
		return Math.sqrt(num);
	}
	let res = getSqrt(3) + getSqrt(4);
	console.log(res);
}
{
	function sqrt(num) {
		return Math.sqrt(num);
	}
	function round(num) {
		return num.toFixed(3);
	}
	console.log(round(sqrt(2)));
}
{
	function sqrt(num) {
		return Math.sqrt(num);
	}
	function sum(a, b, c) {
		return a + b + c;
	}
	function round(num) {
		return num.toFixed(3);
	}
	console.log(round(sum(sqrt(2), sqrt(3), sqrt(4))));
}
{
	function round(num) {
		return num.toFixed(3);
	}
	function sum(a, b, c) {
		return a + b + c;
	}
	function sqrt(num) {
		return Math.sqrt(num);
	}
	console.log(round(sum(sqrt(2), sqrt(3), sqrt(4))));
}
{
	function func(num) {
		return num;
		let res = num ** 2;
		return res;
	}
	console.log(func(3));
}
{
	function func(num) {
		if (num <= 0) {
			return Math.abs(num);
		} else {
			return num ** 2;
		}
	}
	console.log(func(10));
	console.log(func(-5));
}
{
	function func(num) {
		if (num <= 0) {
			return Math.abs(num);
		}
		return num ** 2;
	}
	console.log(func(10));
	console.log(func(-5));
}
{
	function func(num) {
		let sum = 0;
		for (let i = 1; i <= num; i++) {
			sum += i;
			return sum;
		}
	}
	console.log(func(5));
}
{
	function countDivs(num) {
		let count = 0;
		while (num >= 10) {
			num /= 2;
			count++;
		}
		return count;
	}
	console.log(countDivs(100));
}
{
	function func(num1, num2) {
		if (num1 > 0 && num2 > 0) {
			return num1 * num2;
		}
		return num1 - num2;
	}
	console.log(func(3, 4));
}
{
	function isAllEven(arr) {
		for (let elem of arr) {
			if (elem % 2 !== 0) {
				return false;
			}
		}
		return true;
	}
	console.log(isAllEven([2, 4, 6]));
}
{
	function isAllDigitsOdd(num) {
		let str = String(num);
		for (let digit of str) {
			if (Number(digit) % 2 === 0) {
				return false;
			}
		}
		return true;
	}
	console.log(isAllDigitsOdd(1357));
}
{
	function hasTwoIdentical(arr) {
		for (let i = 0; i < arr.length - 1; i++) {
			if (arr[i] === arr[i + 1]) {
				return true;
			}
		}
		return false;
	}
	console.log(hasTwoIdentical([1, 2, 2, 3]));
}
{
	function func(a, b) {
		return a == b;
	}
}
{
	function func(a, b) {
		return a != b;
	}
}
{
	function func(a, b) {
		return a + b >= 10;
	}
}
{
	function func(num) {
		return num >= 0;
	}
}
{
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	console.log(sum([1, 2, 3]));
}
{
	function getSum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	function func(arr1, arr2) {
		return getSum(arr1) / getSum(arr2);
	}
	console.log(func([1, 2, 3], [4, 5, 6]));
}
{
	function getSum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
}
{
	function func1() {
		return 3;
	}
	function func2() {
		return 5;
	}
	console.log(func1() + func2());
}
{
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	console.log(sum([1, 2, 3, 4, 5]));
}
{
	let arr = [1, 2, 3, 4, 5];
	function func(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		console.log(res);
	}
	func(arr);
}
{
	function func1() {
		return 3;
	}
	function func2() {
		return 5;
	}
	let res = func1() + func2();
	console.log(res);
}
{
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	let result = sum([1, 2, 3, 4, 5]);
	console.log(result);
}
{
	function sum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	let res = sum([1, 2, 3, 4, 5]);
	console.log(res);
}
{
	function addZero(num) {
		if (num <= 9) {
			return '0' + num;
		}
		return String(num);
	}
	console.log(addZero(5));
}
{
	let arr = [1, 2, 3, 4, 5];
	function getSum(arr) {
		let res = 0;
		for (let elem of arr) {
			res += elem;
		}
		return res;
	}
	let sumVal = getSum(arr);
	console.log(sumVal);
}
{
	let num = 12345;
	function getDigitsSum(num) {
		let arr = String(num).split('');
		let sum = 0;
		for (let elem of arr) {
			sum += Number(elem);
		}
		return sum;
	}
	let res = getDigitsSum(num);
	console.log(res);
}
{
	function isPrime(num) {
		if (num <= 1) return false;
		for (let i = 2; i < num; i++) {
			if (num % i === 0) {
				return false;
			}
		}
		return true;
	}
	console.log(isPrime(13));
}
{
	function getDivisors(num) {
		let arr = [];
		for (let i = 1; i <= num; i++) {
			if (num % i === 0) {
				arr.push(i);
			}
		}
		return arr;
	}
	console.log(getDivisors(12));
}
{
	function getCommonDivisors(a, b) {
		let arr = [];
		let min = Math.min(a, b);
		for (let i = 1; i <= min; i++) {
			if (a % i === 0 && b % i === 0) {
				arr.push(i);
			}
		}
		return arr;
	}
	console.log(getCommonDivisors(12, 18));
}
{
	function getDigitsSum(num) {
		let sum = 0;
		for (let d of String(num)) {
			sum += Number(d);
		}
		return sum;
	}
	console.log(getDigitsSum(1234));
}
{
	function getDayWord() {
		let days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
		return days[new Date().getDay()];
	}
	console.log(getDayWord());
}
{
	function getDateDayWord(dateStr) {
		let days = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
		return days[new Date(dateStr).getDay()];
	}
	console.log(getDateDayWord('2025-12-31'));
}
{
	function secondsToDays(sec) {
		return sec / 86400;
	}
	console.log(secondsToDays(172800));
}
{
	function isLeapYear(year) {
		return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
	}
	console.log(isLeapYear(2024));
}
{
	function isPrime(num) {
		if (num <= 1) return false;
		for (let i = 2; i < num; i++) {
			if (num % i === 0) return false;
		}
		return true;
	}
	console.log(isPrime(17));
}
