{
	let arr = [1, 2, 3, 4, 5];
	let res = arr.map(elem => Math.sqrt(elem));
	console.log(res);
}
{
	let arr = ['a', 'b', 'c'];
	let res = arr.map(elem => elem + '!');
	console.log(res);
}
{
	let arr = ['abc', 'def'];
	let res = arr.map(elem => elem.split('').reverse().join(''));
	console.log(res);
}
{
	let arr = ['123', '456'];
	let res = arr.map(elem => elem.split('').map(Number));
	console.log(res);
}
{
	let arr = [1, 2, 3, 4, 5];
	let res = arr.map((elem, index) => elem * index);
	console.log(res);
}
{
	let arr = [1, 2, 3, 4, 5];
	let sum = 0;
	arr.forEach(elem => {
		sum += elem ** 2;
	});
	console.log(sum);
}
{
	let arr = [-1, 2, -3, 4, -5];
	let res = arr.filter(elem => elem > 0);
	console.log(res);
}
{
	let arr = [-1, 2, -3, 4, -5];
	let res = arr.filter(elem => elem < 0);
	console.log(res);
}
{
	let arr = [-1, 2, 5, 12, 10, 0];
	let res = arr.filter(elem => elem > 0 && elem < 10);
	console.log(res);
}
{
	let arr = ['hello', 'world', 'javascript', 'js'];
	let res = arr.filter(elem => elem.length > 5);
	console.log(res);
}
{
	let arr = [1, 2, 3, 4, 5, 6];
	let res = arr.filter((elem, index) => index % 2 === 0);
	console.log(res);
}
{
	let arr = [1, 2, [3, 4], 5, [6, 7]];
	let res = arr.filter(elem => !Array.isArray(elem));
	console.log(res);
}
{
	let arr = [1, 2, 3, 4, 5];
	let res = arr.every(elem => elem > 0);
	console.log(res);
}
{
	let arr = [1, 2, 3, 4, 5];
	let res = arr.every((elem, index) => elem * index < 30);
	console.log(res);
}
{
	let arr = [-1, -2, 3, -4];
	let res = arr.some(elem => elem > 0);
	console.log(res);
}
{
	let arr = [1, 2, 3, 4, 5];
	let res = arr.some((elem, index) => elem * index > 30);
	console.log(res);
}
