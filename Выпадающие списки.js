{
	let select = document.querySelector('select');
	let p = document.querySelector('p');
	let btn = document.querySelector('button');
	btn.addEventListener('click', () => {
		p.textContent = select.value;
	});
}
{
	let select = document.querySelector('#yearSelect');
	select.addEventListener('change', function() {
		let year = Number(this.value);
		let isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
		console.log(isLeap ? 'високосный' : 'не високосный');
	});
}
{
	let select = document.querySelector('#monthSelect');
	let currentMonth = new Date().getMonth();
	select.selectedIndex = currentMonth;
}
{
	let inp = document.querySelector('#inp');
	let select = document.querySelector('#sel');
	inp.addEventListener('blur', function() {
		select.selectedIndex = Number(this.value);
	});
}
{
	let select = document.querySelector('#daySelect');
	let currentDay = new Date().getDay();
	select.selectedIndex = currentDay === 0 ? 6 : currentDay - 1;
}
{
	let select = document.querySelector('select');
	for (let option of select.options) {
		option.text += ' ' + option.value;
	}
}
{
	let select = document.querySelector('select');
	for (let option of select.options) {
		if (option.selected) {
			option.text += '!';
		} else {
			option.text += '?';
		}
	}
}
{
	let select = document.querySelector('select');
	let btn = document.querySelector('button');
	btn.addEventListener('click', () => {
		select.selectedIndex = select.options.length - 1;
	});
}
{
	let select = document.querySelector('select');
	let btn = document.querySelector('button');
	btn.addEventListener('click', () => {
		console.log(select.options[select.selectedIndex].text);
		select.options[select.selectedIndex].text += '!';
	});
}
