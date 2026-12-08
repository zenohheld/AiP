let obj = {1: 'Понедельник', 2: 'Вторник', 3: 'Среда', 4:'Четверг', 5:'Пятница', 6:'Суббота',7:'Воскресенье'};
console.log(obj[1]);
console.log(obj[2]);
console.log(obj[3]);
console.log(obj[4]);
console.log(obj[5]);
console.log(obj[6]);
console.log(obj[7]);

obj = {
    1: 'январь',
    2: 'февраль',
    3: 'март',
    4: 'апрель',
    5: 'май',
    6: 'июнь',
    7: 'июль',
    8: 'август',
    9: 'сентябрь',
    10: 'октябрь',
    11: 'ноябрь',
    12: 'декабрь'
};

console.log(obj);

let user = {
    name: 'Иван',
    surname: 'Иванов',
    patronymic: 'Иванович'
};

console.log(user.surname + ' ' + user.name + ' ' + user.patronymic);

let date = {
    year: 2026,
    month: 10,
    day: 11
};

console.log(date.year + '-' + date.month + '-' + date.day);
obj = {x: 1, y: 2, z: 3};

obj.x = obj.x ** 2;
obj.y = obj.y ** 2;
obj.z = obj.z ** 2;

console.log(obj);

let obj1 = {1: 'a', 2: 'b', 3: 'c'};
let obj2 = {3: 'c', 1: 'a', 2: 'b'};

console.log(obj1[1]); 
console.log(obj1[2]); 
console.log(obj1[3]); 

console.log(obj2[1]); 
console.log(obj2[2]); 
console.log(obj2[3]);

obj = {x: 1, y: 2, z: 3};

let keys = Object.keys(obj);

console.log(keys);

obj = {x: 1, y: 2, z: 3};

console.log(Object.keys(obj).length);

obj = {x: 1, y: 2, z: 3};

key = 'y';

console.log(obj[key]);

 key = 'x';

 obj = {
  [key]: 1,
  y: 2,
  z: 3
};

console.log(obj);
let key1 = 'x';
let key2 = 'y';
let key3 = 'z';

 obj = {
  [key1]: 1,
  [key2]: 2,
  [key3]: 3
};

console.log(obj);
const arr = [1, 2, 3, 4, 5];
const res = arr[1] + arr[2];

console.log(res);
obj = {x: 1, y: 2, z: 3};
console.log(obj['x']);
obj = {x: 1, y: 2, z: 3};
key = 'x';

console.log(obj[key]);

obj = {x: 1, y: 2, z: 3};
let sum = obj['x'] + obj['y'] + obj['z'];

console.log(sum); 
obj = {x: 1, y: 2, z: 3};
console.log(Object.keys(obj).length);