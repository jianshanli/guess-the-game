const readline = require('readline');

// Create the interface for input and output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function startGame() {
    rl.question('What is your name? ', (playerName) => {
        if (!playerName || !playerName.trim()) { // Prevents empty spaces in the playerName or non-string inputs 
            console.log(`You did not enter a valid input. You have been assigned as "Player."`)
            playerName = "Player"
        }
        console.log(`Welcome to the game, ${playerName}! I hope you haven't played these games before..`);
        guessGame();
    });
}

function guessGame() {
    const secretNumber = Math.floor(Math.random() * 20) + 1; // Initalize the secretNumber and assigns a random number from 1 to 20
    console.log(` `);
    console.log(`This is Guess the Number! Each new game has a new randomized number`);

    function ask(){
        rl.question(`Start by inputting a guess from 1-20. `, (input) => {
            const guessNumber = parseInt(input, 10)
            if (isNaN(guessNumber) || guessNumber < 1 || guessNumber > 20){
                console.log(`You did not enter a valid input. Make sure you entered an integer from 1 to 20`);
                ask();
            }
            else if (guessNumber > secretNumber ) {
                console.log(`Low!`);
                ask();
            }
            else if (guessNumber < secretNumber) {
                console.log(`High!`);
                ask();
            }
            else {
                console.log(`Great job! You've finally guessed the number. You guessed ${secretNumber} and you were correct! Hurrah!`);
                rl.close();

            }
        });
    }
    ask();
    // Tung tung tung sahur
}


startGame()