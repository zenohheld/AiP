let arr = [1, 2, 3, 4, 5];
for (let elem of arr) {
	console.log(elem);
}
let obj = {x: 1, y: 2, z: 3};
for (let key in obj) console.log(key);
for (let key in obj) console.log(obj[key]);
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
for (let i = 1; i <= 100; i++) console.log(i);
for (let i = 11; i <= 33; i++) console.log(i);
for (let i = 0; i <= 100; i += 2) console.log(i);
for (let i = 1; i <= 99; i += 2) console.log(i);
for (let i = 100; i >= 0; i--) console.log(i);
let arr = ['a', 'b', 'c', 'd', 'e'];
for (let i = 0; i < arr.length; i++) console.log(arr[i]);
for (let i = 1; i < arr.length - 1; i++) console.log(arr[i]);
for (let i = arr.length - 1; i >= 0; i--) console.log(arr[i]);
let arr = [1, 2, 3, 4, 5];
for (let elem of arr) if (elem % 2 === 0) console.log(elem);
for (let elem of arr) if (elem > 0 && elem < 10) console.log(elem);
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
for (let i = 1; i <= 9; i++) {
	for (let j = 1; j <= 9; j++) {
		console.log(`${i} * ${j} = ${i * j}`);
	}
}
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
let keys = ['a', 'b', 'c', 'd', 'e'], vals = [1, 2, 3, 4, 5], obj = {};
for (let i = 0; i < keys.length; i++) obj[keys[i]] = vals[i];
let obj = {x: 1, y: 2, z: 3};
for (let key in obj) obj[key] **= 2;
for (let key in obj) obj[key] += 1;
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
