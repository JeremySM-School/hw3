const choices = ["rock", "paper", "scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const btn1 = document.querySelector("#rock");
const btn2 = document.querySelector("#paper");
const btn3 = document.querySelector("#scissors");
const computerImgElement = document.getElementById("computerImage");



btn1.addEventListener("click", () => playGame("rock"));
btn2.addEventListener("click", () => playGame("paper"));
btn3.addEventListener("click", () => playGame("scissors"));




function playGame(playerChoice) {


    computerImgElement.style.border = "none";

    btn1.classList.remove("selected");
    btn2.classList.remove("selected");
    btn3.classList.remove("selected");
    
    const clickedButton = document.querySelector(`#${playerChoice}`);
    clickedButton.classList.add("selected");

    playerDisplay.textContent = `Player choice: ${playerChoice}`;
    resultDisplay.textContent = "Computer is thinking...";
    computerImgElement.src = `RPSimg/question-mark.PNG`; 

    
    setTimeout(() => {
        
        
        const computerChoice = choices[Math.floor(Math.random() * 3)];
        let result = "";


    computerImgElement.style.border = "5px solid blue";


        if (playerChoice === computerChoice) {
            result = "Tie!";
        } else {
            switch(playerChoice) {
                case "rock":
                    result = (computerChoice === "scissors") ? "You win!" : "Computer wins!";
                    break;
                case "paper":
                    result = (computerChoice === "rock") ? "You win!" : "Computer wins!";
                    break;
                case "scissors":
                    result = (computerChoice === "paper") ? "You win!" : "Computer wins!";
                    break;
            }
        }

        
        computerImgElement.src = `RPSimg/${computerChoice}.PNG`;
        computerImgElement.alt = `Computer chose ${computerChoice}`;
        resultDisplay.textContent = result;

    }, 3000); 
}
