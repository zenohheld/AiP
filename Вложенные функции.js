{
	function test(func) {
		console.log(func());
	}
	test(function() { return 1; });
}
{
	function test(func1, func2) {
		console.log(func1() + func2());
	}
	function f1() { return 2; }
	function f2() { return 3; }
	test(f1, f2);
}
{
	function test(func) {
		console.log(func(2, 3));
	}
	test(function(a, b) { return a + b; });
}
{
	function test(num, func) {
		console.log(func(num));
	}
	test(3, function(n) { return n ** 3; });
}
{
	function test(arr, func) {
		for (let i = 0; i < arr.length; i++) {
			arr[i] = func(arr[i]);
		}
		return arr;
	}
	console.log(test([1, 2, 3], function(n) { return n ** 2; }));
}
{
	function func(a, b) {
		function square(n) {
			return n * n;
		}
		function cube(n) {
			return n ** 3;
		}
		return square(a) + cube(b);
	}
	console.log(func(2, 3));
}
{
	function func1() {
		return function() {
			return 1;
		};
	}
	console.log(func1()());
}
{
	function func() {
		return function() {
			return function() {
				return function() {
					return function() {
						return '!';
					};
				};
			};
		};
	}
	console.log(func()()()()());
}
{
	function func(a) {
		return function(b) {
			return function(c) {
				return a + b + c;
			};
		};
	}
	console.log(func(2)(3)(4));
}
{
	function func(a) {
		let arr = [a];
		return function inner(b) {
			if (b !== undefined) {
				arr.push(b);
				return inner;
			}
			return arr;
		};
	}
	console.log(func(2)(3)(4)(5)());
}
{
	function each(arr, callback) {
		let res = [];
		for (let elem of arr) {
			res.push(callback(elem));
		}
		return res;
	}
	console.log(each([1, 2, 3], function(n) { return n * 2; }));
	console.log(each(['abc', 'def'], function(s) { return s.split('').reverse().join(''); }));
	console.log(each(['abc', 'def'], function(s) { return s[0].toUpperCase() + s.slice(1); }));
}
{
	function cube(n) {
		return n ** 3;
	}
	function each(arr, callback) {
		let res = [];
		for (let elem of arr) {
			res.push(callback(elem));
		}
		return res;
	}
	console.log(each([1, 2, 3], cube));
}
{
	function filter(arr, callback) {
		let res = [];
		for (let elem of arr) {
			if (callback(elem)) {
				res.push(elem);
			}
		}
		return res;
	}
	let result = filter([1, 2, 3, 4, 5], elem => elem > 0);
	console.log(result);
}
