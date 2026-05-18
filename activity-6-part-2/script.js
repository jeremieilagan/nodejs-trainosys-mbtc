//variable declaration

const registeredUsername = ["angelina_maldita", "juandelacruz"];

//Selectors
const username = document.querySelector("#username");
const password = document.querySelector("#password");
const confirmPassword = document.querySelector("#confirmPassword");
const usernameError = document.querySelector("#usernameError");
const passwordError = document.querySelector("#passwordError");
const confirmPasswordError = document.querySelector("#confirmPasswordError");
const registrationForm = document.querySelector("#registrationForm");
const registerButton = document.querySelector("#registerButton");

let usernameIsValid = true;
let passwordIsValid = true
let registerCount = 0;

const existingUsername = (enteredUsername) => {
        for (let counter = 0; counter < registeredUsername.length; counter++) {
            if (enteredUsername === registeredUsername[counter]){
                console.log(`TRUE: Entered username: ${enteredUsername}, existing username: ${registeredUsername[counter]}`);
                usernameError.style.color = "red";
                usernameError.textContent = "username already exists";
                usernameIsValid = false;
//                return true;
            }
        }
        console.log(`FALSE: Valid username: ${enteredUsername}.`);
        usernameIsValid = true;
//        return false;
    }

const validateForm = () => {
    
    //prevents from refreshing on first register.
    event.preventDefault();

    if (username.value === "") {
mon        usernameError.textContent = "username cannot be blank";
        usernameIsValid = false;
    } else if (usernameIsValid = true) {
        existingUsername(username.value);
    }

    if (password.value === "" || confirmPassword.value === "") {
        passwordError.style.color = "red";    
        passwordError.textContent = "password cannot be blank";
        confirmPasswordError.style.color = "red";    
        confirmPasswordError.textContent = "confirm password cannot be blank";
    } else if (password.value !== confirmPassword.value) {
        passwordError.style.color = "red";    
        passwordError.textContent = "password does not match";
        confirmPasswordError.style.color = "red";    
        confirmPasswordError.textContent = "password does not match";
    } else {
        passwordIsValid = true;
    }

}

registerButton.addEventListener("click", validateForm);
    