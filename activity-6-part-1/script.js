//variable declaration
let boxColor = "";

//Selectors
const whiteBoxes = document.querySelectorAll(".white-box");
const whatBoxColor = document.querySelector("#what-box");
const colorBox = document.querySelector("#color-box");


whiteBoxes.forEach(whiteBox => {
    whiteBox.addEventListener('click', () => {
        const newBoxColor = whiteBox.textContent.trim().toLowerCase();

        if (whiteBox.style.backgroundColor != newBoxColor) {
            whiteBox.style.backgroundColor = newBoxColor;
            return boxColor = newBoxColor;
        } else {
        // Turn box back to white if clicked again.
            whiteBox.style.backgroundColor = "whitesmoke";
            return boxColor = "";
        }
    })

    whatBoxColor.addEventListener("click", () => {
        whatBoxColor.textContent = boxColor.trim().toUpperCase();
    });
})