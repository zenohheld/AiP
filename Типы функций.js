{
	function func() {
		return '!';
	}
	console.log(func);
}
{
	function func() {
		return 'hello';
	}
	console.log(func());
	console.log(func);
	func = 123;
	console.log(func);
}
{
	function func1() {
		return 3;
	}
	let func2 = func1;
	console.log(func1() + func2());
}
{
	let func = function() {
		return 1;
	};
	console.log(func());
}
{
	let func1 = function() {
		return 'test';
	};
	let func2 = func1;
	console.log(func2());
}
{
	func();
	function func() {
		console.log('declaration');
	}
}
{
	let func = function() {
		console.log('expression');
	};
	func();
}
{
	let func = function() {
		console.log('!');
	};
	func();
}
{
	let test = function func() {
		console.log('named expression');
	};
	test();
}
{
	let arr = [
		function() { return 1; },
		function() { return 2; },
		function() { return 3; }
	];
	console.log(arr[2]());
	console.log(arr[0]() + arr[1]() + arr[2]());
	for (let f of arr) {
		console.log(f());
	}
}
{
	let obj = {
		func1: function() { return 1; },
		func2: function() { return 2; },
		func3: function() { return 3; }
	};
	console.log(obj.func1() + obj.func2() + obj.func3());
	for (let key in obj) {
		console.log(obj[key]());
	}
}
{
	let math = {
		sum: function(arr) {
			let s = 0;
			for (let elem of arr) s += elem;
			return s;
		},
		square: function(arr) {
			let s = 0;
			for (let elem of arr) s += elem ** 2;
			return s;
		},
		cube: function(arr) {
			let s = 0;
			for (let elem of arr) s += elem ** 3;
			return s;
		}
	};
	console.log(math.sum([1, 2, 3]));
	console.log(math.square([1, 2, 3]));
	console.log(math.cube([1, 2, 3]));
}
