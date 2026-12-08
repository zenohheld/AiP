{
	function test() {
		let num = 1;
		return function() {
			console.log(num);
			num++;
		};
	}
	let func = test();
	func();
	func();
}
{
	function test() {
		let num = 10;
		return function() {
			console.log(num);
			num--;
		};
	}
	let func = test();
	func();
	func();
}
{
	function test() {
		let num = 10;
		return function() {
			if (num >= 0) {
				console.log(num);
				num--;
			} else {
				console.log('отсчет окончен');
			}
		};
	}
	let func = test();
	for (let i = 0; i < 12; i++) func();
}
{
	function createCounter() {
		let count = 0;
		return function() {
			return ++count;
		};
	}
	let counter = createCounter();
	console.log(counter());
	console.log(counter());
}
