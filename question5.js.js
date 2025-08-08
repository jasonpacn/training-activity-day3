const rainbow = ["Blue", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow"];
const o = ["th", "st", "nd", "rd"];

for (let i = 0; i < rainbow.length; i++) {
    let suffix = o[0]; 

    if (i + 1 === 1) suffix = o[1];
    else if (i + 1 === 2) suffix = o[2];
    else if (i + 1 === 3) suffix = o[3];

    console.log((i + 1) + suffix + " choice is " + color[i] + ".");
}