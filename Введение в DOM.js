{
	let elem = document.querySelector('#elem');
	console.log(elem);
}
{
	let elem1 = document.querySelector('#block p');
	let elem2 = document.querySelector('.block p');
	let elem3 = document.querySelector('.www');
	console.log(elem1, elem2, elem3);
}
{
	let button1 = document.querySelector('#button1');
	button1.addEventListener('click', function() {
		console.log('1');
	});
	let button2 = document.querySelector('#button2');
	button2.addEventListener('click', function() {
		console.log('2');
	});
	let button3 = document.querySelector('#button3');
	button3.addEventListener('click', function() {
		console.log('3');
	});
}
{
	let button = document.querySelector('#button');
	function func1() { console.log('1'); }
	function func2() { console.log('2'); }
	button.addEventListener('click', func1);
	button.addEventListener('click', func2);
}
{
	let button = document.querySelector('#button');
	button.addEventListener('mouseover', function() { console.log('hover'); });
	button.addEventListener('mouseout', function() { console.log('out'); });
}
{
	let button = document.querySelector('#button');
	let elem = document.querySelector('#elem');
	button.addEventListener('click', function() {
		console.log(elem.textContent);
		elem.textContent = 'новое значение';
	});
}
{
	let button = document.querySelector('#button');
	let elem1 = document.querySelector('#elem1');
	let elem2 = document.querySelector('#elem2');
	let res = document.querySelector('#res');
	button.addEventListener('click', function() {
		res.textContent = Number(elem1.textContent) + Number(elem2.textContent);
	});
}
{
	let button = document.querySelector('#button');
	let elem = document.querySelector('#elem');
	button.addEventListener('click', function() {
		console.log(elem.innerHTML);
		elem.innerHTML = '<b>' + elem.innerHTML + '</b>';
	});
}
{
	let button = document.querySelector('#button');
	let elem = document.querySelector('#elem');
	button.addEventListener('click', function() {
		console.log(elem.type);
		elem.type = 'submit';
	});
}
{
	let button = document.querySelector('#button');
	let link = document.querySelector('#link');
	button.addEventListener('click', function() {
		link.textContent = link.textContent + ' (' + link.href + ')';
	});
}
{
	let button = document.querySelector('#button');
	let img = document.querySelector('#img');
	button.addEventListener('click', function() {
		img.src = 'new.jpg';
	});
}
{
	let button = document.querySelector('#button');
	let input = document.querySelector('#input');
	let p = document.querySelector('#p');
	button.addEventListener('click', function() {
		p.textContent = input.value;
		input.value = 'hello';
	});
}
{
	let input = document.querySelector('#input');
	input.addEventListener('focus', function() {
		input.value = '1';
	});
	input.addEventListener('blur', function() {
		input.value = '2';
	});
}
{
	let button = document.querySelector('#button');
	let input = document.querySelector('#input');
	button.addEventListener('click', function() {
		console.log(input.disabled);
		input.disabled = true;
	});
}
{
	let input = document.querySelector('#input');
	input.addEventListener('focus', function() {
		this.value = 'focused';
	});
	input.addEventListener('blur', function() {
		this.value = 'blurred';
	});
}
{
	let p1 = document.querySelector('#p1');
	let p2 = document.querySelector('#p2');
	function func() {
		this.textContent = this.textContent + '!';
	}
	p1.addEventListener('click', func);
	p2.addEventListener('click', func);
}
{
	let elems = document.querySelectorAll('p');
	let button = document.querySelector('#button');
	button.addEventListener('click', function() {
		for (let elem of elems) {
			elem.textContent = 'text';
		}
	});
}
{
	let elems = document.querySelectorAll('p');
	for (let elem of elems) {
		elem.addEventListener('click', function() {
			this.textContent = this.textContent + '!';
		});
	}
}
{
	let button = document.querySelector('#button');
	function func() {
		console.log('!');
		button.removeEventListener('click', func);
	}
	button.addEventListener('click', func);
}
{
	let link = document.querySelector('#link');
	function func() {
		this.textContent = this.textContent + ' (' + this.href + ')';
		this.removeEventListener('click', func);
	}
	link.addEventListener('click', func);
}
{
	let button = document.querySelector('#button');
	function func() {
		let count = Number(this.textContent);
		this.textContent = count + 1;
		if (count + 1 >= 10) {
			this.removeEventListener('click', func);
		}
	}
	button.addEventListener('click', func);
}
{
	let elems = document.querySelectorAll('p');
	for (let elem of elems) {
		elem.textContent = elem.textContent + '!';
	}
}
{
	let elems = document.querySelectorAll('p');
	for (let elem of elems) {
		elem.addEventListener('click', function() {
			this.textContent = Number(this.textContent) + 1;
		});
	}
}
{
	let button = document.querySelector('button');
	let p = document.querySelector('p');
	button.addEventListener('click', function() {
		p.innerHTML = '<b>' + p.innerHTML + '</b>';
	});
}
{
	let button = document.querySelector('button');
	let elems = document.querySelectorAll('p');
	button.addEventListener('click', function() {
		let sum = 0;
		for (let elem of elems) {
			sum += Number(elem.textContent);
		}
		console.log(sum);
	});
}
{
	let inp = document.querySelector('#inp');
	let p = document.querySelector('#p');
	inp.addEventListener('blur', function() {
		p.textContent += this.value;
	});
}
{
	let inputs = document.querySelectorAll('input');
	let p = document.querySelector('#p');
	let button = document.querySelector('#btn');
	button.addEventListener('click', function() {
		let sum = 0;
		for (let input of inputs) {
			sum += Number(input.value);
		}
		p.textContent = sum;
	});
}
{
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		let sum = 0;
		for (let digit of this.value) {
			sum += Number(digit);
		}
		console.log(sum);
	});
}
{
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		let arr = this.value.split(',');
		let sum = 0;
		for (let num of arr) {
			sum += Number(num.trim());
		}
		console.log(sum / arr.length);
	});
}
{
	let inp1 = document.querySelector('#inp1');
	let inp2 = document.querySelector('#inp2');
	let inp3 = document.querySelector('#inp3');
	let inp4 = document.querySelector('#inp4');
	inp1.addEventListener('blur', function() {
		let parts = this.value.split(' ');
		inp2.value = parts[0] || '';
		inp3.value = parts[1] || '';
		inp4.value = parts[2] || '';
	});
}
{
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		let parts = this.value.split(' ');
		this.value = parts.map(word => word ? word[0].toUpperCase() + word.slice(1) : '').join(' ');
	});
}
{
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		let words = this.value.trim().split(/\s+/);
		console.log(words.length);
	});
}
{
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		this.value = this.value.split('.').reverse().join('-');
	});
}
{
	let inp = document.querySelector('#inp');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', function() {
		let rev = inp.value.split('').reverse().join('');
		console.log(inp.value === rev);
	});
}
{
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		console.log(this.value.includes('3'));
	});
}
{
	let paragraphs = document.querySelectorAll('p');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', function() {
		paragraphs.forEach((p, index) => {
			p.textContent += ' ' + (index + 1);
		});
	});
}
{
	let links = document.querySelectorAll('a');
	links.forEach(link => {
		link.textContent += ` (${link.href})`;
	});
}
{
	let links = document.querySelectorAll('a');
	links.forEach(link => {
		if (link.href.startsWith('http://')) {
			link.innerHTML += ' &rarr;';
		}
	});
}
{
	let paragraphs = document.querySelectorAll('p');
	paragraphs.forEach(p => {
		p.addEventListener('click', function() {
			this.textContent = Number(this.textContent) ** 2;
		});
	});
}
{
	let inp = document.querySelector('#inp');
	inp.addEventListener('blur', function() {
		let [day, month, year] = this.value.split('.');
		let date = new Date(year, month - 1, day);
		let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
		console.log(days[date.getDay()]);
	});
}
{
	let inp = document.querySelector('#inp');
	let btnPlus = document.querySelector('#plus');
	let btnMinus = document.querySelector('#minus');
	btnPlus.addEventListener('click', () => {
		inp.value = Number(inp.value) + 1;
	});
	btnMinus.addEventListener('click', () => {
		let val = Number(inp.value);
		if (val > 0) inp.value = val - 1;
	});
}
{
	let inp = document.querySelector('#inp');
	let paragraphs = document.querySelectorAll('p');
	let count = 0;
	paragraphs.forEach(p => {
		p.addEventListener('click', () => {
			count++;
			inp.value = count;
		});
	});
}
{
	let divs = document.querySelectorAll('div');
	divs.forEach(div => {
		if (div.textContent.length > 10) {
			div.textContent = div.textContent.slice(0, 10) + '...';
		}
	});
}
{
	let inp = document.querySelector('#inp');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', () => {
		let chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
		let res = '';
		for (let i = 0; i < 8; i++) {
			res += chars[Math.floor(Math.random() * chars.length)];
		}
		inp.value = res;
	});
}
{
	let inp = document.querySelector('#inp');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', () => {
		inp.value = inp.value.split('').sort(() => Math.random() - 0.5).join('');
	});
}
{
	let inp = document.querySelector('#inp');
	let btn = document.querySelector('#btn');
	let p = document.querySelector('#p');
	btn.addEventListener('click', () => {
		let f = Number(inp.value);
		p.textContent = (5 / 9) * (f - 32);
	});
}
{
	let inp = document.querySelector('#inp');
	let btn = document.querySelector('#btn');
	let p = document.querySelector('#p');
	btn.addEventListener('click', () => {
		let n = Number(inp.value);
		let fact = 1;
		for (let i = 1; i <= n; i++) fact *= i;
		p.textContent = fact;
	});
}
{
	let aInp = document.querySelector('#a');
	let bInp = document.querySelector('#b');
	let cInp = document.querySelector('#c');
	let btn = document.querySelector('#btn');
	let p = document.querySelector('#p');
	btn.addEventListener('click', () => {
		let a = Number(aInp.value);
		let b = Number(bInp.value);
		let c = Number(cInp.value);
		let d = b * b - 4 * a * c;
		if (d < 0) {
			p.textContent = 'корней нет';
		} else if (d === 0) {
			p.textContent = -b / (2 * a);
		} else {
			let x1 = (-b + Math.sqrt(d)) / (2 * a);
			let x2 = (-b - Math.sqrt(d)) / (2 * a);
			p.textContent = `x1 = ${x1}, x2 = ${x2}`;
		}
	});
}
