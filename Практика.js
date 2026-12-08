{
	let arr = ['a', 'b', 'c', 'd', 'e'];
	let ul = document.querySelector('ul');
	for (let elem of arr) {
		let li = document.createElement('li');
		li.textContent = elem;
		ul.appendChild(li);
	}
}
{
	let ul = document.querySelector('ul');
	let arr = [1, 2, 3];
	for (let elem of arr) {
		let li = document.createElement('li');
		li.textContent = elem;
		li.addEventListener('click', function() {
			this.textContent += '!';
		});
		ul.appendChild(li);
	}
}
{
	let table = document.querySelector('table');
	for (let i = 0; i < 5; i++) {
		let tr = document.createElement('tr');
		for (let j = 0; j < 5; j++) {
			let td = document.createElement('td');
			td.textContent = 'x';
			tr.appendChild(td);
		}
		table.appendChild(tr);
	}
}
{
	let table = document.querySelector('table');
	let k = 1;
	for (let i = 0; i < 3; i++) {
		let tr = document.createElement('tr');
		for (let j = 0; j < 3; j++) {
			let td = document.createElement('td');
			td.textContent = k++;
			tr.appendChild(td);
		}
		table.appendChild(tr);
	}
}
{
	let arr = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
	let table = document.querySelector('table');
	for (let sub of arr) {
		let tr = document.createElement('tr');
		for (let elem of sub) {
			let td = document.createElement('td');
			td.textContent = elem;
			tr.appendChild(td);
		}
		table.appendChild(tr);
	}
}
{
	let employees = [
		{name: 'employee1', age: 30, salary: 400},
		{name: 'employee2', age: 31, salary: 500},
		{name: 'employee3', age: 32, salary: 600}
	];
	let table = document.querySelector('table');
	for (let emp of employees) {
		let tr = document.createElement('tr');
		for (let key in emp) {
			let td = document.createElement('td');
			td.textContent = emp[key];
			tr.appendChild(td);
		}
		table.appendChild(tr);
	}
}
{
	let table = document.querySelector('table');
	table.addEventListener('click', function(e) {
		let td = e.target.closest('td');
		if (td && !td.querySelector('input')) {
			let input = document.createElement('input');
			input.value = td.textContent;
			td.textContent = '';
			td.appendChild(input);
			input.focus();
			input.addEventListener('blur', function() {
				td.textContent = this.value;
			});
		}
	});
}
{
	let paragraphs = document.querySelectorAll('p');
	paragraphs.forEach(p => {
		let a = document.createElement('a');
		a.href = '#';
		a.textContent = ' удалить';
		a.addEventListener('click', function(e) {
			e.preventDefault();
			p.remove();
		});
		p.appendChild(a);
	});
}
{
	let table = document.querySelector('table');
	let rows = table.querySelectorAll('tr');
	rows.forEach(tr => {
		let td = document.createElement('td');
		let a = document.createElement('a');
		a.href = '#';
		a.textContent = 'удалить';
		a.addEventListener('click', function(e) {
			e.preventDefault();
			tr.remove();
		});
		td.appendChild(a);
		tr.appendChild(td);
	});
}
{
	let p = document.querySelector('p');
	p.addEventListener('click', function() {
		let input = document.createElement('input');
		input.value = this.textContent;
		this.textContent = '';
		this.appendChild(input);
		input.focus();
		input.addEventListener('blur', () => {
			p.textContent = input.value;
		});
	});
}
{
	let paragraphs = document.querySelectorAll('p');
	paragraphs.forEach(p => {
		let a = document.createElement('a');
		a.href = '#';
		a.textContent = ' перечеркнуть';
		a.addEventListener('click', function(e) {
			e.preventDefault();
			p.style.textDecoration = 'line-through';
		});
		p.appendChild(a);
	});
}
{
	let elem = document.querySelector('#elem');
	let btn = document.querySelector('button');
	btn.addEventListener('click', function() {
		elem.classList.toggle('hidden');
	});
}
{
	let list = document.querySelector('ul');
	list.addEventListener('click', function(e) {
		let li = e.target.closest('li');
		if (li) {
			li.classList.toggle('active');
		}
	});
}
