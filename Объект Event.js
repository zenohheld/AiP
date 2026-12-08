{
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function(event) {
		console.log(event);
	});
}
{
	let elem = document.querySelector('#elem');
	elem.addEventListener('mousemove', function(event) {
		elem.innerHTML = event.clientX + ' : ' + event.clientY;
	});
}
{
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function(event) {
		console.log(event.type);
	});
}
{
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function(event) {
		console.log(event.target);
	});
}
{
	let input = document.querySelector('input');
	input.addEventListener('keydown', function(event) {
		console.log(event.key, event.code);
	});
}
{
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function(event) {
		if (event.ctrlKey) {
			console.log('нажат Ctrl');
		}
		if (event.altKey) {
			console.log('нажат Alt');
		}
		if (event.shiftKey) {
			console.log('нажат Shift');
		}
	});
}
{
	let link = document.querySelector('a');
	link.addEventListener('click', function(event) {
		event.preventDefault();
		console.log('переход отменен');
	});
}
{
	let elem1 = document.querySelector('#elem1');
	let elem2 = document.querySelector('#elem2');
	let elem3 = document.querySelector('#elem3');
	elem1.addEventListener('click', function() { console.log('зеленый'); });
	elem2.addEventListener('click', function() { console.log('голубой'); });
	elem3.addEventListener('click', function(event) {
		event.stopPropagation();
		console.log('красный');
	});
}
{
	let list = document.querySelector('ul');
	list.addEventListener('click', function(event) {
		if (event.target.tagName === 'LI') {
			event.target.textContent += '!';
		}
	});
}
{
	let list = document.querySelector('ul');
	list.addEventListener('click', function(event) {
		let li = event.target.closest('li');
		if (li) {
			li.innerHTML += '<i>!</i>';
		}
	});
}
