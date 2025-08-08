function printX(h) {

    for (let i = 0; i < h; i++) {
        let l = "";
        for (let j = 0; j < h; j++) {
            if (j === i || j === h - 1 - i) {
                l += "*";
            } else {
                l += " ";
            }
        }
        console.log(l);
    }
}

var h = 5;
printX(h);
