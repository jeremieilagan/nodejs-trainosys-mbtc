console.log("=====================================================");
console.log("Task 1:");

// Task 1:
//Variable declaration for function checkEligibility(age); 

let votersAge = 18;

//Function checkEligibility(age);
const checkEligibility = (age) => {
    if (age >= 18) {
        return console.log("You are eligible to vote.");
    } else {
        return console.log("You are NOT eligible to vote yet.");
    }
}

//Call function checkEligibility(age);
// Age is currently at 18.
checkEligibility(votersAge);

// Age is reassigned with 17.
votersAge = 17;
checkEligibility(votersAge);

console.log("=====================================================");
console.log("Task 2:");

//Task 2:
//Variable declaration for compareNumbers(num1, num2);
let number1 = 20;
let number2 = 10;

//Function compareNumbers(num1, num2);
const compareNumbers = (num1, num2) => {
    if (num1 > num2) {
        return console.log(`Number1 (${num1}) is greater than Number2 (${num2}).`);
    } else if (num2 > num1) {
        return console.log(`Number2 (${num2}) is greater than Number1(${num1}).`);
    } else {
        return console.log(`Both numbers Number1 (${num1}) and Number2 (${num2}) are equals.`);
    }
}

//Call function compareNumbers(num1, num2);
compareNumbers(number1, number2);

// assign number1 with 5
number1 = 5;
compareNumbers(number1, number2);

// assign number1 with 10
number1 = 10;
compareNumbers(number1, number2);

console.log("=====================================================");
console.log("Task 3:");

//Task 3
//Variable declaration for function temperatureCheck(temperature);
let celsiusTemp = 100;

//Function temperatureCheck(temperature);
const temperatureCheck = (temperature) => {
    switch (true) {
        case (temperature < 0):
            return console.log("It's freezing!");
        break;
        case (temperature >= 0 && temperature <= 15):
            return console.log("It's cold!");
        break;
        case (temperature >= 16 && temperature <= 25):
            return console.log("It's moderate!");
        break;
        default:
            return console.log("It's hot!");
    }
}

//Call temperatureCheck(temperature);
//celsiusTemp is at 100, thus, it's hot.
temperatureCheck(celsiusTemp);

//celsiusTemp is at 25, thus, it's moderate.
celsiusTemp = 25;
temperatureCheck(celsiusTemp);

//celsiusTemp is at 25, thus, it's moderate.
celsiusTemp = 0;
temperatureCheck(celsiusTemp);

//celsiusTemp is at 25, thus, it's moderate.
celsiusTemp = -1;
temperatureCheck(celsiusTemp);

console.log("=====================================================");
console.log("Task 4:");

//Task 4
//Variable declaration for function evaluateGrade(score);
let examScore = 0;

//Function evaluateGrade(score);
const evaluateGrade = (score) => {
    switch (true) {
        case (score >= 90):
            return console.log("A");
        break;
        case (score >= 80 && score <= 89):
            return console.log("B");
        break;
        case (score >= 70 && score <= 79):
            return console.log("C");
        break;
        case (score >= 60 && score <= 69):
            return console.log("D");
        break;
        default:
            return console.log("F");
    }
}

//Call evaluateGrade(Score);
//examScore is at 100 (greater than or equal to 90 ), thus, returned A.
examScore = 100;
evaluateGrade(examScore);

//examScore is at 59 (Below 60), thus, returned F.
examScore = 59;
evaluateGrade(examScore);

//examScore is at 61 (between 60 - 69), thus, returned D.
examScore = 61;
evaluateGrade(examScore);

//examScore is at 71 (between 70 - 79), thus, returned C.
examScore = 71;
evaluateGrade(examScore);

//examScore is at 80 (between 80 - 89), thus, returned B.
examScore = 80;
evaluateGrade(examScore);

console.log("=====================================================");
console.log("Task 5:");

//Task 5
// While loop
let count = 1;
let square = "";

  while (count <= 6) {
        square += "[" + count + "]";
        count++;
    }
console.log(square);

// while loop to add first 19 positive integers
let count2 = 0;
const firstPositiveNum = 19;
let sum = 0;

while (count2 < firstPositiveNum) {
    count2++;
    sum += count2;
    }

console.log(`Sum: ${sum}`);

//While loop to add numbers multiples of 3 and 5 under 1000.

const endOfCount = 1000;
let totalSum = 0;

const sumOfMultiples = (count) => {
    for (count = 0; count < endOfCount; count++) {
        if ((count % 3 === 0) || count % 5 === 0) {
            totalSum += count;
        }
    }
    return totalSum;
}

console.log(sumOfMultiples(endOfCount));


console.log("=====================================================");
console.log("Task 6:");
//For loop
let maxStar = 10;
const descendingPattern = (maxCount) => {
    for (let count = maxCount; count > 0; count--){
    console.log('*'.repeat(count));
    }
}

descendingPattern(maxStar);
maxStar = 20;
descendingPattern(maxStar);

//    for (let count2 = 10; count2 > 0; count2--){
//    console.log('*'.repeat(count2));
//    }
