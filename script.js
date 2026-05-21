let secretNum = 56;

function startNewGame() {
    let userInput = Number(prompt("Guess a number between 0 and 100"));

    if (isNaN(userInput)) {
        alert("Please enter a valid number");
    } 
    else if (userInput < 0 || userInput > 100) {
        alert("Please enter a number between 0 and 100");
    } 
    else if (userInput > secretNum) {
        alert("Guess is too high");
    } 
    else if (userInput < secretNum) {
        alert("Guess is too low");
    } 
    else {
        alert("You have guessed correctly!  Congratulations!"   );
    }

    document.getElementById("start-btn").innerHTML = "Play Again";
}


document.getElementById("start-btn").onclick = startNewGame;