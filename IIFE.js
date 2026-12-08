{
	!function() {
		console.log('!');
	}();
}
{
	let result = function() {
		return 1;
	}();
	console.log(result);
}
{
	let result = (function() {
		return 2;
	})();
	console.log(result);
}
{
	(function(num1, num2) {
		console.log(num1 + num2);
	})(1, 2);
}
{
	(function() {
		return function() {
			console.log('!');
		};
	})()();
}
{
	(function(a) {
		return function(b) {
			console.log(a + b);
		};
	})(1)(2);
}
{
	(function(a) {
		return function(b) {
			return function(c) {
				console.log(a + b + c);
			};
		};
	})(1)(2)(3);
}
{
	let func = (function() {
		let count = 0;
		return function() {
			count++;
			console.log(count);
		};
	})();
	func();
	func();
}
{
	let func = (function() {
		let count = 0;
		return function() {
			count++;
			if (count > 5) {
				count = 1;
			}
			console.log(count);
		};
	})();
	for (let i = 0; i < 10; i++) func();
}
