function printPattern(height) {

    let i = height;
    let spaces = 0;

    while (i > 0) {
        let line = "";

        //add leading spaces to shift asterisks to the right
        for (let s = 0; s < spaces; s++) {
            line += "  ";
        }

        //add asterisks
        for (let j = 0; j < i; j++) {
            line += "* ";
        }

        console.log(line.slice());
        i--;
        spaces++;
    }
}


var height = 5;
printPattern(height);
