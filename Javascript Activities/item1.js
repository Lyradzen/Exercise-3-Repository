var number = 789;
function numberToWords(number) {
    if (number < 1 || number > 999 || isNaN(number)) {
        return "Please enter a number between 1 and 999 only.";
    }

    let ones = [
        "", "One", "Two", "Three", "Four",
        "Five", "Six", "Seven", "Eight", "Nine"
    ];

    let tens = [
        "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen",
        "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"
    ];

    let tys = [
        "", "", "Twenty", "Thirty", "Forty",
        "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
    ];

    let words = "";

    if (number >= 100) {
        words += ones[Math.floor(number / 100)] + " Hundred ";
        number = number % 100;
    }


    if (number >= 10 && number < 20) {
        words += tens[number - 10];
    } else {
        if (number >= 20) {
            words += tys[Math.floor(number / 10)] + " ";
        }
        words += ones[number % 10];
    }

    return words.trim();
}
console.log(numberToWords(number));
