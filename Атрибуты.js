{
	let elem = document.querySelector('#elem');
	console.log(elem.getAttribute('value'));
	console.log(elem.getAttribute('class'));
}
{
	let elem = document.querySelector('#elem');
	elem.setAttribute('value', 'text');
	elem.setAttribute('class', 'valid');
}
{
	let elem = document.querySelector('#elem');
	elem.removeAttribute('value');
}
{
	let elem = document.querySelector('#elem');
	console.log(elem.hasAttribute('value'));
}
{
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function() {
		this.textContent += this.dataset.text;
	});
}
{
	let divs = document.querySelectorAll('div');
	divs.forEach(div => {
		div.addEventListener('click', function() {
			this.textContent += this.dataset.num;
		});
	});
}
{
	let button = document.querySelector('#btn');
	button.addEventListener('click', function() {
		this.dataset.count = Number(this.dataset.count || 0) + 1;
	});
}
{
	let input = document.querySelector('#inp');
	input.addEventListener('blur', function() {
		if (this.value.length !== Number(this.dataset.length)) {
			console.log('не совпадает');
		}
	});
}
{
	let input = document.querySelector('#inp');
	input.addEventListener('blur', function() {
		let len = this.value.length;
		let min = Number(this.dataset.min);
		let max = Number(this.dataset.max);
		if (len < min || len > max) {
			console.log('ошибка длины');
		}
	});
}
{
	let elem = document.querySelector('#elem');
	console.log(elem.dataset.productPrice);
}
{
	let elem = document.querySelector('#elem');
	let length = elem.classList.length;
	let classes = elem.classList;
	for (let c of classes) {
		console.log(c);
	}
}
{
	let elem = document.querySelector('#elem');
	elem.classList.add('xxx');
}
{
	let elem = document.querySelector('#elem');
	elem.classList.remove('www', 'zzz');
}
{
	let elem = document.querySelector('#elem');
	console.log(elem.classList.contains('ggg'));
}
{
	let elem = document.querySelector('#elem');
	elem.classList.toggle('www');
}
