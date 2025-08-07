"use strict";
function processInput(input) {
    if (typeof input === 'string') {
        if (!isNaN(Number(input))) {
            const num = Number(input);
            console.log(num * num);
        }
        else {
            const letter = input.match(/[a-zA-Z]/);
            console.log(letter + " ký tự chữ cái");
        }
    }
    else if (typeof input === 'number') {
        if (isPrime(input)) {
            console.log(input + " là số nguyên tố");
        }
        else {
            console.log(input + " không phải là số nguyên tố");
        }
    }
    else if (typeof input === 'boolean') {
        if (input) {
            console.log("Giá trị là true - tiến hành xử lý");
        }
        else {
            console.log("Giá trị là false - dừng xử lý");
        }
    }
}
function isPrime(num) {
}
