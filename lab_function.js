// Функция для генерации массива чисел в заданном диапазоне с шагом (по умолчанию 1)
function getRange(start, end, step = 1) {
    let result = [];
    for (let i = start; i <= end; i += step) {
        result.push(i);
    }
    return result;
}

// Функция для переворота строки без использования reverse
function myReverse(str) {
    let result = '';
    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }
    return result;
}

// Функция для маскировки номера карты, скрывая средние символы
function maskCard(cardNumber, maskChar = 'X') {
    if (cardNumber.length < 10) return cardNumber; // Проверка на минимальную длину
    let firstSix = cardNumber.slice(0, 6);
    let lastFour = cardNumber.slice(-4);
    let maskedPart = maskChar.repeat(cardNumber.length - 10);
    return firstSix + maskedPart + lastFour;
}

// Тесты для проверки функций
console.log(getRange(1, 10)); // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
console.log(getRange(10, 30, 5)); // [10, 15, 20, 25, 30]
console.log(myReverse("123456789")); // "987654321"
console.log(maskCard("4815154823541789")); // "481515XXXXXX1789"
console.log(maskCard("4815154823541789", "*")); // "481515******1789"