//
console.log("==============================================================================================");
//Task 1:
console.log("Task 1 starts here.");

    //Function add:
const add = (num1, num2) => {
return num1 + num2;
}

//Function subtract:
const subtract = (num1, num2) => {
return num1 - num2;
}

//Function multiple:
const multiple = (num1, num2) => {
return num1 * num2;
}

//Function divide:
const divide = (num1, num2) => {
return num1 / num2;
}

//call function add(num1, num2);
console.log("Sum:", add(100,5));
//call function subtract(num1,num2);
console.log("Difference:", subtract(100, 5));
//call function multiple(num1,num2);
console.log("Product:", multiple(100, 5));
//call function divide(num1,num2);
console.log("Quotient", divide(100, 5));

//End of task 1
console.log("==============================================================================================");

//Task 2:
console.log("Task 2 starts here.");

//Function greet:
const greet = (firstName, lastName) => {
    return `Hello. How are you, ${firstName} ${lastName}?`;
}
//Call function greet(firstName,Lastname):
console.log(greet('Jeremie', 'Ilagan'));

//Variable declaration for function calculateArea:
let rectangleLenght = 20;
let rectangleWidth = 50;

//Function calculateArea:
const calculateArea = (length, width) => {
    return length * width;
}

console.log("Rectangle's area:",calculateArea(rectangleLenght, rectangleWidth));
console.log("Rectangle's area:",calculateArea(100, 500));

//Variable declartion for function celciusToFahrenheit:
let celsiusDegree;

//Function celciusToFahrenheit:
const celsiusToFahrenheit = (degreeCelsius) => {
    const constantFormula1 = 9 / 5;
    const constantDegrees = 32;
    const fahrenheitDegree = (degreeCelsius * constantFormula1) + constantDegrees;
    return fahrenheitDegree
}

//Call function celsiusToFahrenheit(degreeCelsius)
celsiusDegree = 100;
console.log(`${celsiusDegree}°C is equal to ${celsiusToFahrenheit(celsiusDegree)}°F when converted.`);
console.log(`1000°C is equal to ${celsiusToFahrenheit(1000)}°F when converted.`);

//End of task 2
console.log("==============================================================================================");

//Task 3:
console.log("Task 3 starts here.");
//Variable declaration for function incrementCounter() and decrementCounter();
let number1 = 0;

//Function incrementCounter(num1);
const incrementCounter = (num1) => {
    num1++;
    return num1;
}

const decrementCounter = (num1) => {
    num1--;
    return num1;
}

//Call incrementCounter();
console.log(`${number1} when ++incremented results to ${incrementCounter(number1)}`);
console.log(`99 when ++incremented results to ${incrementCounter(99)}`);

//Call decrementCounter();
console.log(`${number1} when --decremented results to ${decrementCounter(number1)}`);
console.log(`99 when -decremented results to ${decrementCounter(99)}`);

//End of task 3
console.log("==============================================================================================");

//Task 4:
console.log("Task 4 starts here.");
//Declaration of variables for function isAdult
let myAge = 29;
let myBrothersAge = 17;
let myCitizenship = 'Filipino';
let myWifesAge = 29;
let myWifesCitizenship = 'Japanese';
//Function isAdult(age);
const isAdult = (age) => {
    if (age >= 18) {
        return true;
    } else {
        return false;
    }
}

console.log(`19 is an adult age: ${isAdult(19)}`);
console.log(`My age, 29, is an adult age: ${isAdult(myAge)}`);
console.log(`My brother's age, 19, is an adult age: ${isAdult(myBrothersAge)}`);

// Function canVote();
const canVote = (age, isCitizen) => {
    const validCitizen = 'Filipino';
    if (age >= 18 && isCitizen == validCitizen) {
        console.log("You can vote since you're already an adult and a Filipino.");
        return true;
    } else {
        console.log("You are not allowed to vote due to invalid age and/or citizenship.");
        return false;
    }
}

// Call function canVote(age, isCitizen);
console.log(canVote(myAge, myCitizenship));
console.log(canVote(myWifesAge, myWifesCitizenship));

//Assign the value of myCitizenship to myWifesCitizenship and call function canVote();
myWifesCitizenship = myCitizenship;
console.log(canVote(myWifesAge, myWifesCitizenship));

//Variable declaration for function isInRange();
let amount = 75;
const minAmount = 75;
const maxAmount = 100;
    
//Function isInRange();
const isInRange = (num, min, max) => {
    if (num >= min && num <= max) {
        console.log(`Current amount (${num}) is in range (${min} to ${max}).`);
        return true;
    } else {
        console.log(`Current amount (${num}) is out of range (${min} to ${max}).`);
        return false;
    }
}

//Current amount is at 75
console.log(isInRange(amount, minAmount, maxAmount));

//Assign amount with new value 74.
amount = 74;
console.log(isInRange(amount, minAmount, maxAmount));

//Assign amount with new value 80.
amount = 80;
console.log(isInRange(amount, minAmount, maxAmount));


//Assign amount with new value 100.
amount = 100;
console.log(isInRange(amount, minAmount, maxAmount));

//Assign amount with new value 101.
amount = 101;
console.log(isInRange(amount, minAmount, maxAmount));

//End of task 4
console.log("==============================================================================================");

//Task 5:
console.log("Task 5 starts here.");
//Variable declaration for function applyDiscount
let currentPrice = 100;
const discountPercent = 0.20;
const discountedAmount = currentPrice * discountPercent;

//Function applyDiscount();
const applyDiscount = (price, discount) => {
    return console.log(price -= discount);
//    return price -= discount;
}

applyDiscount(currentPrice,discountedAmount);

currentPrice += 100;
applyDiscount(currentPrice,discountedAmount);

//Variable declaration for function qualifiesForFreeShipping();
const orderAmount1 = 50;
const orderAmount2 = 60;
const orderAmount3 = 20
let totalAmount = orderAmount1 + orderAmount2;

//Function qualifiesForFreeShipping();
const qualifiesForFreeShipping = (total) => {
    if (total >= 100) {
        return true;
    } else{
        return false;
    }
}

console.log(`Does Total amount ${totalAmount} qualifies for free shipping? ${qualifiesForFreeShipping(totalAmount)}`);

totalAmount = orderAmount1 + orderAmount3;
console.log(`Does Total amount ${totalAmount} qualifies for free shipping? ${qualifiesForFreeShipping(totalAmount)}`);

//Variable declaration for function processOrder();
let isActiveMember = false;
let currPrice = 100;
const currDiscountPercent = 0.20;
const currDiscountAmount = currPrice * currDiscountPercent;

//Function processOrder();
const processOrder = (price, discount, isMember) => {
    price -= discount;
    if (price >= 100 || isMember == true) {
        return (`Final price: ${price}. Free shipping: true.`);
    } else {
        return (`Final price: ${price}. Free shipping: false.`);
    }
}

console.log(processOrder(currPrice,currDiscountAmount,isActiveMember));

currPrice += 20;
console.log(processOrder(currPrice,currDiscountAmount,isActiveMember));
//End of task 5
console.log("==============================================================================================");