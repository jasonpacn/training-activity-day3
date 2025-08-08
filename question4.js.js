function calculatePerimeter(a, b, c) {
    //calculation of perimeter (Perimeter=a+b+c)
    return a + b + c;
}

var side1 = 5;
var side2 = 10;
var side3 = 15;

var perimeter = calculatePerimeter(side1, side2, side3);
console.log("Perimeter of the triangle with sides " + side1 + ", " + side2 + ", and " + side3 + " is: " + perimeter);
