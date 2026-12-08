{
	let num = 1;
	function func() {
		console.log(num);
	}
	func();
}
{
	let num = 1;
	function func() {
		console.log(num);
	}
	num = 2;
	func();
}
{
	function func() {
		console.log(num);
	}
	let num;
	num = 1;
	func();
	num = 2;
	func();
}
{
	function func() {
		let num = 5;
		return num;
	}
	console.log(func());
}
{
	function func() {
		let num = 5;
		return num;
	}
	console.log(func());
}
{
	let num = 1;
	function func() {
		let num = 2;
		console.log(num);
	}
	func();
	console.log(num);
}
{
	let num = 1;
	function func() {
		let num = 2;
	}
	func();
	console.log(num);
}
{
	let num = 1;
	function func() {
		num = 2;
	}
	func();
	console.log(num);
}
{
	let num = 1;
	function func() {
		num = 2;
	}
	console.log(num);
	func();
}
{
	let num = 1;
	function func() {
		let num = 2;
	}
	func();
	console.log(num);
}
{
	let num = 1;
	function func() {
		let num = 2;
	}
	console.log(num);
	func();
}
{
	let num = 1;
	function func() {
		num++;
	}
	func();
	func();
	func();
	console.log(num);
}
{
	function func() {
		num = 2;
	}
	let num = 1;
	func();
	console.log(num);
}
{
	function func() {
		num++;
	}
	let num = 1;
	func();
	console.log(num);
}
{
	function func() {
		num = 2;
	}
	let num;
	num = 1;
	func();
	console.log(num);
}
{
	function func(num) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
}
{
	function func() {
		num = 2;
	}
	let num = 1;
	func();
	console.log(num);
}
{
	function func() {
		let num = 2;
	}
	let num = 1;
	func();
	console.log(num);
}
{
	let num = 1;
	function func(num) {
		console.log(num);
	}
	func(num);
}
{
	let num = 1;
	function func(num) {
		num = 2;
	}
	func(num);
	console.log(num);
}
{
	let num = 1;
	function func(num) {
		num = 2;
	}
	let a = num;
	func(a);
	console.log(num);
}
{
	function func(num) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
}
{
	function func(num) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
}
{
	function func(num) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
}
{
	function func(num) {
		num = 2;
	}
	let num = 1;
	func(num);
	console.log(num);
}
{
	function func(obj) {
		obj.a = '!';
	}
	let obj = {a: 1, b: 2, c: 3};
	func(obj);
	console.log(obj);
}
{
	function func(arg) {
		arg = '!';
	}
	let obj = {a: 1, b: 2, c: 3};
	func(obj.a);
	console.log(obj);
}
{
	function func(obj) {
		obj = '!';
	}
	let obj = {a: 1, b: 2, c: 3};
	func(obj);
	console.log(obj);
}
{
	function func(arr) {
		arr.splice(1, 1);
	}
	let arr = [1, 2, 3];
	func(arr);
	console.log(arr);
}
{
	function func(arr) {
		arr.slice(1, 1);
	}
	let arr = [1, 2, 3];
	func(arr);
	console.log(arr);
}
{
	function func(arr) {
		let newArr = arr;
		newArr[0] = '!';
	}
	let arr = [1, 2, 3];
	func(arr);
	console.log(arr);
}
