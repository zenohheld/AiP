{
	let arr = ['Иван', 'Иванов', 'отдел разработки', 'программист', 2000];
	let [name, surname, department, position, salary] = arr;
	console.log(name, surname, department, position, salary);
}
{
	function func() {
		return ['Иван', 'Иванов', 'отдел разработки', 'программист', 2000];
	}
	let [name, surname, department, position, salary] = func();
	console.log(name, surname, department, position, salary);
}
{
	let arr = ['Иван', 'Иванов', 'отдел разработки', 'программист', 2000];
	let [, , department, position] = arr;
	console.log(department, position);
}
{
	let arr = ['Иван', 'Иванов', 'отдел разработки', 'программист', 2000];
	let [name, surname, ...info] = arr;
	console.log(name, surname, info);
}
{
	let arr = ['Иван', 'Иванов', 'отдел разработки'];
	let [name, surname, department, position = 'джуниор'] = arr;
	console.log(position);
}
{
	let options = {
		color: 'red',
		width: 400,
		height: 500
	};
	let {color, width, height} = options;
	console.log(color, width, height);
}
{
	let options = {
		color: 'red',
		width: 400,
		height: 500
	};
	let {color: c, width: w, height: h} = options;
	console.log(c, w, h);
}
{
	let options = {
		width: 400,
		height: 500
	};
	let {color = 'black', width, height} = options;
	console.log(color);
}
{
	function func([name, surname, department, position, salary]) {
		console.log(name, surname, department, position, salary);
	}
	func(['Иван', 'Иванов', 'отдел разработки', 'программист', 2000]);
}
{
	function func([name, surname, ...info]) {
		console.log(name, surname, info);
	}
	func(['Иван', 'Иванов', 'отдел разработки', 'программист', 2000]);
}
{
	function func([name, surname, department, position = 'джуниор']) {
		console.log(position);
	}
	func(['Иван', 'Иванов', 'отдел разработки']);
}
{
	function func({color, width, height}) {
		console.log(color, width, height);
	}
	func({color: 'red', width: 400, height: 500});
}
{
	function func({color = 'black', width, height}) {
		console.log(color, width, height);
	}
	func({width: 400, height: 500});
}
{
	let arr = [1, 2, 3];
	let [a, b, c] = arr;
	console.log(a, b, c);
}
{
	let obj = {a: 1, b: 2, c: 3};
	let {a, b, c} = obj;
	console.log(a, b, c);
}
{
	let obj = {a: 1, b: 2};
	let {a, b, c = 3} = obj;
	console.log(c);
}
