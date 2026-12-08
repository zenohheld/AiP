{
	let date = new Date();
	console.log(date.getDate());
	console.log(date.getMonth());
	console.log(date.getFullYear());
}
{
	let date = new Date();
	let d = String(date.getDate()).padStart(2, '0');
	let m = String(date.getMonth() + 1).padStart(2, '0');
	let y = date.getFullYear();
	console.log(`${d}.${m}.${y}`);
}
{
	let date = new Date();
	console.log(date.getDay());
}
{
	let date = new Date();
	let day = date.getDay();
	if (day === 0 || day === 6) {
		console.log('выходной');
	} else {
		console.log('рабочий');
	}
}
{
	let date = new Date();
	let day = date.getDay();
	let daysToSunday = day === 0 ? 0 : 7 - day;
	console.log(daysToSunday);
}
{
	let date = new Date(1995, 11, 17);
	let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
	console.log(days[date.getDay()]);
}
{
	let date = new Date(2025, 0, 1);
	console.log(date.getTime());
}
{
	let date1 = new Date(1988, 2, 1);
	let date2 = new Date(2000, 0, 10);
	let diffDays = (date2 - date1) / (1000 * 60 * 60 * 24);
	console.log(Math.floor(diffDays));
}
{
	let birth = new Date(1995, 5, 15);
	let now = new Date();
	let months = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());
	console.log(months);
}
{
	let date1 = new Date(2000, 8, 1);
	let date2 = new Date(2010, 1, 15);
	let diffMs = date2 - date1;
	console.log(diffMs);
	console.log(Math.floor(diffMs / (1000 * 60 * 60 * 24)));
	console.log(Math.floor(diffMs / (1000 * 60 * 60 * 24 * 30.4375)));
	console.log(Math.floor(diffMs / (1000 * 60 * 60 * 24 * 365.25)));
}
{
	function getLastDay(year, month) {
		return new Date(year, month + 1, 0).getDate();
	}
	console.log(getLastDay(2020, 1));
}
{
	let lastDayDate = new Date(2025, 5, 0);
	let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
	console.log(days[lastDayDate.getDay()]);
}
{
	function isLeap(year) {
		return new Date(year, 2, 0).getDate() === 29;
	}
	console.log(isLeap(2024));
}
{
	function checkDate(year, month, day) {
		let date = new Date(year, month, day);
		return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day;
	}
	console.log(checkDate(2025, 1, 29));
	console.log(checkDate(2024, 1, 29));
}
{
	let now = new Date();
	let endOfYear = new Date(now.getFullYear(), 11, 31);
	let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
	console.log(days[endOfYear.getDay()]);
}
{
	let now = new Date();
	let prevMonth = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
	let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
	console.log(days[prevMonth.getDay()]);
}
{
	let now = new Date();
	let endOfNextYear = new Date(now.getFullYear() + 1, 11, 31);
	let days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
	console.log(days[endOfNextYear.getDay()]);
}
{
	let now = new Date();
	let date1 = new Date(now.getFullYear(), 0, 1);
	let date2 = new Date(now.getFullYear(), 8, 10);
	console.log((date2 - date1) / (1000 * 60 * 60 * 24));
}
{
	let now = new Date();
	let date1 = new Date(now.getFullYear(), now.getMonth(), 20);
	let date2 = new Date(now.getFullYear(), now.getMonth() + 1, 10);
	console.log((date2 - date1) / (1000 * 60 * 60 * 24));
}
{
	let now = new Date();
	let startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0);
	let secondsPassed = Math.floor((now - startOfDay) / 1000);
	console.log(secondsPassed);
}
{
	let now = new Date();
	let endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
	let secondsLeft = Math.floor((endOfDay - now) / 1000);
	console.log(secondsLeft);
}
{
	let now = new Date();
	let nextYear = new Date(now.getFullYear() + 1, 0, 1);
	let daysLeft = Math.floor((nextYear - now) / (1000 * 60 * 60 * 24));
	console.log(daysLeft);
}
{
	let now = new Date();
	let countFridays13 = 0;
	for (let month = 0; month < 12; month++) {
		let d = new Date(now.getFullYear(), month, 13);
		if (d.getDay() === 5) {
			countFridays13++;
		}
	}
	console.log(countFridays13);
}
{
	let date1 = '2020-11-30';
	let date2 = '2020-12-01';
	if (date1 > date2) {
		console.log('date1 больше');
	} else {
		console.log('date2 больше');
	}
}
{
	let date1 = '09-21';
	let date2 = '03-15';
	if (date1 > date2) {
		console.log('date1 больше');
	} else {
		console.log('date2 больше');
	}
}
{
	function getZodiac(month, day) {
		let signs = [
			{sign: 'Козерог', m: 1, d: 20},
			{sign: 'Водолей', m: 2, d: 19},
			{sign: 'Рыбы', m: 3, d: 20},
			{sign: 'Овен', m: 4, d: 20},
			{sign: 'Телец', m: 5, d: 21},
			{sign: 'Близнецы', m: 6, d: 21},
			{sign: 'Рак', m: 7, d: 22},
			{sign: 'Лев', m: 8, d: 21},
			{sign: 'Дева', m: 9, d: 23},
			{sign: 'Весы', m: 10, d: 23},
			{sign: 'Скорпион', m: 11, d: 22},
			{sign: 'Стрелец', m: 12, d: 22},
			{sign: 'Козерог', m: 12, d: 31}
		];
		for (let item of signs) {
			if (month < item.m || (month === item.m && day <= item.d)) {
				return item.sign;
			}
		}
		return 'Козерог';
	}
	console.log(getZodiac(5, 15));
}
{
	let now = new Date();
	let noon = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
	if (now > noon) {
		console.log('полдень уже был');
	} else {
		console.log('полдень еще не наступил');
	}
}
