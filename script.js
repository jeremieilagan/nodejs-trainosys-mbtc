console.log("=======================================================================");
console.log("Part 1:");
//Part 1
//Task 1:
// Variable declaration of an empty object.
let addressBook = {};

//Task 2:
//Add properties to empty object addressBook
addressBook.name = "Jeremie Ilagan";
addressBook.phoneNumber = "09191234567";

//Task 3:
console.log("Name:",addressBook.name);
console.log("Phone number:", addressBook.phoneNumber);

//Task 4:
addressBook.phoneNumber = "09159876543";

//Task 5:
console.log("Name:", addressBook.name);
console.log("Phone number:", addressBook.phoneNumber);

//Extra Challenge:

const changeNameAndPhoneNum = (newName, newPhoneNum) => {
//    const addressBook = {
//        name: newName,
//        phoneNumber: newPhoneNum
//    }

    addressBook.name = newName;
    addressBook.phoneNumber = newPhoneNum;
    return addressBook;
}

let newName = "Eimerej Nagali";
let newPhoneNumber = "09191122334";

changeNameAndPhoneNum(newName,newPhoneNumber);
console.log(addressBook.name);
console.log(addressBook.phoneNumber);

//Part 2
console.log("=======================================================================");
console.log("Part 2:");

//Task 2: Variable declaration
const serviceFee = 5;
let creditAmount = 200;
let debitAmount = 100;
let newDebitAmount = 300;
let bankAccount = {
    balance: 100,
    //Method function deposit
    deposit: (depositAmount) => {
        console.log("Previous balance: ", bankAccount.balance, "|Deposit  amount:", depositAmount,"|");
        bankAccount.balance += depositAmount;
        console.log("Current  balance: ", bankAccount.balance, "|");
    },
    withdraw: (withdrawAmount) => {
        if (bankAccount.balance >= withdrawAmount + serviceFee) {
            console.log("Previous balance: ", bankAccount.balance, "|Withdraw amount:", withdrawAmount, "|Service charge:",serviceFee,"|");
            bankAccount.balance -= withdrawAmount + serviceFee;
            console.log("Cuurent  balance: ", bankAccount.balance, "|");
        } else {
            console.log("Sorry, your current balance is insufficient. Withdrawal transaction did not proceed.");
        }
    }
};

//Call method functions
//deposit amount = 200; new balance: 300
bankAccount.deposit(creditAmount);

//withdraw amount = 100; new balace: 200
bankAccount.withdraw(debitAmount);

//withdraw amount 300; will not proceed due to current balance 200 is lesser than withdraw amount 300.
debitAmount = newDebitAmount;
bankAccount.withdraw(debitAmount);

//Part 3
console.log("=======================================================================");
console.log("Part 3:");

//Task 1: Variable declaration of empty array favoriteFruits
let favoriteFruits = [];

//Task 2: add elements to empty array favoriteFruts
favoriteFruits[0] = "apple";
favoriteFruits[1] =  "banana";
favoriteFruits[2] =  "orange";
console.log("Before push() method:", favoriteFruits);

//Task 3: add elements to array favoriteFruts using push method.
favoriteFruits.push("grapes", "orange", "watermelon");
console.log("After push() method:", favoriteFruits);


//Task 4: Display all elements for array favoriteFruits using loop.
//while loop:
console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
console.log("Using while loop:")
let elementCounter = 0;
while (elementCounter < favoriteFruits.length) {
    console.log(favoriteFruits[elementCounter]);
    elementCounter++;
}

//For loop:
console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
console.log("Using for loop:")
for (let counter = 0; counter < favoriteFruits.length; counter++) {
    console.log(favoriteFruits[counter]);
}

//Part 4
console.log("=======================================================================");
console.log("Part 4:");

//Variable declaration for vendingMachine

let vendingMachine = {
    snacks: [{name: "Cheese ring", price: 15},
        {name: "Nova", price: 12},
        {name: "Moby", price: 5}
    ],
    vend: (snackPosition, cashTendered) => {

        if (snackPosition > vendingMachine.snacks.length){
            return console.log("Snack not found.");
        }

        let snackPrice = vendingMachine.snacks[snackPosition].price;
        let snackName = vendingMachine.snacks[snackPosition].name;
        let change = 0;
        
        if ((snackPosition < vendingMachine.snacks.length) && (cashTendered >= snackPrice)) {
            change = cashTendered - snackPrice;
            return console.log(`Name: ${snackName}, change: P${change}.00`);
        } else if ((snackPosition < vendingMachine.snacks.length) && (cashTendered < snackPrice)) {
            return console.log(`Your money (P${cashTendered}.00) is not enough for the price (P${snackPrice}.00) of ${snackName}.`);
        }
    } 
}

//Test cases
vendingMachine.vend(1,20);
vendingMachine.vend(0,20);
vendingMachine.vend(5,20);
vendingMachine.vend(2,2);