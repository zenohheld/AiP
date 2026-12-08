{
	let elem = document.querySelector('#elem');
	elem.style.width = '100px';
	elem.style.height = '100px';
	elem.style.border = '1px solid black';
}
{
	let elem = document.querySelector('#elem');
	elem.style.backgroundColor = 'red';
}
{
	let elem = document.querySelector('#elem');
	elem.style.cssFloat = 'right';
}
{
	let elem = document.querySelector('#elem');
	let btnAdd = document.querySelector('#btnAdd');
	let btnRemove = document.querySelector('#btnRemove');
	let btnToggle = document.querySelector('#btnToggle');
	btnAdd.addEventListener('click', () => elem.classList.add('colored'));
	btnRemove.addEventListener('click', () => elem.classList.remove('colored'));
	btnToggle.addEventListener('click', () => elem.classList.toggle('colored'));
}
