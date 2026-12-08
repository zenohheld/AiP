{
	let arr = [
		['a', 'b', 'c'],
		['d', 'e', 'f'],
		['g', 'h', 'i'],
		['j', 'k', 'l']
	];
	console.log(arr[3][2]);
	console.log(arr[1][1]);
	console.log(arr[2][0]);
	console.log(arr[0][0]);
}
{
	let arr = [[1, 2], [3, 4], [5, 6]];
	let sum = arr[0][0] + arr[0][1] + arr[1][0] + arr[1][1] + arr[2][0] + arr[2][1];
	console.log(sum);
}
{
	let arr = [
		[
			[1, 2],
			[3, 4],
		],
		[
			[5, 6],
			[7, 8],
		],
	];
	let sum = 0;
	for (let sub1 of arr) {
		for (let sub2 of sub1) {
			for (let elem of sub2) {
				sum += elem;
			}
		}
	}
	console.log(sum);
}
{
	let arr = [[1, 2, 3], [4, 5], [6]];
	let sum = 0;
	for (let sub of arr) {
		for (let elem of sub) {
			sum += elem;
		}
	}
	console.log(sum);
}
{
	let arr = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]];
	let sum = 0;
	for (let sub1 of arr) {
		for (let sub2 of sub1) {
			for (let elem of sub2) {
				sum += elem;
			}
		}
	}
	console.log(sum);
}
{
	let arr = [[1, 2, 3], [4, 5], [6]];
	let sum = 0;
	for (let i = 0; i < arr.length; i++) {
		for (let j = 0; j < arr[i].length; j++) {
			sum += arr[i][j];
		}
	}
	console.log(sum);
}
{
	let arr = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]];
	let sum = 0;
	for (let i = 0; i < arr.length; i++) {
		for (let j = 0; j < arr[i].length; j++) {
			for (let k = 0; k < arr[i][j].length; k++) {
				sum += arr[i][j][k];
			}
		}
	}
	console.log(sum);
}
{
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
	console.log(arr);
}
{
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 4; j++) {
			arr[i].push('x');
		}
	}
	console.log(arr);
}
{
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 2; j++) {
			arr[i][j] = [];
			for (let k = 1; k <= 5; k++) {
				arr[i][j].push(k);
			}
		}
	}
	console.log(arr);
}
{
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
}
{
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
}
{
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
}
{
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
}
{
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
}
{
	let arr = [];
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 1; j <= 5; j++) {
			arr[i].push(j);
		}
	}
}
{
	let arr = [];
	let num = 1;
	for (let i = 0; i < 4; i++) {
		arr[i] = [];
		for (let j = 0; j < 2; j++) {
			arr[i].push(num++);
		}
	}
	console.log(arr);
}
{
	let arr = [];
	let num = 2;
	for (let i = 0; i < 4; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i].push(num);
			num += 2;
		}
	}
	console.log(arr);
}
{
	let arr = [];
	let num = 1;
	for (let i = 0; i < 2; i++) {
		arr[i] = [];
		for (let j = 0; j < 2; j++) {
			arr[i][j] = [];
			for (let k = 0; k < 2; k++) {
				arr[i][j].push(num++);
			}
		}
	}
	console.log(arr);
}
{
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i].push(k++);
		}
	}
}
{
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i].push(k++);
		}
	}
}
{
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i].push(k++);
		}
	}
}
{
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i].push(k++);
		}
	}
}
{
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i].push(k++);
		}
	}
}
{
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i].push(k++);
		}
	}
}
{
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i].push(k++);
		}
	}
}
{
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i].push(k++);
		}
	}
}
{
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i].push(k++);
		}
	}
}
{
	let arr = [];
	let k = 1;
	for (let i = 0; i < 3; i++) {
		arr[i] = [];
		for (let j = 0; j < 3; j++) {
			arr[i].push(k++);
		}
	}
}
{
	let obj = {
		key1: { key1: 1, key2: 2, key3: 3 },
		key2: { key1: 4, key2: 5, key3: 6 },
		key3: { key1: 7, key2: 8, key3: 9 }
	};
	let sum = 0;
	for (let k1 in obj) {
		for (let k2 in obj[k1]) {
			sum += obj[k1][k2];
		}
	}
	console.log(sum);
}
{
	let obj = {
		1: { 1: 'a1', 2: 'a2', 3: 'a3' },
		2: { 1: 'b1', 2: 'b2', 3: 'b3' },
		3: { 1: 'c1', 2: 'c2', 3: 'c3' }
	};
	console.log(obj[2][2]);
	console.log(obj[1][1]);
}
{
	let obj = {
		key1: { a: 1, b: 2, c: { d: 3, e: 4 }, f: 5 },
		key2: { g: 6, h: 7 }
	};
	let sum = obj.key1.a + obj.key1.b + obj.key1.c.d + obj.key1.c.e + obj.key1.f + obj.key2.g + obj.key2.h;
	console.log(sum);
}
{
	let obj = {
		1: { 1: 11, 2: 12, 3: 13 },
		2: { 1: 21, 2: 22, 3: 23 },
		3: { 1: 24, 2: 25, 3: 26 }
	};
	let sum = 0;
	for (let key in obj) {
		let sub = obj[key];
		for (let subKey in sub) {
			sum += sub[subKey];
		}
	}
	console.log(sum);
}
{
	let obj = {
		1: {
			1: { 1: 111, 2: 112, 3: 113 },
			2: { 1: 121, 2: 122, 3: 123 }
		},
		2: {
			1: { 1: 211, 2: 212, 3: 213 },
			2: { 1: 221, 2: 222, 3: 223 }
		}
	};
	let sum = 0;
	for (let k1 in obj) {
		for (let k2 in obj[k1]) {
			for (let k3 in obj[k1][k2]) {
				sum += obj[k1][k2][k3];
			}
		}
	}
	console.log(sum);
}
{
	let students = {
		'group1': ['name11', 'name12', 'name13'],
		'group2': ['name21', 'name22', 'name23'],
		'group3': ['name31', 'name32', 'name33']
	};
	console.log(students['group3'][0]);
}
{
	let data = {
		1: ['data11', 'data12', 'data13'],
		2: ['data21', 'data22', 'data23'],
		3: ['data31', 'data32', 'data33']
	};
	for (let key in data) {
		for (let elem of data[key]) {
			console.log(elem);
		}
	}
}
{
	let data = [
		{ 1: 'data11', 2: 'data12', 3: 'data13' },
		{ 1: 'data21', 2: 'data22', 3: 'data23' },
		{ 1: 'data31', 2: 'data32', 3: 'data33' }
	];
	for (let obj of data) {
		for (let key in obj) {
			console.log(obj[key]);
		}
	}
}
{
	let data = [
		{ 1: ['data111', 'data112', 'data113'], 2: ['data121', 'data122', 'data123'] },
		{ 1: ['data211', 'data212', 'data213'], 2: ['data221', 'data222', 'data223'] },
		{ 1: ['data311', 'data312', 'data313'], 2: ['data321', 'data322', 'data323'] }
	];
	for (let obj of data) {
		for (let key in obj) {
			for (let elem of obj[key]) {
				console.log(elem);
			}
		}
	}
}
{
	let employees = [
		{ name: 'name1', salary: 300 },
		{ name: 'name2', salary: 400 },
		{ name: 'name3', salary: 500 }
	];
	for (let emp of employees) {
		console.log(emp.name + ' - ' + emp.salary);
	}
}
{
	let employees = [
		{ name: 'name1', salary: 300 },
		{ name: 'name2', salary: 400 },
		{ name: 'name3', salary: 500 }
	];
	let sum = 0;
	for (let emp of employees) {
		sum += emp.salary;
	}
	console.log(sum);
}
{
	let employees = [
		{ name: 'name1', salary: 300, age: 28 },
		{ name: 'name2', salary: 400, age: 19 },
		{ name: 'name3', salary: 500, age: 25 },
		{ name: 'name4', salary: 600, age: 32 }
	];
	let sum = 0;
	for (let emp of employees) {
		if (emp.age >= 26) {
			sum += emp.salary;
		}
	}
	console.log(sum);
}
{
	let affairs = {
		'2018': {
			11: {
				29: ['name111', 'name112', 'name113'],
				30: ['name121', 'name122', 'name123']
			},
			12: {
				30: ['name211', 'name212', 'name213'],
				31: ['name221', 'name222', 'name223']
			}
		},
		'2019': {
			12: {
				29: ['name311', 'name312', 'name313'],
				30: ['name321', 'name322', 'name323'],
				31: ['name331', 'name332', 'name333']
			}
		}
	};
	let year = '2019';
	let month = 12;
	let day = 31;
	console.log(affairs[year][month][day]);
}
{
	let obj = {
		key1: { key2: '12', key3: '13' },
		key2: { key4: '24', key5: '25' }
	};
	let key1 = 'key2';
	let key2 = 'key4';
	console.log(obj[key1][key2]);
}
{
	let obj = {
		key1: { key2: '12', key3: '13' },
		key2: { key4: '24', key5: '25' }
	};
	let key1 = 'key2';
	let key2 = 'key4';
	console.log(obj[key1][key2]);
}
{
	let obj = {
		key1: { key2: '12', key3: '13' },
		key2: { key4: '24', key5: '25' }
	};
	let key1 = 'key2';
	let key2 = 'key4';
	console.log(obj[key1][key2]);
}
{
	let obj = {
		key1: { key2: '12', key3: '13' },
		key2: { key4: '24', key5: '25' }
	};
	let key1 = 'key2';
	let key2 = 'key4';
	console.log(obj[key1][key2]);
}
{
	let employees = [
		{ name: 'name1', salary: 300, age: 28 },
		{ name: 'name2', salary: 400, age: 29 },
		{ name: 'name3', salary: 500, age: 30 }
	];
	employees.push({ name: 'name4', salary: 600, age: 31 });
}
{
	let affairs = {
		'2019-12-28': ['data11', 'data12', 'data13'],
		'2019-12-29': ['data21', 'data22', 'data23'],
		'2019-12-30': ['data31', 'data32', 'data33']
	};
	affairs['2019-12-29'].push('data24');
	affairs['2019-12-31'] = ['data41', 'data42'];
}
{
	let students = {
		'group1': {
			'subgroup11': ['student111', 'student112', 'student113'],
			'subgroup12': ['student121', 'student122', 'student123']
		},
		'group2': {
			'subgroup21': ['student211', 'student212', 'student213'],
			'subgroup22': ['student221', 'student222', 'student223']
		},
		'group3': {
			'subgroup31': ['student311', 'student312', 'student313'],
			'subgroup32': ['student321', 'student322', 'student323']
		}
	};
	students['group1']['subgroup11'].push('student114');
	students['group1']['subgroup13'] = [];
	students['group4'] = {
		'subgroup41': ['student411', 'student412']
	};
}
