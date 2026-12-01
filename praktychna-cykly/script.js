for (let i = 1; i <= 10; i++) {
    console.log(i);
}

let i = 10;
while (i >= 1) {
    console.log(i);
    i--;
}
console.log("Старт!");

for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum += i;
}
console.log("Сума:", sum);

for (let i = 1; i <= 10; i++) {
    console.log("5 × " + i + " = " + (5 * i));
}

let word = "JavaScript";
for (let letter of word) {
    console.log(letter);
}

for (let i = 1; i <= 20; i++) {
    if (i === 6) {
        break;
    }
    console.log(i);
}