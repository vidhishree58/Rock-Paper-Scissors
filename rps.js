let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const Uscore = document.querySelector("#user-score");
const Cscore = document.querySelector("#computer-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"]; // logic stays lowercase
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    console.log("Draw Game");
    msg.innerText = "Game DRAW 🤝";
    msg.style.backgroundColor = "dimgray";
    msg.style.color = "white";
};

const showWinner = (userWin, userChoice, compChoice) => {
    // Capitalize only for display
    const user = userChoice.charAt(0).toUpperCase() + userChoice.slice(1);
    const comp = compChoice.charAt(0).toUpperCase() + compChoice.slice(1);

    if (userWin) {
        userScore++;
        Uscore.innerText = userScore;
        console.log("You Win");
        msg.innerText = `You WIN!! 🏆 ${user} beats ${comp}`;
        msg.style.backgroundColor = "darkgreen";
        msg.style.color = "white";
    } else {
        compScore++;
        Cscore.innerText = compScore;
        console.log("You Lose");
        msg.innerText = `You LOST!! 😢 ${comp} beats ${user}`;
        msg.style.backgroundColor = "maroon";
        msg.style.color = "white";
    }
};

const playGame = (userChoice) => {
    console.log("User Choice =", userChoice);
    const compChoice = genCompChoice();
    console.log("Computer Choice =", compChoice);

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissor" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
