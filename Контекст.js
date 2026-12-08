{
	let elem = document.querySelector('#elem');
	elem.addEventListener('blur', function() {
		let self = this;
		function square() {
			return self.value * self.value;
		}
		console.log(square());
	});
}
{
	let elem = document.querySelector('#elem');
	elem.addEventListener('blur', function() {
		function square(param) {
			return param.value * param.value;
		}
		console.log(square(this));
	});
}
{
	let elem = document.querySelector('#elem');
	elem.addEventListener('blur', function() {
		let square = () => {
			return this.value * this.value;
		};
		console.log(square());
	});
}
{
	let elem = document.querySelector('#elem');
	function func() {
		console.log(this.value);
	}
	func.call(elem);
}
{
	let elem = document.querySelector('#elem');
	function func(surname, name) {
		console.log(this.value + ', ' + name + ' ' + surname);
	}
	func.call(elem, 'Иванов', 'Иван');
}
{
	let elem = document.querySelector('#elem');
	function func(surname, name) {
		console.log(this.value + ', ' + name + ' ' + surname);
	}
	func.apply(elem, ['Иванов', 'Иван']);
}
{
	let elem = document.querySelector('#elem');
	function func(name, surname) {
		console.log(this.value + ', ' + name + ' ' + surname);
	}
	let boundFunc = func.bind(elem);
	boundFunc('Иван', 'Иванов');
}
