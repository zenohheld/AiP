{
	setInterval(function() {
		console.log('!');
	}, 3000);
}
{
	let i = 100;
	setInterval(function() {
		console.log(i--);
	}, 1000);
}
{
	let i = 10;
	let timerId = setInterval(function() {
		console.log(i--);
		if (i < 0) {
			clearInterval(timerId);
		}
	}, 1000);
}
{
	let startBtn = document.querySelector('#start');
	let timerId;
	startBtn.addEventListener('click', function() {
		let i = 100;
		timerId = setInterval(function() {
			console.log(i--);
		}, 1000);
	});
}
{
	let startBtn = document.querySelector('#start');
	let stopBtn = document.querySelector('#stop');
	let timerId;
	startBtn.addEventListener('click', function() {
		let i = 100;
		timerId = setInterval(function() {
			console.log(i--);
		}, 1000);
		this.disabled = true;
	});
	stopBtn.addEventListener('click', function() {
		clearInterval(timerId);
		startBtn.disabled = false;
	});
}
{
	let p = document.querySelector('p');
	let timerId = setInterval(function() {
		p.textContent = Number(p.textContent) + 1;
	}, 1000);
}
{
	let p = document.querySelector('p');
	let timerId = setInterval(function() {
		p.textContent = Number(p.textContent) - 1;
		if (Number(p.textContent) <= 0) {
			clearInterval(timerId);
		}
	}, 1000);
}
{
	let input = document.querySelector('input');
	let timerId = setInterval(function() {
		input.value = Number(input.value) - 1;
		if (Number(input.value) <= 0) {
			clearInterval(timerId);
		}
	}, 1000);
}
{
	let elem = document.querySelector('#elem');
	elem.addEventListener('click', function() {
		let self = this;
		setInterval(function() {
			self.value = Number(self.value) + 1;
		}, 1000);
	});
}
{
	setTimeout(function() {
		console.log('прошло 10 секунд');
	}, 10000);
}
{
	let i = 0;
	function timer() {
		setTimeout(function() {
			console.log(i++);
			timer();
		}, 1000);
	}
	timer();
}
