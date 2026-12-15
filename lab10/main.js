let n1 = Number(prompt("Завдання 1. Введіть розмір ромба n:"));
let diamond = "";

for (let i = 1; i <= n1; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += j;
    }
    for (let j = i - 1; j >= 1; j--) {
        row += j;
    }
    diamond += row + "\n";
}

for (let i = n1 - 1; i >= 1; i--) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += j;
    }
    for (let j = i - 1; j >= 1; j--) {
        row += j;
    }
    diamond += row + "\n";
}
console.log(diamond);

let n2 = Number(prompt("Завдання 2. Введіть кількість членів ряду n:"));
let sum1 = 0;
let series1 = "";

for (let i = 1; i <= n2; i++) {
    sum1 += 1 / i;
    series1 += (i === 1) ? "1" : ` + 1/${i}`;
}
console.log("Ряд:", series1);
console.log("Сума ряду S =", sum1);

let secret = Math.floor(Math.random() * 20) + 1;
let guess;

do {
    guess = Number(prompt("Завдання 3. Вгадайте число від 1 до 20:"));
    if (guess < secret) {
        alert("Загадане число більше");
    } else if (guess > secret) {
        alert("Загадане число менше");
    } else if (guess === secret) {
        alert("Вітаю! Ви вгадали число " + secret);
    }
} while (guess !== secret);
