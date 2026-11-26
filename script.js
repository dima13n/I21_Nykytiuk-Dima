"use strict";

console.log("JavaScript успішно підключено!");

// Завдання 2
const name = "Діма";
const age = 16;
const averageGrade = 10.5;
const isStudent = true;

let value;
const emptyValue = null;
const bigNumber = 12345678901234567890n;
const id = Symbol("id");

console.log(name, typeof name);
console.log(age, typeof age);
console.log(averageGrade, typeof averageGrade);
console.log(isStudent, typeof isStudent);
console.log(value, typeof value);
console.log(emptyValue, typeof emptyValue);
console.log(bigNumber, typeof bigNumber);
console.log(id, typeof id);

// Завдання 3
console.log("125", Number("125"), typeof "125", typeof Number("125"));
console.log("15.75", Number("15.75"), typeof "15.75", typeof Number("15.75"));
console.log(250, String(250), typeof 250, typeof String(250));
console.log(true, String(true), typeof true, typeof String(true));
console.log("false", Boolean("false"), typeof "false", typeof Boolean("false"));
console.log(0, Boolean(0), typeof 0, typeof Boolean(0));
console.log(1, Boolean(1), typeof 1, typeof Boolean(1));
console.log(null, Number(null), typeof null, typeof Number(null));
console.log("45px", Number("45px"), typeof "45px", typeof Number("45px"));
console.log("12.5kg", Number("12.5kg"), typeof "12.5kg", typeof Number("12.5kg"));

// Завдання 4
const first = "25";
const second = "5";

const a = Number(first);
const b = Number(second);

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log("25" + "5");

// Завдання 5
console.log(Number("hello"));
console.log(Number(""));
console.log(Boolean("0"));
console.log(Boolean(""));
console.log(String(null));
console.log("10" + 5);
console.log("10" - 5);
console.log(typeof null);