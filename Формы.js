{
	let textarea = document.querySelector('textarea');
	let p = document.querySelector('p');
	textarea.addEventListener('blur', function() {
		p.textContent = this.value;
	});
}
{
	let input = document.querySelector('#inp');
	let btn1 = document.querySelector('#btn1');
	let btn2 = document.querySelector('#btn2');
	let btnCheck = document.querySelector('#btnCheck');
	btn1.addEventListener('click', () => { input.disabled = true; });
	btn2.addEventListener('click', () => { input.disabled = false; });
	btnCheck.addEventListener('click', () => { console.log(input.disabled); });
}
{
	let checkbox = document.querySelector('#ch');
	let btn1 = document.querySelector('#btn1');
	let btn2 = document.querySelector('#btn2');
	let btnCheck = document.querySelector('#btnCheck');
	let p = document.querySelector('#p');
	btn1.addEventListener('click', () => { checkbox.checked = true; });
	btn2.addEventListener('click', () => { checkbox.checked = false; });
	btnCheck.addEventListener('click', () => {
		p.textContent = checkbox.checked ? 'отмечен' : 'не отмечен';
	});
}
{
	let checkbox = document.querySelector('#ch');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', () => {
		checkbox.checked = !checkbox.checked;
	});
}
{
	let radios = document.querySelectorAll('input[type="radio"]');
	let btn = document.querySelector('#btn');
	let p = document.querySelector('#p');
	btn.addEventListener('click', () => {
		for (let radio of radios) {
			if (radio.checked) {
				p.textContent = radio.value;
				break;
			}
		}
	});
}
{
	let input = document.querySelector('#inp');
	let p = document.querySelector('#p');
	input.addEventListener('change', function() {
		p.textContent = this.value;
	});
}
{
	let checkbox = document.querySelector('#ch');
	checkbox.addEventListener('change', function() {
		console.log(this.checked);
	});
}
{
	let input = document.querySelector('#inp');
	input.addEventListener('change', function() {
		if (this.value.length < 5) {
			this.style.border = '2px solid green';
		} else {
			this.style.border = '2px solid red';
		}
	});
}
{
	let input = document.querySelector('#inp');
	input.addEventListener('input', function() {
		if (this.value.length >= 5) {
			console.log('достигнуто 5 символов');
		}
	});
}
{
	let input = document.querySelector('#inp');
	let p = document.querySelector('#p');
	input.addEventListener('input', function() {
		let left = 5 - this.value.length;
		if (left >= 0) {
			p.textContent = `осталось ${left}`;
		} else {
			p.textContent = `превышено на ${Math.abs(left)}`;
		}
	});
}
{
	let inp1 = document.querySelector('#inp1');
	let inp2 = document.querySelector('#inp2');
	inp1.addEventListener('input', function() {
		if (this.value.length === 2) {
			inp2.focus();
		}
	});
}
