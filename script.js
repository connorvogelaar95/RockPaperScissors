let round = 1; // start at round 1
let totalRounds = 3; // total num rounds

function play(playerOption) {
  if (round <= totalRounds) {
    let options = ["rock", "paper", "scissors"];
    let computerOption = options[Math.floor(Math.random() * options.length)];
    let message = "";

    // if else to find winner
    if (playerOption === computerOption) {
      message = "It's a draw, you both chose " + playerOption + ".";
    } 
    else if (playerOption === "rock") {
      if (computerOption === "scissors") {
        message = "You win, rock beats scissors.";
      } else {
        message = "You lose, paper beats rock.";
      }
    } 
    else if (playerOption === "paper") {
      if (computerOption === "rock") {
        message = "You win, paper beats rock.";
      } else {
        message = "You lose, scissors beats paper.";
      }
    } 
    else if (playerOption === "scissors") {
      if (computerOption === "paper") {
        message = "You win, scissors beats paper.";
      } else {
        message = "You lose, rock beats scissors.";
      }
    }

    // show results for each round
    document.getElementById("result").innerText =
      "Round " + round + " of " + totalRounds + ":\n" +
      "You picked " + playerOption + ". Computer picked " + computerOption + ". " + message;

    // go through rounds
    round++;

    // after 3 rounds
    if (round > totalRounds) {
        document.getElementById("result").innerText += "\nGame over! You have played all 3 rounds.";
    }
  }
}