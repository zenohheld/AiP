{
	function setText(elem, text) {
		elem.textContent = text;
	}
	setText(document.querySelector('#elem'), 'новое');
}
{
	function setAttr(elem, name, value) {
		elem.setAttribute(name, value);
	}
	setAttr(document.querySelector('#elem'), 'title', 'tooltip');
}
{
	function appendText(elem, text) {
		elem.textContent += text;
	}
	let paragraphs = document.querySelectorAll('p');
	for (let p of paragraphs) {
		appendText(p, '!');
	}
}
{
	function setValue(input, val) {
		input.value = val;
	}
	setValue(document.querySelector('input'), 'test');
}
{
	function appendElem(parent, text) {
		let li = document.createElement('li');
		li.textContent = text;
		parent.appendChild(li);
	}
	appendElem(document.querySelector('ul'), 'new item');
}
{
	function createTable(rows, cols, parent) {
		let table = document.createElement('table');
		for (let i = 0; i < rows; i++) {
			let tr = document.createElement('tr');
			for (let j = 0; j < cols; j++) {
				let td = document.createElement('td');
				tr.appendChild(td);
			}
			table.appendChild(tr);
		}
		parent.appendChild(table);
	}
	createTable(3, 4, document.body);
}
{
	function createTable(rows, cols) {
		let table = document.createElement('table');
		for (let i = 0; i < rows; i++) {
			let tr = document.createElement('tr');
			for (let j = 0; j < cols; j++) {
				let td = document.createElement('td');
				tr.appendChild(td);
			}
			table.appendChild(tr);
		}
		return table;
	}
	document.body.appendChild(createTable(3, 4));
}
{
	function createTableByArr(arr) {
		let table = document.createElement('table');
		for (let sub of arr) {
			let tr = document.createElement('tr');
			for (let elem of sub) {
				let td = document.createElement('td');
				td.textContent = elem;
				tr.appendChild(td);
			}
			table.appendChild(tr);
		}
		return table;
	}
	document.body.appendChild(createTableByArr([[1, 2], [3, 4]]));
}
