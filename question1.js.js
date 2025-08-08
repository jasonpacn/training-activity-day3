function numToWords(number) {
    const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
    const teens = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", 
                   "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
    const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

    let word = "";

    //validation to ensure that only cater the number range above
    if (number < 1 || number > 999) {
        return "Invalid input. Please enter a number between 1 and 999 only.";
    }


    //for hundreds
    const hundreds = (number / 100) | 0;
    if (hundreds > 0) {
        word += ones[hundreds] + " Hundred ";
        number %= 100;
    }



    //for teens
    if (number >= 10 && number < 20) {
        word += teens[number - 10];
    } else {
        const tensDigit = (number / 10) | 0;
        const onesDigit = number % 10;

        //for tens
        if (tensDigit > 0) {
            word += tens[tensDigit];
        }
        //for ones
        if (onesDigit > 0) {
            word += (tensDigit > 0 ? " " : "") + ones[onesDigit];
        }
    }

    return word.slice();
}


var number = 789;
console.log(numToWords(number)); 
