{
	let elem = document.querySelector('#elem');
	console.log(elem.firstElementChild);
	console.log(elem.lastElementChild);
	for (let child of elem.children) {
		console.log(child);
	}
}
{
	let elem = document.querySelector('#elem');
	console.log(elem.parentElement);
}
{
	let elem = document.querySelector('#elem');
	console.log(elem.closest('div'));
	console.log(elem.closest('.www'));
}
{
	let elem = document.querySelector('#elem');
	console.log(elem.previousElementSibling);
	console.log(elem.nextElementSibling);
	console.log(elem.nextElementSibling ? elem.nextElementSibling.nextElementSibling : null);
}
{
	let elem = document.getElementById('elem');
	console.log(elem);
}
{
	let elems = document.getElementsByTagName('li');
	for (let elem of elems) {
		elem.style.color = 'red';
	}
}
{
	let elems = document.getElementsByClassName('www');
	for (let elem of elems) {
		elem.style.color = 'red';
	}
}
{
	let parent = document.querySelector('#parent');
	let elems = parent.querySelectorAll('.www');
	console.log(elems);
}
