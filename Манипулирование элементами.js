{
	let ol = document.querySelector('ol');
	let li = document.createElement('li');
	li.textContent = 'пункт';
	ol.appendChild(li);
}
{
	let button = document.querySelector('button');
	let ol = document.querySelector('ol');
	button.addEventListener('click', function() {
		let li = document.createElement('li');
		li.textContent = 'пункт';
		ol.appendChild(li);
	});
}
{
	let ol = document.querySelector('ol');
	let li = document.createElement('li');
	li.textContent = 'кликни';
	li.addEventListener('click', function() {
		this.textContent += '!';
	});
	ol.appendChild(li);
}
{
	let ol = document.querySelector('ol');
	for (let i = 1; i <= 10; i++) {
		let li = document.createElement('li');
		li.textContent = i;
		ol.appendChild(li);
	}
}
{
	let parent = document.querySelector('#parent');
	let elem = document.querySelector('#elem');
	let btn = document.querySelector('#btn');
	btn.addEventListener('click', function() {
		elem.remove();
	});
}
{
	let list = document.querySelector('ul');
	list.addEventListener('click', function(event) {
		if (event.target.tagName === 'LI') {
			event.target.remove();
		}
	});
}
{
	let ol = document.querySelector('ol');
	let startLi = document.createElement('li');
	startLi.textContent = 'start';
	ol.prepend(startLi);
	let finishLi = document.createElement('li');
	finishLi.textContent = 'finish';
	ol.append(finishLi);
}
{
	let parent = document.querySelector('#parent');
	let elem = document.querySelector('#elem');
	let newLi = document.createElement('li');
	newLi.textContent = 'new';
	parent.insertBefore(newLi, elem);
}
{
	let elem = document.querySelector('#elem');
	elem.insertAdjacentHTML('beforebegin', '<span>beforebegin</span>');
	elem.insertAdjacentHTML('afterend', '<span>afterend</span>');
	elem.insertAdjacentHTML('afterbegin', '<span>afterbegin</span>');
	elem.insertAdjacentHTML('beforeend', '<span>beforeend</span>');
}
{
	let parent = document.querySelector('#parent');
	let elem = document.querySelector('#elem');
	let clone = elem.cloneNode(true);
	parent.appendChild(clone);
}
{
	let elem = document.querySelector('#elem');
	console.log(elem.matches('p.www'));
}
{
	let parent = document.querySelector('#parent');
	let child = document.querySelector('#child');
	console.log(parent.contains(child));
}
