{
	let elem = document.querySelector('#elem');
	console.log(elem.lastChild, elem.lastElementChild);
	console.log(elem.nextSibling, elem.nextElementSibling);
	console.log(elem.previousSibling, elem.previousElementSibling);
}
{
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		console.log(node);
	}
}
{
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		console.log(node.nodeName);
	}
}
{
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		console.log(node.nodeType);
	}
}
{
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		console.log(node.textContent);
	}
}
{
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		if (node.nodeType === 3 || node.nodeType === 8) {
			console.log(node.textContent);
		}
	}
}
{
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		if (node.nodeType === 3) {
			console.log(node.textContent);
		}
	}
}
{
	let elem = document.querySelector('#elem');
	for (let node of elem.childNodes) {
		node.textContent += node.nodeType;
	}
}
