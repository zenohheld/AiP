{
	;(function() {
		let str1 = 'переменная модуля';
		let str2 = 'переменная модуля';
		let str3 = 'переменная модуля';
		function func1() { console.log(str1); }
		function func2() { console.log(str2); }
		function func3() { console.log(str3); }
		window.str1 = str1;
		window.func1 = func1;
		window.func2 = func2;
	})();
}
{
	;(function() {
		let str1 = 'module variable';
		let str2 = 'module variable';
		let str3 = 'module variable';
		function func1() { console.log(str1); }
		function func2() { console.log(str2); }
		function func3() { console.log(str3); }
		window.myModule = {
			str1: str1,
			func1: func1,
			func2: func2
		};
	})();
}
{
	let myLib = (function() {
		function sum(arr) {
			let s = 0;
			for (let elem of arr) s += elem;
			return s;
		}
		function avg(arr) {
			return sum(arr) / arr.length;
		}
		return {
			sum: sum,
			avg: avg
		};
	})();
	console.log(myLib.avg([1, 2, 3, 4, 5]));
}
