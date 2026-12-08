{
	let arr = [1, 2, 3, 4, 5];
	console.log(Math.max(...arr));
	console.log(Math.min(...arr));
}
{
	let arr = [1, 2, 3, 4, 5];
	console.log(Math.min(...arr));
}
{
	function func(n1, n2, n3, n4, n5) {
		return n1 + n2 + n3 + n4 + n5;
	}
	console.log(func(...[1, 2, 3, 4, 5]));
}
{
	let arr1 = [1, 2, 3];
	let arr2 = [4, 5, 6];
	let arr = ['a', ...arr1, 'b', 'c', ...arr2];
	console.log(arr);
}
{
	let arr1 = [1, 2, 3];
	let arr2 = [4, 5, 6];
	let arr = [...arr1, ...arr2];
	console.log(arr);
}
{
	let arr = [1, 2, 3];
	let clone = [...arr];
	console.log(clone);
}
{
	let obj1 = {a: 1, b: 2};
	let obj2 = {c: 3, d: 4};
	let obj = {...obj1, ...obj2};
	console.log(obj);
}
{
	let obj = {a: 1, b: 2};
	let clone = {...obj};
	console.log(clone);
}
{
	let str = 'abcde';
	let arr = [...str];
	console.log(arr);
}
{
	let str = '12345';
	let sum = [...str].map(Number).reduce((acc, curr) => acc + curr, 0);
	console.log(sum);
}
{
	let arr = [1, 2, 3, 4, 5];
	let [first, second, ...rest] = arr;
	console.log(first, second, rest);
}
{
	let obj = {a: 1, b: 2, c: 3, d: 4};
	let {a, b, ...rest} = obj;
	console.log(a, b, rest);
}
