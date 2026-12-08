{
	console.log(Math.pow(2, 10));
}
{
	console.log(Math.sqrt(245));
}
{
	let arr = [4, 2, 5, 19, 13, 0, 10];
	let sum = 0;
	for (let elem of arr) {
		sum += Math.pow(elem, 3);
	}
	console.log(Math.sqrt(sum));
}
{
	let val = Math.sqrt(379);
	console.log(Math.round(val));
	console.log(val.toFixed(1));
	console.log(val.toFixed(2));
}
{
	let val = Math.sqrt(587);
	let obj = {
		'floor': Math.floor(val),
		'ceil': Math.ceil(val)
	};
	console.log(obj);
}
{
	console.log(Math.max(4, -2, 5, 19, -130, 0, 10));
	console.log(Math.min(4, -2, 5, 19, -130, 0, 10));
}
{
	function getRandomInt(min, max) {
		return Math.floor(Math.random() * (max - min + 1)) + min;
	}
	console.log(getRandomInt(1, 100));
}
{
	let arr = [];
	for (let i = 0; i < 10; i++) {
		arr.push(Math.floor(Math.random() * 100) + 1);
	}
	console.log(arr);
}
{
	let a = 10, b = 25;
	console.log(Math.abs(a - b));
}
{
	let str = 'js';
	console.log(str.toUpperCase());
}
{
	let str = 'JS';
	console.log(str.toLowerCase());
}
{
	let str = 'i study javascript';
	console.log(str.substr(2, 5), str.substr(8));
	console.log(str.substring(2, 7), str.substring(8));
	console.log(str.slice(2, 7), str.slice(8));
}
{
	let str = 'http://example.com';
	console.log(str.startsWith('http://'));
}
{
	let str = 'index.html';
	console.log(str.endsWith('.html'));
}
{
	let str = '1-2-3-4-5';
	console.log(str.replaceAll('-', '.'));
}
{
	let str = '1-2-3-4-5';
	let arr = str.split('-');
	console.log(arr);
}
{
	let str = '12345';
	let arr = str.split('');
	console.log(arr);
}
{
	let arr = [1, 2, 3, 4, 5];
	console.log(arr.join('-'));
}
{
	let arr = [1, 2, 3];
	console.log(arr[0]);
}
{
	let arr = [1, 2, 3];
	console.log(arr[arr.length - 1]);
}
{
	let arr = [1, 2, 3];
	arr.push(4, 5, 6);
	console.log(arr);
}
{
	let arr = [1, 2, 3];
	arr.unshift(4, 5, 6);
	console.log(arr);
}
{
	let arr = [1, 2, 3, 4, 5];
	let sub = arr.slice(0, 3);
	console.log(sub);
}
{
	let arr = [1, 2, 3, 4, 5];
	let sub = arr.slice(3);
	console.log(sub);
}
{
	let arr = [1, 2, 3, 4, 5];
	arr.splice(1, 2);
	console.log(arr);
}
{
	let arr = [1, 2, 3, 4, 5];
	arr.splice(3, 0, 'a', 'b', 'c');
	console.log(arr);
}
{
	let arr = [1, 2, 3, 4, 5];
	arr.splice(1, 0, 'a', 'b');
	arr.splice(6, 0, 'c');
	arr.splice(arr.length, 0, 'e');
	console.log(arr);
}
{
	let arr = [1, 2, 3, 4, 5];
	console.log(arr.includes(3));
}
{
	let obj = {a: 1, b: 2, c: 3};
	console.log(Object.keys(obj));
}
{
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
}
{
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
}
{
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
}
{
	let num = 12345;
	let arr = String(num).split('');
	let sum = 0;
	for (let digit of arr) {
		sum += Number(digit);
	}
	console.log(sum);
}
{
	let num = 12345;
	let arr = String(num).split('');
	let prod = 1;
	for (let digit of arr) {
		prod *= Number(digit);
	}
	console.log(prod);
}
