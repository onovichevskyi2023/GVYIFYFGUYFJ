function calculateSum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
console.log("Сума від 1 до 5:", calculateSum(5));

const multiply = function(a, b) {
    return a * b;
};
console.log("Множення 4 * 6:", multiply(4, 6));

const power = (a, b) => a ** b;
console.log("2 у степені 3:", power(2, 3));

function harmonicSeries(n) {
    if (n === 1) {
        return 1;
    }
    return (1 / n) + harmonicSeries(n - 1);
}
console.log("Гармонійний ряд (n = 4):", harmonicSeries(4));

function createMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
}
const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log("Подвоєння 7:", double(7));
console.log("Потроєння 7:", triple(7));

function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}
const mySet1 = new Set([10, 20, 30, 40]);
processSet(mySet1, (item) => console.log("Елемент множини * 2:", item * 2));
