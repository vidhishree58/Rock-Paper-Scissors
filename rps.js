let userScore = 0;
let compScore = 0;
let round = 0;

const maxRounds = 5;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const Uscore = document.querySelector("#user-score");
const Cscore = document.querySelector("#computer-score");
const roundNumber = document.querySelector("#round-number");
const restartBtn = document.querySelector("#restart-btn");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const getDisplayChoice = (choice) => {
    if (choice === "scissor") {
        return "Scissors";
    }

    return choice.charAt(0).toUpperCase() + choice.slice(1);
};

const drawGame = () => {
    console.log("Game Draw");

    msg.innerText = "It's a Draw! 🤝";
    msg.style.backgroundColor = "dimgray";
    msg.style.color = "white";
};

const showWinner = (userWin, userChoice, compChoice) => {

    const user = getDisplayChoice(userChoice);
    const comp = getDisplayChoice(compChoice);

    if (userWin) {

        userScore++;
        Uscore.innerText = userScore;

        console.log("You Win");

        msg.innerText = `You Win! 🏆 ${user} beats ${comp}`;
        msg.style.backgroundColor = "darkgreen";
        msg.style.color = "white";

    } else {

        compScore++;
        Cscore.innerText = compScore;

        console.log("You Lose");

        msg.innerText = `You Lose! 😢 ${comp} beats ${user}`;
        msg.style.backgroundColor = "maroon";
        msg.style.color = "white";
    }
};

const checkGameOver = () => {

    if (round === maxRounds) {

        if (userScore > compScore) {

            msg.innerText =
                `🏆 You Won the Game! Final Score: ${userScore} - ${compScore}`;

            msg.style.backgroundColor = "darkgreen";
            msg.style.color = "white";

        } else if (compScore > userScore) {

            msg.innerText =
                `😢 AI Won the Game! Final Score: ${userScore} - ${compScore}`;

            msg.style.backgroundColor = "maroon";
            msg.style.color = "white";

        } else {

            msg.innerText =
                `🤝 The Game Ended in a Draw! Final Score: ${userScore} - ${compScore}`;

            msg.style.backgroundColor = "dimgray";
            msg.style.color = "white";
        }

        choices.forEach((choice) => {
            choice.style.pointerEvents = "none";
            choice.style.opacity = "0.5";
        });

        restartBtn.style.display = "block";
    }
};

const playGame = (userChoice) => {

    if (round >= maxRounds) {
        return;
    }

    console.log("User Choice =", userChoice);

    const compChoice = genCompChoice();

    console.log("AI Choice =", compChoice);

    round++;

    roundNumber.innerText = round;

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

    checkGameOver();
};

const restartGame = () => {

    userScore = 0;
    compScore = 0;
    round = 0;

    Uscore.innerText = "0";
    Cscore.innerText = "0";
    roundNumber.innerText = "0";

    msg.innerText = "Your Move";
    msg.style.backgroundColor = "";
    msg.style.color = "";

    choices.forEach((choice) => {
        choice.style.pointerEvents = "auto";
        choice.style.opacity = "1";
    });

    restartBtn.style.display = "none";
};

choices.forEach((choice) => {

    choice.addEventListener("click", () => {

        const userChoice = choice.getAttribute("id");

        playGame(userChoice);
    });
});

restartBtn.addEventListener("click", restartGame);